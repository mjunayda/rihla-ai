import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const fontPath = path.join(rootDir, 'node_modules/@fontsource/tajawal/files/tajawal-arabic-700-normal.woff');
const fontBase64 = fs.readFileSync(fontPath).toString('base64');

const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="brandGrad" x1="0%" y1="20%" x2="100%" y2="80%">
      <stop offset="0%" stop-color="#F75AF7"/>
      <stop offset="26%" stop-color="#883BF9"/>
      <stop offset="48%" stop-color="#512DF9"/>
      <stop offset="74%" stop-color="#2F87F3"/>
      <stop offset="100%" stop-color="#03F7EC"/>
    </linearGradient>
    <style>
      @font-face {
        font-family: 'Tajawal';
        font-style: normal;
        font-weight: 700;
        src: url(data:font/woff;charset=utf-8;base64,${fontBase64}) format('woff');
      }
      .mark {
        font-family: 'Tajawal', system-ui, -apple-system, sans-serif;
        font-size: 240px;
        font-weight: 700;
        fill: url(#brandGrad);
        text-anchor: middle;
        dominant-baseline: central;
      }
    </style>
  </defs>
  <rect width="512" height="512" rx="112" fill="#0B0A16"/>
  <text x="256" y="246" class="mark" dir="rtl">رحلة</text>
</svg>
`;

const foregroundSvgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 108 108" width="108" height="108">
  <defs>
    <linearGradient id="brandGrad" x1="0%" y1="20%" x2="100%" y2="80%">
      <stop offset="0%" stop-color="#F75AF7"/>
      <stop offset="26%" stop-color="#883BF9"/>
      <stop offset="48%" stop-color="#512DF9"/>
      <stop offset="74%" stop-color="#2F87F3"/>
      <stop offset="100%" stop-color="#03F7EC"/>
    </linearGradient>
    <style>
      @font-face {
        font-family: 'Tajawal';
        font-style: normal;
        font-weight: 700;
        src: url(data:font/woff;charset=utf-8;base64,${fontBase64}) format('woff');
      }
      .mark {
        font-family: 'Tajawal', system-ui, -apple-system, sans-serif;
        font-size: 46px;
        font-weight: 700;
        fill: url(#brandGrad);
        text-anchor: middle;
        dominant-baseline: central;
      }
    </style>
  </defs>
  <text x="54" y="52" class="mark" dir="rtl">رحلة</text>
</svg>
`;

fs.mkdirSync(path.join(rootDir, 'public'), { recursive: true });
fs.mkdirSync(path.join(rootDir, 'android/app/src/main/res/drawable'), { recursive: true });

fs.writeFileSync(path.join(rootDir, 'public/rihla-icon.svg'), svgContent);
fs.writeFileSync(path.join(rootDir, 'android/app/src/main/res/drawable/ic_launcher_mark.svg'), svgContent);
fs.writeFileSync(path.join(rootDir, 'android/app/src/main/res/drawable/ic_launcher_foreground.svg'), foregroundSvgContent);

console.log('SVG icons generated successfully!');
