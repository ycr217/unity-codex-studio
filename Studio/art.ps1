# Launch one local operation. Do not install packages or change execution policy.
$ErrorActionPreference = 'Stop'
$rest = $args
$entry = 'art_bridge.py'
$py = $env:PROP_PYTHON
if (!$py) {
    $node = Get-Command node -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($node) {
        $tools = Split-Path (Split-Path (Split-Path $node.Source))
        $bundled = Join-Path $tools 'python\python.exe'
        if (Test-Path -LiteralPath $bundled) { $py = $bundled }
    }
}
if (!$py) { $py = 'python.exe' }
& $py -E -s -B -X utf8 (Join-Path $PSScriptRoot $entry) @rest
exit $LASTEXITCODE
