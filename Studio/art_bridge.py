"""Optional game handoff for a trusted local Art Studio. No background processes."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import uuid

GAME = Path(__file__).resolve().parents[1]
POINTER = Path.home() / ".config/unity-codex-studio/root.json"
ART = None
FIELDS = "id project title goal target acceptance budget stop".split()


def need(value, message):
    if not value:
        raise ValueError(message)


def checked(path):
    need(path.is_absolute() and ".." not in path.parts, "需要绝对路径，禁止向上跳转")
    for part in reversed([path, *path.parents]):
        need(not part.is_symlink() and not (part.exists() and
             getattr(part.lstat(), "st_file_attributes", 0) & 1024), "不支持重定向路径")
    return path


def token(name):
    need(isinstance(name, str) and re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]{0,63}", name)
         and not re.fullmatch(r"(?i:con|nul|aux|prn|com\d|lpt\d)", name), "项目与单号须使用安全的英文标识")
    return name


def project_id(name):
    need(token(name).casefold() != "library" and len(name) <= 62, "项目名不能为 Library，最多 62 字符")
    return name


def dest(group, name):
    return checked(GAME / "Docs/Art" / group / (token(name) + ".json"))


def text(value):
    missing = {"-", "todo", "tbd", "待填", "待补充", "【填写】", "待定", "未知", "未测", "无", "未确认", "?", "n/a"}
    need(isinstance(value, str) and 0 < len(value.strip()) <= 6000 and
         value.strip().lower() not in missing, "缺少必要事实")
    return value.strip()


def order(values):
    data = {k: text(values[k]) for k in FIELDS}
    prefix = project_id(data["project"]) + "-"
    need(token(data["id"]).startswith(prefix) and data["id"] != prefix, "单号应为项目名、短横线和唯一后缀")
    return data


def read(path):
    value = json.loads(checked(path).read_text(encoding="utf-8-sig"))
    need(isinstance(value, dict), "需要 JSON 对象")
    return value


def save(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    if path.exists():
        need(read(path) == value, "不得覆盖已有单据，请保留原件另开单")
        return
    with path.open("x", encoding="utf-8") as stream:
        json.dump(value, stream, indent=2, ensure_ascii=False, allow_nan=False)
        stream.write("\n")


def locate():
    # Only read the user's registration or their explicit process setting.
    # Never accept provider executable paths from a cloned game or an order.
    if "ART_STUDIO_ROOT" in os.environ:
        value = os.environ["ART_STUDIO_ROOT"]
    elif checked(POINTER).is_file():
        value = read(POINTER)["root"]
        need(isinstance(value, str) and value, "本机工作室定位文件无效")
    else:
        return None
    return checked(Path(value)) if value else None


def available():
    if ART is None or not checked(ART).exists():
        return False
    need(ART != GAME and GAME not in ART.parents and ART not in GAME.parents,
         "游戏与工作室目录必须彼此独立，不能相同，也不能把任一目录放进另一个目录。请核对游戏根和工作室登记位置。")
    for item in ("Tools/art_studio.py", "Tools/game_assets.py", "Config/catalog.json"):
        need(checked(ART / item).is_file(), "工作室目录不完整，请核对 ART_STUDIO_ROOT")
    for item in ("Library", "Projects"):
        need(checked(ART / item).is_dir(), "缺少 GameAssets 目录")
    need(read(ART / "Config/catalog.json").get("schema_version") == 2, "需要 GameAssets v2")
    return True


def studio(*args):
    need(available(), "未找到本机 Art Studio")
    proc = subprocess.run([sys.executable, "-E", "-s", "-B", "-X", "utf8",
                           str(ART / "Tools/art_studio.py"), *args],
                          cwd=ART, env=dict(os.environ, GAME_ASSETS_ROOT=str(ART)),
                          capture_output=True, encoding="utf-8")
    need(proc.returncode == 0, proc.stderr.strip() or "工作室命令失败")
    return json.loads(proc.stdout)


def production(group, name):
    return checked(ART / "Production" / group / (token(name) + ".json"))


def bindings():
    for path in sorted(checked(ART / "Production/Sources").glob("*.json")):
        record = read(path)
        name = token(record["project"])
        root = Path(record["root"])
        need(name == path.stem and root.is_absolute() and ".." not in root.parts, "工作室绑定记录异常")
        yield name, root


def context(wanted=None):
    # Only examine this game's orders and the local binding index. Never guess a new
    # alias when the current checkout already carries an order from another game.
    names = {project_id(wanted)} if wanted is not None else set()
    orders = []
    for path in sorted(checked(GAME / "Docs/Art/Requests").glob("*.json")):
        data = order(read(path))
        need(data["id"] == path.stem, "需求单文件名不匹配")
        names.add(data["project"])
        orders.append(data)
    state = "standalone"
    sources = []
    if available():
        state = "available"
        sources = list(bindings())
        for name, root in sources:
            if root == GAME:
                names.add(project_id(name))
                state = "connected"
    need(len(names) <= 1, "项目名、现有需求或绑定冲突，停止改绑")
    project = next(iter(names), None)
    if not project:
        try:
            project = project_id(GAME.name)
        except ValueError:
            pass
    if project:
        for name, root in sources:
            if name.casefold() == project.casefold() and root != GAME:
                need(not names, "该项目已绑定其他目录，请核对原游戏或工作树")
                project = None
                break
    return state, project, orders


def order_status(state, project, orders):
    items = []
    for req in orders:
        name = req["id"]
        receipt = dest("Receipts", name)
        row = dict(id=name, stage="local", receipt="local" if receipt.exists() else "none")
        if state == "connected":
            path = production("Jobs", name)
            if path.is_file():
                job = read(path)
                need(job["request"] == req and job["id"] == name and job["project"] == project,
                     "同号订单内容不一致，请核对 " + name)
                row["stage"] = job["stage"]
                if job["stage"] == "integrated":
                    need(receipt.is_file() and read(receipt) == job["receipt"], "接入回执与工作室不符")
                    row["receipt"] = "recorded"
        items.append(row)
    return items


def status(order_id=None):
    state, project, orders = context()
    if order_id is not None:
        token(order_id)
        orders = [req for req in orders if req["id"] == order_id]
        need(orders, "本游戏没有该需求单")
    return dict(state=state, project=project, orders=order_status(state, project, orders))


def connect(wanted):
    state, name, orders = context(wanted)
    need(state != "standalone", "工作室不可用，游戏可继续独立运行")
    need(name, "请指定唯一项目名，例如 connect Forest")
    if state != "connected":
        order_status("connected", name, orders)
        studio("connect", name, str(GAME))
    result = status()
    need(result["state"] == "connected" and result["project"] == name, "绑定未核实")
    return result


def disconnect(wanted):
    # Share Studio's exclusive lock. Archive only the binding for this exact game.
    state, name, _ = context(wanted)
    need(state == "connected", "当前游戏未连接")
    lock = checked(ART / "Production/.studio.lock")
    with lock.open("x", encoding="utf-8") as stream:
        stream.write(str(os.getpid()) + " disconnect")
    try:
        source = production("Sources", name)
        binding = read(source)
        need(binding["project"] == name and Path(binding["root"]) == GAME, "绑定已变化，请重新核对")
        archive = production("Disconnected", "B" + uuid.uuid4().hex)
        archive.parent.mkdir(exist_ok=True)
        need(not archive.exists(), "归档冲突")
        source.rename(archive)
    finally:
        lock.unlink()
    return dict(state="disconnected", project=name, archived=archive.name)


def inspect(name):
    req = read(dest("Requests", name))
    context(req["project"])
    doc = studio("inspect", name)
    need(doc["request"] == req and doc["project"] == req["project"] and doc["id"] == name,
         "原始需求与交付项目或版本不符")
    return doc


def inspection_view(doc):
    # Restrict console output even with a pre-V1.2 provider. Keep the full hash for receipts.
    versions = {key: dict(manifest=v["manifest"], quality=v["quality"],
                          rights=dict(scope=v["rights"]["scope"]), warnings=v["warnings"])
                for key, v in doc["package"]["versions"].items()}
    return dict(id=doc["id"], project=doc["project"], asset=doc["asset"], approved=True,
                issued=doc["issued"], warningNote=doc["warningNote"], deliveryHash=delivery_hash(doc),
                package=dict(versions=versions, files=doc["package"]["files"]))


def delivery_hash(doc):
    if "deliveryHash" in doc:
        need(re.fullmatch("[0-9a-f]{64}", doc["deliveryHash"]), "交付指纹无效")
        return doc["deliveryHash"]
    return hashlib.sha256(json.dumps(doc, sort_keys=True, ensure_ascii=False, allow_nan=False).encode()).hexdigest()

def import_record(rel, args, files):
    parts = rel.split("/")
    need(all(s and s not in [".", ".."] and s.strip(" .") == s and "\\" not in s and ":" not in s
             for s in parts) and (parts[0] == "Assets" or parts[:2] == ["Game", "Assets"])
         and not rel.lower().endswith(".meta"), "仅接受 Unity 资源相对路径，请使用正斜线")
    target = checked(GAME / rel)
    need(target.is_file(), "未找到已接入文件 " + rel)
    meta = checked(Path(str(target) + ".meta"))
    guid = re.search(r"(?m)^guid:\s*([a-fA-F0-9]{32})[ \t]*\r?$", meta.read_text(encoding="utf-8-sig"))
    need(guid, "未找到 Unity GUID")
    with target.open("rb") as fp:
        checksum = hashlib.file_digest(fp, "sha256").hexdigest()
    source = next((s for s, h in files.items() if h == checksum), None)
    conversion = ""
    if not source:
        need(args.derived_from in files, "接入文件与交付指纹不符，若经过转换须提供来源和转换证据")
        source = args.derived_from
        conversion = text(args.conversion)
    return dict(path=rel, guid=guid[1], hash=checksum, source=source, conversion=conversion)


def cli():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status").add_argument("id", nargs="?")
    sub.add_parser("connect").add_argument("project", nargs="?")
    sub.add_parser("disconnect").add_argument("project")
    req = sub.add_parser("request")
    for key in FIELDS:
        req.add_argument(key)
    sub.add_parser("inspect").add_argument("id")
    adopt = sub.add_parser("adopt")
    adopt.add_argument("id")
    adopt.add_argument("project")
    rec = sub.add_parser("receipt")
    for key in ("id", "build", "owner", "check"):
        rec.add_argument(key)
    rec.add_argument("--asset", action="append", required=True)
    rec.add_argument("--passed", action="store_true", required=True)
    rec.add_argument("--derived-from")
    rec.add_argument("--conversion")
    args = parser.parse_args()
    if args.cmd == "status":
        return status(args.id)
    if args.cmd == "connect":
        return connect(args.project)
    if args.cmd == "disconnect":
        return disconnect(args.project)
    if args.cmd in ("request", "adopt"):
        state, project, _ = context(args.project)
        if args.cmd == "adopt":
            need(state != "standalone", "未找到本机工作室")
            doc = read(production("Jobs", args.id))
            data = order(doc["request"])
            need(doc["id"] == args.id == data["id"] and doc["project"] == project == data["project"],
                 "项目标识或编号不符")
        else:
            data = order(vars(args))
        path = dest("Requests", data["id"])
        save(path, data)
        return dict(file=str(path.relative_to(GAME)), state=state, request=data)
    doc = inspect(args.id)
    if args.cmd == "inspect":
        return inspection_view(doc)
    imports = [import_record(rel, args, doc["package"]["files"]) for rel in dict.fromkeys(args.asset)]
    checksum = delivery_hash(doc)
    receipt = dict(id=args.id, project=doc["project"], asset=doc["asset"], build=text(args.build),
                   owner=text(args.owner), check=text(args.check), passed=args.passed, imports=imports,
                   deliveryHash=checksum, schema=1)
    path = dest("Receipts", args.id)
    save(path, receipt)
    return dict(file=str(path.relative_to(GAME)), ledger=receipt)


if __name__ == "__main__":
    try:
        need(sys.version_info >= (3, 11), "美术接驳需要 Python 3.11 或更新版本")
        ART = locate()
        print(json.dumps(cli(), ensure_ascii=False, indent=2))
    except (KeyError, ValueError, TypeError, OSError) as e:
        print("Game → Studio · " + str(e), file=sys.stderr)
        sys.exit(1)
