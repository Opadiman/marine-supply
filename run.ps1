$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
node scripts/build.mjs
if ($LASTEXITCODE -ne 0) { throw 'Не удалось собрать сайт' }
Write-Host 'Сайт: http://127.0.0.1:4375. Остановка: Ctrl+C'
node scripts/serve.mjs
