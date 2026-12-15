# Renders every NN-name.html in this folder to ..\gummies-NN-name.jpg (1500x1500) with headless Chrome.
# Run:  powershell -ExecutionPolicy Bypass -File render.ps1
$src = $PSScriptRoot
$out = Split-Path $src -Parent
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$tmp = Join-Path $env:TEMP "gummies-render"
New-Item -ItemType Directory -Force $tmp | Out-Null
Add-Type -AssemblyName System.Drawing
$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]86)

Get-ChildItem "$src\[0-9][0-9]-*.html" | ForEach-Object {
  $png = Join-Path $tmp ($_.BaseName + ".png")
  $url = "file:///" + (($_.FullName -replace '\\', '/') -replace ' ', '%20')
  Start-Process -FilePath $chrome -Wait -NoNewWindow -ArgumentList "--headless=new", "--disable-gpu", "--hide-scrollbars",
    "--allow-file-access-from-files", "`"--user-data-dir=$tmp\profile`"", "--window-size=1500,1500",
    "--virtual-time-budget=8000", "`"--screenshot=$png`"", $url
  $img = [System.Drawing.Image]::FromFile($png)
  $dst = Join-Path $out ("gummies-" + $_.BaseName + ".jpg")
  $img.Save($dst, $enc, $ep); $img.Dispose()
  "{0}  {1} KB" -f (Split-Path $dst -Leaf), [math]::Round((Get-Item $dst).Length / 1KB)
}
