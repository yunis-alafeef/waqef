import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

// CRC32 table for valid PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });

  return Buffer.concat([
    signature,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return (
    Math.min(Math.max(qx, qy), 0) +
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) -
    r
  );
}

function blendPixel(buf, idx, r, g, b, a) {
  if (a <= 0) return;
  const alpha = Math.min(1, Math.max(0, a));
  const inv = 1 - alpha;
  buf[idx] = Math.round(r * alpha + buf[idx] * inv);
  buf[idx + 1] = Math.round(g * alpha + buf[idx + 1] * inv);
  buf[idx + 2] = Math.round(b * alpha + buf[idx + 2] * inv);
  buf[idx + 3] = Math.round(Math.min(255, alpha * 255 + buf[idx + 3] * inv));
}

function renderIcon(size, { maskable = false } = {}) {
  const rgba = Buffer.alloc(size * size * 4);
  const scale = maskable ? 0.72 : 1.0; // >= 14% safe-zone padding on all sides for maskable
  const half = size / 2;
  const aa = 1.25 / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      // Normalized coords in [-1, 1]
      const nx = (x + 0.5 - half) / half;
      const ny = (y + 0.5 - half) / half;

      // Gradient background (#0E4D36 -> #083323)
      const t = (nx + ny + 2) / 4;
      const bgR = Math.round(14 + (8 - 14) * t);
      const bgG = Math.round(77 + (51 - 77) * t);
      const bgB = Math.round(54 + (35 - 54) * t);

      if (maskable) {
        rgba[idx] = bgR;
        rgba[idx + 1] = bgG;
        rgba[idx + 2] = bgB;
        rgba[idx + 3] = 255;
      } else {
        const outerDist = sdRoundedBox(nx, ny, 1.0, 1.0, 0.37);
        const bgAlpha = Math.max(0, Math.min(1, 0.5 - outerDist / (aa * 2)));
        rgba[idx] = bgR;
        rgba[idx + 1] = bgG;
        rgba[idx + 2] = bgB;
        rgba[idx + 3] = Math.round(bgAlpha * 255);
      }

      if (rgba[idx + 3] === 0) continue;

      // Inner coordinates scaled for emblem
      const ex = nx / scale;
      const ey = ny / scale;

      // Subtle gold outer border (only non-maskable)
      if (!maskable) {
        const borderDist = Math.abs(sdRoundedBox(ex, ey, 0.89, 0.89, 0.29)) - 0.012;
        if (borderDist < aa * 2) {
          const a = Math.max(0, Math.min(1, 0.5 - borderDist / (aa * 2))) * 0.45;
          blendPixel(rgba, idx, 223, 192, 112, a);
        }
      }

      // 8-point Islamic geometric star (two rotated squares)
      const sq1 = Math.abs(sdRoundedBox(ex, ey, 0.44, 0.44, 0.05)) - 0.022;
      const rx = (ex + ey) * Math.SQRT1_2;
      const ry = (-ex + ey) * Math.SQRT1_2;
      const sq2 = Math.abs(sdRoundedBox(rx, ry, 0.44, 0.44, 0.05)) - 0.022;
      const starDist = Math.min(sq1, sq2);
      if (starDist < aa * 2) {
        const a = Math.max(0, Math.min(1, 0.5 - starDist / (aa * 2)));
        blendPixel(rgba, idx, 212, 175, 86, a);
      }

      // Center dark circle fill
      const rad = Math.hypot(ex, ey);
      const circleFillDist = rad - 0.34;
      if (circleFillDist < aa * 2) {
        const a = Math.max(0, Math.min(1, 0.5 - circleFillDist / (aa * 2)));
        blendPixel(rgba, idx, 8, 51, 35, a);
      }

      // Gold circle ring
      const ringDist = Math.abs(rad - 0.34) - 0.018;
      if (ringDist < aa * 2) {
        const a = Math.max(0, Math.min(1, 0.5 - ringDist / (aa * 2)));
        blendPixel(rgba, idx, 223, 192, 112, a);
      }

      // Inner arch & document lines in ivory/gold
      const archTop = Math.abs(Math.hypot(ex, ey + 0.03) - 0.145) - 0.017;
      const archSideL = Math.max(Math.abs(ex + 0.145) - 0.017, Math.max(-0.03 - ey, ey - 0.16));
      const archSideR = Math.max(Math.abs(ex - 0.145) - 0.017, Math.max(-0.03 - ey, ey - 0.16));
      const archBase = Math.max(Math.abs(ey - 0.16) - 0.017, Math.abs(ex) - 0.162);
      const archArc = ey <= -0.03 ? archTop : 1;
      const archDist = Math.min(archArc, archSideL, archSideR, archBase);
      if (archDist < aa * 2) {
        const a = Math.max(0, Math.min(1, 0.5 - archDist / (aa * 2)));
        blendPixel(rgba, idx, 250, 247, 240, a);
      }

      // Gold horizontal manuscript lines + dot inside arch
      const line1 = Math.max(Math.abs(ey - 0.02) - 0.014, Math.abs(ex) - 0.085);
      const line2 = Math.max(Math.abs(ey - 0.09) - 0.014, Math.abs(ex) - 0.085);
      const dot = Math.hypot(ex, ey + 0.095) - 0.025;
      const goldInner = Math.min(line1, line2, dot);
      if (goldInner < aa * 2) {
        const a = Math.max(0, Math.min(1, 0.5 - goldInner / (aa * 2)));
        blendPixel(rgba, idx, 223, 192, 112, a);
      }
    }
  }

  return encodePNG(size, size, rgba);
}

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

fs.writeFileSync(path.join(publicDir, 'pwa-192x192.png'), renderIcon(192));
fs.writeFileSync(path.join(publicDir, 'pwa-512x512.png'), renderIcon(512));
fs.writeFileSync(path.join(publicDir, 'pwa-maskable-512x512.png'), renderIcon(512, { maskable: true }));
fs.writeFileSync(path.join(publicDir, 'apple-touch-icon.png'), renderIcon(180));

console.log('Generated PWA PNG icons in public/');
