param(
  [Parameter(Mandatory=$true)][string]$InputPath,
  [Parameter(Mandatory=$true)][string]$OutIdlePath,
  [Parameter(Mandatory=$true)][string]$OutTalkPath,
  [int]$ViewportW = 1600,
  [int]$ViewportH = 960,
  [double]$BoxX = 188,
  [double]$BoxY = 135.75,
  [double]$BoxW = 1224,
  [double]$BoxH = 688.5,
  [int]$OutSize = 560
)

Add-Type -AssemblyName System.Drawing

$csharp = @"
using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class MagentaSpriteExtractor {
    private static bool IsStrongMagenta(byte r, byte g, byte b) {
        int minRB = r < b ? r : b;
        int mScore = minRB - g;
        // Pure/near magenta: high R and B, much lower G, and R/B relatively balanced
        return (mScore > 42 && Math.Abs(r - b) < 88 && minRB > 110);
    }

    private static bool IsSoftMagenta(byte r, byte g, byte b) {
        int minRB = r < b ? r : b;
        int mScore = minRB - g;
        return (mScore > 16 && Math.Abs(r - b) < 95 && minRB > 85);
    }

    public static Bitmap ExtractHalf(Bitmap src, Rectangle cropRect) {
        int w = cropRect.Width;
        int h = cropRect.Height;
        Bitmap sub = new Bitmap(w, h, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(sub)) {
            g.DrawImage(src, new Rectangle(0, 0, w, h), cropRect, GraphicsUnit.Pixel);
        }

        BitmapData bd = sub.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int stride = bd.Stride;
        byte[] px = new byte[stride * h];
        Marshal.Copy(bd.Scan0, px, 0, px.Length);

        // 1. Flood-fill from all 4 outer borders for strong magenta background (100% protects interior blush/red!)
        bool[] bg = new bool[w * h];
        Queue<int> q = new Queue<int>(w * 4);
        Action<int, int> enqueueIfBg = (x, y) => {
            int id = y * w + x;
            if (bg[id]) return;
            int o = y * stride + x * 4;
            if (IsStrongMagenta(px[o + 2], px[o + 1], px[o])) {
                bg[id] = true;
                q.Enqueue(id);
            }
        };
        for (int x = 0; x < w; x++) { enqueueIfBg(x, 0); enqueueIfBg(x, h - 1); }
        for (int y = 0; y < h; y++) { enqueueIfBg(0, y); enqueueIfBg(w - 1, y); }

        int[] dx = { -1, 1, 0, 0 };
        int[] dy = { 0, 0, -1, 1 };
        while (q.Count > 0) {
            int cur = q.Dequeue();
            int cx = cur % w;
            int cy = cur / w;
            for (int d = 0; d < 4; d++) {
                int nx = cx + dx[d];
                int ny = cy + dy[d];
                if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                int nid = ny * w + nx;
                if (bg[nid]) continue;
                int o = ny * stride + nx * 4;
                if (IsStrongMagenta(px[o + 2], px[o + 1], px[o])) {
                    bg[nid] = true;
                    q.Enqueue(nid);
                }
            }
        }

        // 1b. Second pass: remove small enclosed pure-magenta holes (e.g., between arm and torso / cup handle)
        // Only if pixel is VERY pure magenta (mScore > 115, minRB > 175) so pink cheek blush is never touched!
        for (int y = 1; y < h - 1; y++) {
            for (int x = 1; x < w - 1; x++) {
                int id = y * w + x;
                if (bg[id]) continue;
                int o = y * stride + x * 4;
                byte r = px[o + 2], g = px[o + 1], b = px[o];
                int minRB = r < b ? r : b;
                if (minRB > 175 && (minRB - g) > 115 && Math.Abs(r - b) < 55) {
                    bg[id] = true;
                    q.Enqueue(id);
                }
            }
        }
        while (q.Count > 0) {
            int cur = q.Dequeue();
            int cx = cur % w;
            int cy = cur / w;
            for (int d = 0; d < 4; d++) {
                int nx = cx + dx[d];
                int ny = cy + dy[d];
                if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                int nid = ny * w + nx;
                if (bg[nid]) continue;
                int o = ny * stride + nx * 4;
                if (IsStrongMagenta(px[o + 2], px[o + 1], px[o])) {
                    bg[nid] = true;
                    q.Enqueue(nid);
                }
            }
        }

        // 1c. Also clean semi-transparent translucent pink steam puffs floating strictly in background-adjacent zone
        for (int iter = 0; iter < 5; iter++) {
            List<int> nextClear = new List<int>();
            for (int y = 1; y < h - 1; y++) {
                for (int x = 1; x < w - 1; x++) {
                    int id = y * w + x;
                    if (bg[id]) continue;
                    if (!(bg[id - 1] || bg[id + 1] || bg[id - w] || bg[id + w])) continue;
                    int o = y * stride + x * 4;
                    byte r = px[o + 2], g = px[o + 1], b = px[o];
                    int minRB = r < b ? r : b;
                    int lum = (r + g + b) / 3;
                    // Faint pink/lavender semi-transparent steam or anti-alias halo right against magenta bg
                    if (IsSoftMagenta(r, g, b) && (minRB - g > 24 || (lum > 185 && b > g + 16 && r > g + 16))) {
                        nextClear.Add(id);
                    }
                }
            }
            if (nextClear.Count == 0) break;
            foreach (int id in nextClear) bg[id] = true;
        }

        // 2. Apply transparency + 2px smooth dark-ink edge despill (ZERO magenta fringe, ZERO white halo!)
        byte[] distBg = new byte[w * h];
        for (int i = 0; i < w * h; i++) distBg[i] = bg[i] ? (byte)0 : (byte)255;
        for (int pass = 1; pass <= 3; pass++) {
            for (int y = 1; y < h - 1; y++) {
                for (int x = 1; x < w - 1; x++) {
                    int id = y * w + x;
                    if (distBg[id] != 255) continue;
                    if (distBg[id - 1] == pass - 1 || distBg[id + 1] == pass - 1 || distBg[id - w] == pass - 1 || distBg[id + w] == pass - 1) {
                        distBg[id] = (byte)pass;
                    }
                }
            }
        }

        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                int id = y * w + x;
                int o = y * stride + x * 4;
                if (bg[id]) {
                    px[o] = 0; px[o + 1] = 0; px[o + 2] = 0; px[o + 3] = 0;
                    continue;
                }
                byte r = px[o + 2], g = px[o + 1], b = px[o];
                int d = distBg[id];
                if (d <= 2) {
                    int minRB = r < b ? r : b;
                    int mScore = minRB - g;
                    if (mScore > 6) {
                        // Despill magenta right on the outer ink edge toward dark warm brown ink (#3B2618)
                        float k = Math.Min(1.0f, mScore / 90.0f);
                        int nr = (int)Math.Max(0, r - mScore * 0.92f);
                        int nb = (int)Math.Max(0, b - mScore * 1.05f);
                        int ng = Math.Min(255, g + (int)(mScore * 0.08f));
                        // Soft alpha feather ONLY on the outermost 1px edge if strong magenta mix
                        int alpha = (d == 1 && mScore > 26) ? (int)Math.Max(0, 255 * (1.0f - k * 0.88f)) : (d == 1 ? (int)(255 * (1.0f - k * 0.45f)) : 255);
                        px[o + 2] = (byte)Math.Min(255, nr);
                        px[o + 1] = (byte)Math.Min(255, ng);
                        px[o]     = (byte)Math.Min(255, nb);
                        px[o + 3] = (byte)alpha;
                    }
                }
            }
        }

        // 3. Remove tiny isolated floating specks (keep only connected components >= 120 pixels)
        bool[] vis = new bool[w * h];
        List<int> comp = new List<int>();
        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                int id = y * w + x;
                if (vis[id] || px[y * stride + x * 4 + 3] < 20) continue;
                comp.Clear();
                q.Clear();
                vis[id] = true;
                q.Enqueue(id);
                while (q.Count > 0) {
                    int cur = q.Dequeue();
                    comp.Add(cur);
                    int cx = cur % w;
                    int cy = cur / w;
                    for (int d = 0; d < 4; d++) {
                        int nx = cx + dx[d];
                        int ny = cy + dy[d];
                        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
                        int nid = ny * w + nx;
                        if (vis[nid] || px[ny * stride + nx * 4 + 3] < 20) continue;
                        vis[nid] = true;
                        q.Enqueue(nid);
                    }
                }
                if (comp.Count < 180) {
                    foreach (int cid in comp) {
                        int cy = cid / w;
                        int cx = cid % w;
                        int o = cy * stride + cx * 4;
                        px[o] = 0; px[o + 1] = 0; px[o + 2] = 0; px[o + 3] = 0;
                    }
                }
            }
        }

        Marshal.Copy(px, 0, bd.Scan0, px.Length);
        sub.UnlockBits(bd);
        return sub;
    }

    public static Rectangle FindTightBounds(Bitmap bmp) {
        int w = bmp.Width, h = bmp.Height;
        BitmapData bd = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadOnly, PixelFormat.Format32bppArgb);
        int stride = bd.Stride;
        byte[] px = new byte[stride * h];
        Marshal.Copy(bd.Scan0, px, 0, px.Length);
        bmp.UnlockBits(bd);

        int minX = w, minY = h, maxX = 0, maxY = 0;
        for (int y = 0; y < h; y++) {
            for (int x = 0; x < w; x++) {
                if (px[y * stride + x * 4 + 3] > 30) {
                    if (x < minX) minX = x;
                    if (y < minY) minY = y;
                    if (x > maxX) maxX = x;
                    if (y > maxY) maxY = y;
                }
            }
        }
        if (maxX <= minX || maxY <= minY) return new Rectangle(0, 0, w, h);
        return new Rectangle(minX, minY, maxX - minX + 1, maxY - minY + 1);
    }

    // Align both sprites to identical bottom-center + identical scale so head/eyes/body stay 100% locked when swapping idle <-> talk!
    public static void SaveAlignedPair(Bitmap idleRaw, Bitmap talkRaw, string outIdle, string outTalk, int outSize) {
        Rectangle b1 = FindTightBounds(idleRaw);
        Rectangle b2 = FindTightBounds(talkRaw);
        int maxW = Math.Max(b1.Width, b2.Width);
        int maxH = Math.Max(b1.Height, b2.Height);
        float pad = outSize * 0.04f;
        float availW = outSize - pad * 2;
        float availH = outSize - pad;
        float scale = Math.Min(availW / maxW, availH / maxH);

        Action<Bitmap, Rectangle, string> renderOne = (raw, b, path) => {
            using (Bitmap dst = new Bitmap(outSize, outSize, PixelFormat.Format32bppArgb))
            using (Graphics g = Graphics.FromImage(dst)) {
                g.Clear(Color.Transparent);
                g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g.SmoothingMode = SmoothingMode.HighQuality;
                g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                float dw = b.Width * scale;
                float dh = b.Height * scale;
                float dx = (outSize - dw) * 0.5f;
                // Anchor flush to bottom edge so parrot sits seamlessly behind the foreground counter!
                float dy = outSize - dh;
                g.DrawImage(raw, new RectangleF(dx, dy, dw, dh), b, GraphicsUnit.Pixel);
                dst.Save(path, ImageFormat.Png);
            }
        };
        renderOne(idleRaw, b1, outIdle);
        renderOne(talkRaw, b2, outTalk);
    }
}
"@

if (-not ([System.Management.Automation.PSTypeName]'MagentaSpriteExtractor').Type) {
  Add-Type -TypeDefinition $csharp -ReferencedAssemblies System.Drawing
}

$src = [System.Drawing.Bitmap]::FromFile($InputPath)
$sx = $src.Width / [double]$ViewportW
$sy = $src.Height / [double]$ViewportH
$ix = [int][math]::Round(($BoxX + 10) * $sx)
$iy = [int][math]::Round(($BoxY + 10) * $sy)
$iw = [int][math]::Round(($BoxW - 20) * $sx)
$ih = [int][math]::Round(($BoxH - 20) * $sy)
$halfW = [int][math]::Floor($iw / 2)

$leftRect  = New-Object System.Drawing.Rectangle($ix, $iy, $halfW, $ih)
$rightRect = New-Object System.Drawing.Rectangle(($ix + $halfW), $iy, ($iw - $halfW), $ih)

$idleBmp = [MagentaSpriteExtractor]::ExtractHalf($src, $leftRect)
$talkBmp = [MagentaSpriteExtractor]::ExtractHalf($src, $rightRect)
[MagentaSpriteExtractor]::SaveAlignedPair($idleBmp, $talkBmp, $OutIdlePath, $OutTalkPath, $OutSize)

$idleBmp.Dispose(); $talkBmp.Dispose(); $src.Dispose()
Write-Output ("EXTRACTED: " + (Split-Path $OutIdlePath -Leaf) + " (" + [math]::Round((Get-Item $OutIdlePath).Length/1KB,1) + " KB) + " + (Split-Path $OutTalkPath -Leaf) + " (" + [math]::Round((Get-Item $OutTalkPath).Length/1KB,1) + " KB)")
