Param()

$root = Resolve-Path "$PSScriptRoot\.."
$assets = Join-Path $root 'public\assets\machines'
$log = Join-Path $root 'scripts\download-log.txt'

if(-not (Test-Path $assets)){
  New-Item -ItemType Directory -Path $assets -Force | Out-Null
}

"Starting download at $(Get-Date -Format o)" | Out-File -FilePath $log -Encoding utf8

function dl([string]$url, [string]$out){
  try{
    "Downloading $url -> $out" | Out-File -FilePath $log -Append
    Invoke-WebRequest -Uri $url -OutFile $out -UseBasicParsing -TimeoutSec 60
    "OK: $out" | Out-File -FilePath $log -Append
  } catch {
    "ERROR downloading $url : $_" | Out-File -FilePath $log -Append
  }
}

# sample image queries (Unsplash source)
dl "https://picsum.photos/seed/tp100/800/600" (Join-Path $assets 'tp100.jpg')
dl "https://picsum.photos/seed/plow200/800/600" (Join-Path $assets 'plow200.jpg')
dl "https://picsum.photos/seed/seederx/800/600" (Join-Path $assets 'seederx.jpg')
dl "https://picsum.photos/seed/tractor-t50/800/600" (Join-Path $assets 'tractor-t50.jpg')
dl "https://picsum.photos/seed/cultivator-k75/800/600" (Join-Path $assets 'cultivator-k75.jpg')
dl "https://picsum.photos/seed/harvester-h300/800/600" (Join-Path $assets 'harvester-h300.jpg')

"Downloads finished at $(Get-Date -Format o)" | Out-File -FilePath $log -Append

# generate machines file from downloaded images
try{
  Push-Location $root
  # call the CJS generator which works even when package.json is ESM
  node scripts/generate-machines.cjs 2>&1 | Out-File -FilePath $log -Append
  Pop-Location
} catch {
  "ERROR running generator: $_" | Out-File -FilePath $log -Append
}

"Script completed at $(Get-Date -Format o)" | Out-File -FilePath $log -Append
