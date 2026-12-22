# Ürün görselleri

Ürün görselleri fotoğraf değildir; `scene.js` içindeki 3B modellerden stüdyo ışığıyla üretilir. Hazır çıktılar `public/images/products` altında durur, siteyi çalıştırmak için bu klasöre gerek yoktur.

Yeniden üretmek için:

```bash
npm run seed
npm install --no-save three esbuild playwright-core
node tools/renders/render.mjs
```

Bilgisayarda Google Chrome kurulu olmalıdır.
