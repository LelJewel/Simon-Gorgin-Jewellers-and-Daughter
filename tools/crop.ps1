param([switch]$Necklace, [switch]$Dense, [string]$MaskDir, [string]$Only, [string]$Src, [string]$Dest, [string]$Sheet, [double]$Fill = 0.62, [int]$Max = 1600)
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @"
using System; using System.Drawing; using System.Drawing.Imaging; using System.Runtime.InteropServices; using System.Collections.Generic;
public static class Cropper { public static string MaskPath = null; public static bool Dense = false;
  // Pendant mode: a thin chain is sparse, the pendant is dense. Split the mask into 6px blocks,
  // keep blocks at least a third full, and take the biggest connected cluster of them.
  static void DenseBox(bool[] on, int w, int h, ref int x0, ref int y0, ref int x1, ref int y1) {
    const int B = 6; int bw = w / B, bh = h / B;
    int[] cnt = new int[bw * bh];
    for (int y = 0; y < bh * B; y++) for (int x = 0; x < bw * B; x++) if (on[y * w + x]) cnt[(y / B) * bw + x / B]++;
    int[] lab = new int[bw * bh]; int best = 0, bestSum = 0, next = 0;
    var q = new Queue<int>(); var boxes = new Dictionary<int, int[]>();
    for (int i = 0; i < cnt.Length; i++) {
      if (cnt[i] < B * B / 3 || lab[i] != 0) continue;
      next++; int sum = 0; int[] bx = { int.MaxValue, int.MaxValue, -1, -1 };
      lab[i] = next; q.Enqueue(i);
      while (q.Count > 0) {
        int c = q.Dequeue(), cx = c % bw, cy = c / bw; sum += cnt[c];
        bx[0] = Math.Min(bx[0], cx); bx[1] = Math.Min(bx[1], cy); bx[2] = Math.Max(bx[2], cx); bx[3] = Math.Max(bx[3], cy);
        for (int dy = -2; dy <= 2; dy++) for (int dx = -2; dx <= 2; dx++) {
          int nx = cx + dx, ny = cy + dy; if (nx < 0 || ny < 0 || nx >= bw || ny >= bh) continue;
          int n = ny * bw + nx; if (lab[n] == 0 && cnt[n] >= B * B / 3) { lab[n] = next; q.Enqueue(n); }
        }
      }
      boxes[next] = bx; if (sum > bestSum) { bestSum = sum; best = next; }
    }
    if (best == 0) return;
    var b2 = boxes[best];
    x0 = b2[0] * B; y0 = b2[1] * B; x1 = (b2[2] + 1) * B - 1; y1 = (b2[3] + 1) * B - 1;
  }
  static void Pct(int[] c, out int lo, out int hi) {
    long total = 0; foreach (int v in c) total += v;
    lo = 0; hi = c.Length - 1;
    if (total == 0) return;
    long run = 0;
    for (int i = 0; i < c.Length; i++) { run += c[i]; if (run >= total / 100) { lo = i; break; } }
    run = 0;
    for (int i = c.Length - 1; i >= 0; i--) { run += c[i]; if (run >= total / 100) { hi = i; break; } }
  }
  // Returns [x, y, w, h, bgR, bgG, bgB] of the object bounding box, found on a downscaled copy.
  public static int[] Find(Bitmap src) {
    int sw = 400, sh = (int)Math.Round(400.0 * src.Height / src.Width);
    if (src.Height > src.Width) { sh = 400; sw = (int)Math.Round(400.0 * src.Width / src.Height); }
    using (var small = new Bitmap(sw, sh, PixelFormat.Format24bppRgb)) {
      using (var g = Graphics.FromImage(small)) { g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBilinear; g.DrawImage(src, 0, 0, sw, sh); }
      var bd = small.LockBits(new Rectangle(0, 0, sw, sh), ImageLockMode.ReadOnly, PixelFormat.Format24bppRgb);
      byte[] px = new byte[bd.Stride * sh]; Marshal.Copy(bd.Scan0, px, 0, px.Length); int st = bd.Stride; small.UnlockBits(bd);
      // Background = median colour of a 3px border.
      var rs = new List<int>(); var gs = new List<int>(); var bs = new List<int>();
      for (int y = 0; y < sh; y++) for (int x = 0; x < sw; x++) {
        if (x > 2 && x < sw - 3 && y > 2 && y < sh - 3) continue;
        int i = y * st + x * 3; bs.Add(px[i]); gs.Add(px[i + 1]); rs.Add(px[i + 2]);
      }
      rs.Sort(); gs.Sort(); bs.Sort();
      int br = rs[rs.Count / 2], bgc = gs[gs.Count / 2], bb = bs[bs.Count / 2];
      bool[] onGrid = new bool[sw * sh];
      int[] colCount = new int[sw], rowCount = new int[sh]; Bitmap mask = MaskPath != null ? new Bitmap(sw, sh) : null;
      for (int y = 0; y < sh; y++) for (int x = 0; x < sw; x++) {
        int i = y * st + x * 3;
        // Ring pixels: coloured (gold, gemstones) or much darker than the backdrop (metal reflections).
        // The clear acrylic stand and soft shadows are grey and only slightly darker, so they're ignored.
        int r = px[i + 2], gg = px[i + 1], b = px[i];
        int sat = Math.Max(r, Math.Max(gg, b)) - Math.Min(r, Math.Min(gg, b));
        int bgSat = Math.Max(br, Math.Max(bgc, bb)) - Math.Min(br, Math.Min(bgc, bb));
        int lum = (r * 3 + gg * 6 + b) / 10, bgLum = (br * 3 + bgc * 6 + bb) / 10;
        // Skip a 3% margin: lens vignetting and frame edges read as dark.
        bool inner = x > sw / 10 && x < sw * 9 / 10 && y > sh / 10 && y < sh * 9 / 10;
        bool on = inner && (sat - bgSat > 35 || lum < bgLum - 75); onGrid[y * sw + x] = on; if (on) { colCount[x]++; rowCount[y]++; } if (mask != null) mask.SetPixel(x, y, on ? Color.Black : Color.White);
      }
      if (mask != null) { mask.Save(MaskPath); mask.Dispose(); }
      // Bounds = 1st..99th percentile of ring pixels, so stray specks don't widen the box.
      int x0, x1, y0, y1;
      Pct(colCount, out x0, out x1); Pct(rowCount, out y0, out y1);
      if (Dense) DenseBox(onGrid, sw, sh, ref x0, ref y0, ref x1, ref y1);
      double s = (double)src.Width / sw;
      return new int[] { (int)(x0 * s), (int)(y0 * s), (int)((x1 - x0 + 1) * s), (int)((y1 - y0 + 1) * s), br, bgc, bb };
    }
  }
}
"@

$codec = [Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ep = New-Object Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object Drawing.Imaging.EncoderParameter ([Drawing.Imaging.Encoder]::Quality), 84L
New-Item -ItemType Directory -Force $Dest | Out-Null
$thumbs = @()
foreach ($f in Get-ChildItem $Src -File | Where-Object { $_.Extension -match '^\.jpe?g$' -and (-not $Only -or $_.BaseName -match $Only) } | Sort-Object Name) {
  $img = [Drawing.Image]::FromFile($f.FullName)
  if ($img.PropertyIdList -contains 274) {
    switch ($img.GetPropertyItem(274).Value[0]) { 3 { $img.RotateFlip('Rotate180FlipNone') } 6 { $img.RotateFlip('Rotate90FlipNone') } 8 { $img.RotateFlip('Rotate270FlipNone') } }
  }
  $bmp = New-Object Drawing.Bitmap $img; $img.Dispose()
  if ($MaskDir) { [Cropper]::MaskPath = Join-Path $MaskDir ($f.BaseName + ".png") }
  [Cropper]::Dense = [bool]$Dense
  $r = [Cropper]::Find($bmp)
  # Square crop so the ring fills about $Fill of the frame, kept inside the photo.
  $side = [int]([Math]::Max($r[2], $r[3]) / $Fill)
  $side = [Math]::Min($side, [Math]::Min($bmp.Width, $bmp.Height))
  if ($Necklace) {
    # Necklace on a bust: a full-width square with the front of the strand (its lowest point) just below the centre.
    $bottom = $r[1] + $r[3]; $side = [int][Math]::Min([Math]::Min($bmp.Width, $bmp.Height), [Math]::Max(0.6 * $bmp.Width, ($bmp.Height - $bottom) / 0.45))
    $r = @($r[0], ($r[1] + $r[3] - [int](0.05 * $side)), $r[2], 0, $r[4], $r[5], $r[6])
  }
  $cx = [Math]::Min([Math]::Max($r[0] + $r[2] / 2, $side / 2), $bmp.Width - $side / 2)
  $cy = [Math]::Min([Math]::Max($r[1] + $r[3] / 2, $side / 2), $bmp.Height - $side / 2)
  $out = [Math]::Min($Max, $side)
  $o = New-Object Drawing.Bitmap $out, $out
  $g = [Drawing.Graphics]::FromImage($o)
  $g.Clear([Drawing.Color]::FromArgb($r[4], $r[5], $r[6]))
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
  $srcRect = New-Object Drawing.RectangleF ([float]($cx - $side / 2)), ([float]($cy - $side / 2)), $side, $side
  # Clip the source rect to the image and map to the matching destination area.
  $ix = [Math]::Max(0, $srcRect.X); $iy = [Math]::Max(0, $srcRect.Y)
  $ix2 = [Math]::Min($bmp.Width, $srcRect.Right); $iy2 = [Math]::Min($bmp.Height, $srcRect.Bottom)
  $k = $out / $side
  $dRect = New-Object Drawing.RectangleF ([float](($ix - $srcRect.X) * $k)), ([float](($iy - $srcRect.Y) * $k)), ([float](($ix2 - $ix) * $k)), ([float](($iy2 - $iy) * $k))
  $g.DrawImage($bmp, $dRect, (New-Object Drawing.RectangleF $ix, $iy, ($ix2 - $ix), ($iy2 - $iy)), 'Pixel')
  $g.Dispose()
  $name = $f.BaseName.ToUpper() + ".jpg"
  $o.Save((Join-Path $Dest $name), $codec, $ep)
  $pct = [int](100 * $side * $side / ($bmp.Width * $bmp.Height))
  "{0,-14} kept {1}% of photo, ring box {2}x{3}" -f $f.Name, $pct, $r[2], $r[3]
  $thumbs += ,@($name, $bmp.GetThumbnailImage(160, [int](160 * $bmp.Height / $bmp.Width), $null, [IntPtr]::Zero), $o.GetThumbnailImage(160, 160, $null, [IntPtr]::Zero))
  $bmp.Dispose(); $o.Dispose()
}

if ($Sheet) {
  # Contact sheet: original | cropped, 4 pairs per row.
  $cols = 6; $cw = 182; $ch = 190; $rows = [Math]::Ceiling($thumbs.Count / $cols)
  $sheetBmp = New-Object Drawing.Bitmap ($cols * $cw), ($rows * $ch)
  $g = [Drawing.Graphics]::FromImage($sheetBmp); $g.Clear([Drawing.Color]::FromArgb(90, 90, 90))
  $font = New-Object Drawing.Font 'Arial', 10
  for ($i = 0; $i -lt $thumbs.Count; $i++) {
    $x = ($i % $cols) * $cw; $y = [Math]::Floor($i / $cols) * $ch
    $g.DrawString($thumbs[$i][0], $font, [Drawing.Brushes]::White, $x + 4, $y + 4)
    $g.DrawImage($thumbs[$i][2], $x + 10, $y + 24)
  }
  $g.Dispose(); $sheetBmp.Save($Sheet, $codec, $ep); $sheetBmp.Dispose()
}

