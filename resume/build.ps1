# Rebuilds Jahnavi_resume.pdf from resume.html using Microsoft Edge (Windows).
# Run from the project root:  powershell -File resume/build.ps1
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$out = Join-Path $dir "Jahnavi_resume.pdf"
Remove-Item $out -ErrorAction SilentlyContinue
$html = (Join-Path $dir "resume.html").Replace([string][char]92, "/")
$src = "file:///" + $html
Start-Process -Wait -FilePath $edge -ArgumentList @("--headless", "--disable-gpu", "--no-pdf-header-footer", "--print-to-pdf=`"$out`"", $src)
if (-not (Test-Path $out)) { throw "PDF was not created" }
Copy-Item $out (Join-Path $dir "..\public\resume.pdf") -Force
Write-Host "Wrote $out and public\resume.pdf"
