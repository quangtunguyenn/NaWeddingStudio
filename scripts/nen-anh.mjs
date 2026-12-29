// Nén ảnh cho website: AVIF nhiều cỡ (trình duyệt cũ dùng WebP có sẵn).
// Chạy: node scripts/nen-anh.mjs         bỏ qua ảnh đã nén, thêm --lai để nén lại từ đầu
// Ảnh gốc lấy từ photos-data theo photos-data/ban-do-anh.json; không có thì dùng bản WebP lớn nhất.
import fs from 'node:fs';
import sharp from 'sharp';

const again = process.argv.includes('--lai');
const map = fs.existsSync('photos-data/ban-do-anh.json') ? JSON.parse(fs.readFileSync('photos-data/ban-do-anh.json', 'utf8')) : {};
const cropped = ['22', '42']; // bản web đã cắt bớt so với ảnh gốc, giữ đúng khung bản web
const jobs = [];
const add = (from, to, size) => { if (again || !fs.existsSync(to)) jobs.push([from, to, size]); };

for (const f of fs.readdirSync('public/img').filter(f => /^na-\d+-1920\.webp$/.test(f))) {
  const id = f.slice(3, 5), web = `public/img/${f}`, raw = `photos-data/tư liệu/${map[id]}`;
  const from = !cropped.includes(id) && map[id] && fs.existsSync(raw) ? raw : web;
  const { width, height } = await sharp(web).metadata();
  for (const w of width > height ? [480, 960, 1440, 1920] : [480, 720, 960, 1366]) add(from, `public/img/na-${id}-${w}.avif`, { width: Math.min(w, width) });
}
for (const f of fs.readdirSync('public/cut').filter(f => f.endsWith('-full.webp'))) {
  const id = f.replace('-full.webp', ''), from = `public/cut/${f}`, { height } = await sharp(from).metadata();
  for (const h of [700, 1000, 1300]) if (h < height - 50) add(from, `public/cut/${id}-${h}.avif`, { height: h });
  add(from, `public/cut/${id}-full.avif`, { height });
}
const next = async () => {
  for (let j; (j = jobs.shift());) {
    const [from, to, size] = j;
    await sharp(from).resize({ ...size, withoutEnlargement: true }).avif({ quality: 56, effort: 5, chromaSubsampling: '4:2:0' }).toFile(to);
  }
};
await Promise.all([next(), next(), next()]);
