# Launch one local operation. Do not install packages or change execution policy.
$ErrorActionPreference = 'Stop'
$rest = $args
$entry = 'art_bridge.py'
$py = $env:PROP_PYTHON
if (!$py) {
    $node = Get-Command node -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($node) {
        $tools = [IO.Path]::GetFullPath((Join-Path (Split-Path $node.Source) '..\..'))
        $bundled = Join-Path $tools 'python\python.exe'
        if (Test-Path -LiteralPath $bundled -PathType Leaf) { $py = $bundled }
    }
}
if (!$py) { $py = 'python.exe' }
$app = Get-Command -Name $py -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
if (!$app -or (Split-Path (Split-Path $app.Source) -Leaf) -eq 'WindowsApps') {
    throw 'No verified Python executable. Set PROP_PYTHON to a trusted Python 3.11+ executable. WindowsApps aliases are not launched.'
}
& $app.Source -E -s -B -X utf8 (Join-Path $PSScriptRoot $entry) @rest
exit $LASTEXITCODE
