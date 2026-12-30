"""Offline tests. Run from the game root with python -B Studio/test_art_bridge.py."""
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import art_bridge as bridge


class BridgeTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.game = Path(temp.name).resolve() / "Forest"
        self.game.mkdir()
        self.art = self.game.parent / "ExampleStudio"
        settings = patch.multiple(bridge, GAME=self.game, ART=self.art)
        settings.start()
        self.addCleanup(settings.stop)
        stub = patch.object(bridge, "studio", side_effect=AssertionError("unexpected studio execution"))
        self.studio = stub.start()
        self.addCleanup(stub.stop)
        self.order = dict(zip(bridge.FIELDS, ["Forest-A1", "Forest", "Crate", "Read", "URP",
                                             "Visible", "One", "Stop at preview"]))

    def setup_studio(self):
        for folder in ["Library", "Projects", "Tools", "Config", "Production/Sources"]:
            (self.art / folder).mkdir(parents=True)
        for script in ["art_studio.py", "game_assets.py"]:
            (self.art / "Tools" / script).touch()
        bridge.save(self.art / "Config/catalog.json", {"schema_version": 2})

    def binding(self, root):
        path = self.art / "Production/Sources/Forest.json"
        bridge.save(path, {"project": "Forest", "root": str(root)})
        return path

    def test_user_location_and_explicit_override(self):
        cfg = self.game.parent / "profile/root.json"
        with patch.object(bridge, "POINTER", cfg), patch.dict(bridge.os.environ, {}, clear=True):
            self.assertIsNone(bridge.locate())
            bridge.save(cfg, {"root": str(self.art)})
            self.assertEqual(bridge.locate(), self.art)
            bridge.os.environ["ART_STUDIO_ROOT"] = ""
            self.assertIsNone(bridge.locate())
            bridge.os.environ["ART_STUDIO_ROOT"] = "relative"
            with self.assertRaises(ValueError):
                bridge.locate()
            bridge.os.environ["ART_STUDIO_ROOT"] = str(self.game.parent / "Alternate")
            self.assertEqual(bridge.locate().name, "Alternate")

    def test_standalone_is_read_only(self):
        self.assertEqual(bridge.status()["state"], "standalone")
        with self.assertRaises(ValueError):
            bridge.connect("Forest")
        self.assertFalse(self.art.exists())
        self.assertEqual(list(self.game.iterdir()), [])

    def test_no_nested_or_relative_provider(self):
        nested = self.game / "StudioInsideGame"
        nested.mkdir()
        for root in [self.game, self.game.parent, nested]:
            with self.subTest(root=root), patch.object(bridge, "ART", root), \
                    self.assertRaisesRegex(ValueError, "不能相同.*任一目录"):
                bridge.status()
        with patch.object(bridge, "ART", Path("untrusted")), self.assertRaisesRegex(ValueError, "绝对路径"):
            bridge.status()

    def test_separate_roots_connect_once_without_orders(self):
        self.setup_studio()
        self.assertEqual(bridge.status(), dict(state="available", project="Forest", orders=[]))
        self.studio.assert_not_called()

        def register(command, project, root):
            self.assertEqual((command, project, root), ("connect", "Harbor", str(self.game)))
            bridge.save(bridge.production("Sources", project), dict(project=project, root=root))

        self.studio.side_effect = register
        expected = dict(state="connected", project="Harbor", orders=[])
        self.assertEqual(bridge.connect("Harbor"), expected)
        self.assertEqual(bridge.status(), expected)
        self.assertEqual(bridge.connect("Harbor"), expected)
        self.studio.assert_called_once()
        self.assertFalse((self.art / "Production/Jobs").exists())
        self.assertEqual(list(self.game.iterdir()), [])

    def test_immutable_offline_request(self):
        path = bridge.dest("Requests", "Forest-A1")
        bridge.save(path, bridge.order(self.order))
        bridge.save(path, self.order)
        with self.assertRaises(ValueError):
            bridge.save(path, dict(self.order, title="Replacement"))
        self.assertEqual(bridge.status()["orders"][0]["stage"], "local")
        bridge.save(bridge.dest("Requests", "Forest-A2"), dict(self.order, id="Forest-A2"))
        self.assertEqual([r["id"] for r in bridge.status("Forest-A2")["orders"]], ["Forest-A2"])
        with self.assertRaises(ValueError):
            bridge.status("Another-A2")
        with self.assertRaises(ValueError):
            bridge.context("Another")

    def test_bad_names(self):
        for name in ["../A", "COM1", "Library", "A/B", "", "X"*63]:
            with self.assertRaises(ValueError):
                bridge.project_id(name)
        for name in ["Forest-", "Ocean-A1", "Forest-../escape"]:
            with self.assertRaises(ValueError):
                bridge.order(dict(self.order, id=name))

    def test_conflicting_root_is_preserved(self):
        self.setup_studio()
        other = self.binding(self.game.parent / "Elsewhere")
        for action in [bridge.connect, bridge.disconnect]:
            with self.assertRaises(ValueError):
                action("Forest")
        self.assertTrue(other.exists())

    def test_check_before_binding(self):
        self.setup_studio()
        bridge.save(bridge.dest("Requests", "Forest-A1"), self.order)
        bridge.save(bridge.production("Jobs", "Forest-A1"),
                    dict(id="Forest-A1", project="Forest", request=dict(self.order, title="Other")))
        with self.assertRaises(ValueError):
            bridge.connect("Forest")
        self.assertFalse(bridge.production("Sources", "Forest").exists())

    def test_archive_only_current_binding_under_lock(self):
        self.setup_studio()
        current = self.binding(self.game)
        original = current.read_bytes()
        self.assertEqual(bridge.connect(None)["state"], "connected")
        with self.assertRaises(ValueError):
            bridge.disconnect("Other")
        lock = self.art / "Production/.studio.lock"
        lock.touch()
        with self.assertRaises(FileExistsError):
            bridge.disconnect("Forest")
        self.assertTrue(lock.exists())
        lock.unlink()
        info = bridge.disconnect("Forest")
        self.assertEqual((self.art / "Production/Disconnected" / info["archived"]).read_bytes(), original)
        self.assertFalse(current.exists())
        self.assertEqual(bridge.status()["state"], "available")

    def test_no_receipt_for_invalid_imports(self):
        for rel in ["Assets/../untrusted", "Other/Box.fbx", "Assets/Box.fbx.meta", "Assets/C:/Box.fbx"]:
            with self.assertRaises(ValueError):
                bridge.import_record(rel, None, {})
        target = self.game / "Game/Assets/_Project/Art/Box.fbx"
        target.parent.mkdir(parents=True)
        target.touch()
        with self.assertRaises(FileNotFoundError):
            bridge.import_record("Game/Assets/_Project/Art/Box.fbx", None, {})
        Path(str(target) + ".meta").write_text("guid: invalid", encoding="utf-8")
        with self.assertRaises(ValueError):
            bridge.import_record("Game/Assets/_Project/Art/Box.fbx", None, {})


if __name__ == "__main__":
    unittest.main()
