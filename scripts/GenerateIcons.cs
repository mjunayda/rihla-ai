using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;
using System.IO;

class Program {
    static void Main(string[] args) {
        string baseDir = Directory.GetCurrentDirectory();
        string resDir = Path.Combine(baseDir, "android", "app", "src", "main", "res");

        var densities = new[] {
            new { Name = "mdpi", IconSize = 48, FgSize = 108 },
            new { Name = "hdpi", IconSize = 72, FgSize = 162 },
            new { Name = "xhdpi", IconSize = 96, FgSize = 216 },
            new { Name = "xxhdpi", IconSize = 144, FgSize = 324 },
            new { Name = "xxxhdpi", IconSize = 192, FgSize = 432 }
        };

        foreach (var d in densities) {
            string folder = Path.Combine(resDir, "mipmap-" + d.Name);
            Directory.CreateDirectory(folder);

            // 1. ic_launcher.png (legacy rounded square)
            using (var bmp = RenderIcon(d.IconSize, "legacy")) {
                bmp.Save(Path.Combine(folder, "ic_launcher.png"), ImageFormat.Png);
            }

            // 2. ic_launcher_round.png (circle)
            using (var bmp = RenderIcon(d.IconSize, "round")) {
                bmp.Save(Path.Combine(folder, "ic_launcher_round.png"), ImageFormat.Png);
            }

            // 3. ic_launcher_foreground.png (transparent)
            using (var bmp = RenderIcon(d.FgSize, "foreground")) {
                bmp.Save(Path.Combine(folder, "ic_launcher_foreground.png"), ImageFormat.Png);
            }

            Console.WriteLine("Generated icons for: " + d.Name);
        }

        // Web 512px icon
        string publicDir = Path.Combine(baseDir, "public");
        Directory.CreateDirectory(publicDir);
        using (var bmp = RenderIcon(512, "legacy")) {
            bmp.Save(Path.Combine(publicDir, "rihla-icon-512.png"), ImageFormat.Png);
        }

        Console.WriteLine("All mipmap icons generated successfully!");
    }

    static Bitmap RenderIcon(int size, string mode) {
        Bitmap bmp = new Bitmap(size, size, PixelFormat.Format32bppArgb);
        using (Graphics g = Graphics.FromImage(bmp)) {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;

            Color darkBg = ColorTranslator.FromHtml("#0B0A16");

            if (mode == "legacy") {
                int r = (int)Math.Round(size * 0.22);
                using (GraphicsPath path = RoundedRect(new Rectangle(0, 0, size, size), r))
                using (SolidBrush bgBrush = new SolidBrush(darkBg)) {
                    g.FillPath(bgBrush, path);
                }
            } else if (mode == "round") {
                using (SolidBrush bgBrush = new SolidBrush(darkBg)) {
                    g.FillEllipse(bgBrush, 0, 0, size, size);
                }
            }
            // mode == "foreground" leaves background transparent

            // Brand gradient
            using (LinearGradientBrush gradBrush = new LinearGradientBrush(
                new PointF(0, size * 0.2f),
                new PointF(size, size * 0.8f),
                Color.White, Color.White)) {

                ColorBlend cb = new ColorBlend();
                cb.Colors = new[] {
                    ColorTranslator.FromHtml("#F75AF7"),
                    ColorTranslator.FromHtml("#883BF9"),
                    ColorTranslator.FromHtml("#512DF9"),
                    ColorTranslator.FromHtml("#2F87F3"),
                    ColorTranslator.FromHtml("#03F7EC")
                };
                cb.Positions = new[] { 0.0f, 0.26f, 0.48f, 0.74f, 1.0f };
                gradBrush.InterpolationColors = cb;

                // "رحلة" in Unicode
                string text = "\u0631\u062D\u0644\u0629";
                // Single line text size
                float fontSize = mode == "foreground" ? size * 0.26f : size * 0.32f;

                Font font = null;
                string[] fontCandidates = new[] { "Segoe UI", "Tahoma", "Arial" };
                foreach (var fontName in fontCandidates) {
                    try {
                        font = new Font(fontName, fontSize, FontStyle.Bold, GraphicsUnit.Pixel);
                        break;
                    } catch {}
                }
                if (font == null) {
                    font = new Font(FontFamily.GenericSansSerif, fontSize, FontStyle.Bold, GraphicsUnit.Pixel);
                }

                using (font)
                using (StringFormat sf = new StringFormat()) {
                    sf.Alignment = StringAlignment.Center;
                    sf.LineAlignment = StringAlignment.Center;
                    sf.FormatFlags = StringFormatFlags.DirectionRightToLeft | StringFormatFlags.NoWrap;

                    float yOffset = size * -0.02f;
                    RectangleF layoutRect = new RectangleF(0, yOffset, size, size);
                    g.DrawString(text, font, gradBrush, layoutRect, sf);
                }
            }
        }
        return bmp;
    }

    static GraphicsPath RoundedRect(Rectangle bounds, int radius) {
        int diameter = radius * 2;
        Size size = new Size(diameter, diameter);
        Rectangle arc = new Rectangle(bounds.Location, size);
        GraphicsPath path = new GraphicsPath();

        if (radius == 0) {
            path.AddRectangle(bounds);
            return path;
        }

        path.AddArc(arc, 180, 90);
        arc.X = bounds.Right - diameter;
        path.AddArc(arc, 270, 90);
        arc.Y = bounds.Bottom - diameter;
        path.AddArc(arc, 0, 90);
        arc.X = bounds.Left;
        path.AddArc(arc, 90, 90);
        path.CloseFigure();
        return path;
    }
}
