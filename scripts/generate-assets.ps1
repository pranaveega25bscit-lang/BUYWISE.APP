param([string]$OutDir)
Add-Type -AssemblyName System.Drawing
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

function New-Icon([int]$size, [string]$file) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
  $rect = New-Object System.Drawing.Rectangle(0,0,$size,$size)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255,15,118,110), [System.Drawing.Color]::FromArgb(255,15,62,62), 45)
  $g.FillRectangle($brush, $rect)
  $pad = [int]($size * 0.08)
  $g.FillEllipse([System.Drawing.Brushes]::White, $pad, $pad, ($size - 2*$pad), ($size - 2*$pad))
  $fontSize = [int]($size * 0.30)
  $font = New-Object System.Drawing.Font('Segoe UI', $fontSize, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $g.DrawString('BW', $font, [System.Drawing.Brushes]::Teal, (New-Object System.Drawing.RectangleF(0,0,$size,$size)), $sf)
  $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $font.Dispose(); $brush.Dispose()
}

function New-Splash([int]$w, [int]$h, [string]$file) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $rect = New-Object System.Drawing.Rectangle(0,0,$w,$h)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(255,15,118,110), [System.Drawing.Color]::FromArgb(255,15,62,62), 45)
  $g.FillRectangle($brush, $rect)
  $sz = [int]([Math]::Min($w,$h) * 0.35)
  $x = [int](($w - $sz)/2); $y = [int](($h - $sz)/2 - ($h*0.06))
  $g.FillEllipse([System.Drawing.Brushes]::White, $x, $y, $sz, $sz)
  $font = New-Object System.Drawing.Font('Segoe UI', [int]($sz*0.30), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $sf = New-Object System.Drawing.StringFormat
  $sf.Alignment = [System.Drawing.StringAlignment]::Center
  $sf.LineAlignment = [System.Drawing.StringAlignment]::Center
  $g.DrawString('BW', $font, [System.Drawing.Brushes]::Teal, (New-Object System.Drawing.RectangleF($x,$y,$sz,$sz)), $sf)
  $font2 = New-Object System.Drawing.Font('Segoe UI', [int]([Math]::Min($w,$h)*0.055), [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
  $g.DrawString('BUYWISE', $font2, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF(0,($y+$sz+[int]($h*0.03)),$w,[int]($h*0.12))), $sf)
  $bmp.Save($file, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose(); $brush.Dispose(); $font.Dispose(); $font2.Dispose()
}

New-Icon 192 (Join-Path $OutDir 'icon-192.png')
New-Icon 512 (Join-Path $OutDir 'icon-512.png')
New-Icon 512 (Join-Path $OutDir 'icon.png')
New-Splash 480 800 (Join-Path $OutDir 'splash-480x800.png')
New-Splash 720 1280 (Join-Path $OutDir 'splash-720x1280.png')
New-Splash 1080 1920 (Join-Path $OutDir 'splash-1080x1920.png')
Write-Output 'Generated icons and splash screens'

