param([string]$AndroidRes, [string]$ClientPublic)
Add-Type -AssemblyName System.Drawing

function New-Png([int]$w, [int]$h, [string]$file, [bool]$splash) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $rect = New-Object System.Drawing.Rectangle(0,0,$w,$h)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255,15,118,110), [System.Drawing.Color]::FromArgb(255,15,62,62), 45)
  $g.FillRectangle($brush, $rect)
  $sz = [int]([Math]::Min($w,$h) * $(if ($splash) { 0.35 } else { 0.84 }))
  $x = [int](($w - $sz)/2)
  $y = [int](($h - $sz)/2 - $(if ($splash) { $h*0.06 } else { 0 }))
  $g.FillEllipse([System.Drawing.Brushes]::White, $x, $y, $sz, $sz)
  $font = New-Object System.Drawing.Font('Segoe UI', [int]($sz*0.30), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $g.DrawString('BW', $font, [System.Drawing.Brushes]::Teal, (New-Object System.Drawing.RectangleF($x,$y,$sz,$sz)), $sf)
  if ($splash) {
    $font2 = New-Object System.Drawing.Font('Segoe UI', [int]([Math]::Min($w,$h)*0.055), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
    $g.DrawString('BUYWISE', $font2, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF(0,($y+$sz+[int]($h*0.03)),$w,[int]($h*0.12))), $sf)
    $font2.Dispose()
  }
  $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $font.Dispose(); $brush.Dispose(); $sf.Dispose()
}

$icons = @{
  'mipmap-mdpi' = 48; 'mipmap-hdpi' = 72; 'mipmap-xhdpi' = 96;
  'mipmap-xxhdpi' = 144; 'mipmap-xxxhdpi' = 192
}
foreach ($k in $icons.Keys) {
  $dir = Join-Path $AndroidRes $k
  if (Test-Path $dir) {
    New-Png $icons[$k] $icons[$k] (Join-Path $dir 'ic_launcher.png') $false
    New-Png $icons[$k] $icons[$k] (Join-Path $dir 'ic_launcher_round.png') $false
    New-Png $icons[$k] $icons[$k] (Join-Path $dir 'ic_launcher_foreground.png') $false
  }
}

$splashes = @{
  'drawable-port-mdpi' = @(480,800); 'drawable-port-hdpi' = @(720,1280);
  'drawable-port-xhdpi' = @(960,1600); 'drawable-port-xxhdpi' = @(1440,2400); 'drawable-port-xxxhdpi' = @(1600,2560);
  'drawable-land-mdpi' = @(800,480); 'drawable-land-hdpi' = @(1280,720);
  'drawable-land-xhdpi' = @(1600,960); 'drawable-land-xxhdpi' = @(2400,1440); 'drawable-land-xxxhdpi' = @(2560,1600)
}
foreach ($k in $splashes.Keys) {
  $dir = Join-Path $AndroidRes $k
  if (Test-Path $dir) {
    New-Png $splashes[$k][0] $splashes[$k][1] (Join-Path $dir 'splash.png') $true
  }
}
New-Png 512 512 (Join-Path $ClientPublic 'icons/icon.png') $false
Write-Output 'Android icons and splash screens generated'
