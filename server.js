import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createProxyMiddleware } from 'http-proxy-middleware';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use('/api', createProxyMiddleware({
  // 👇 تغییر مهم: اضافه کردن /api به انتهای آدرس target
  target: 'https://daneshamoozyar.org/api', 
  changeOrigin: true,
  secure: false,
  onProxyReq: (proxyReq, req, res) => {
    // حذف هدر Origin برای جلوگیری از حساسیت سرور مقصد
    proxyReq.removeHeader('origin');
    console.log(`📡 [Proxy] Forwarding to: https://daneshamoozyar.org/api${proxyReq.path}`);
  }
}));

app.use(express.static(path.join(__dirname, 'dist')));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ سرور پروکسی آماده است!`);
  console.log(`🌐 به http://localhost:${PORT} بروید`);
});