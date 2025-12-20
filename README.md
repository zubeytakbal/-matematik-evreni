# Matematik Evreni
Khan Academy esintili, fonksiyon-limit-türev-integral odaklı bir landing page taslağı.

## İçerik
- Ana sayfada çekirdek konular ve öğrenme yolculuğu
- Basit ilerleme kartı ve çağrı butonları
- E-posta formu (demo) başarı mesajı gösterir

## Kullanım
### Hızlı önizleme
1. Depoyu klonla veya indirdiğin klasöre gir.
2. `index.html` dosyasını tarayıcıda aç.

### Node (3000 portu) üzerinde çalıştırma
Yerel Node.js sürecine entegre etmek için basit HTTP sunucusu eklendi.

```bash
npm start
# veya PORT=5000 npm start
```

- Varsayılan port 3000'dir, tarayıcıdan http://localhost:3000 adresine git.
- Var olan bir Express/Node uygulamasında kullanmak istersen `index.html`, `styles.css` ve `script.js` dosyalarını `public` klasörüne taşıyıp statik servis ekleyebilirsin:
  ```js
  app.use(express.static(path.join(__dirname, 'public')));
  ```

### Notlar
- Sunucu bağımlılıksızdır (yerleşik `http`, `fs`, `path` modüllerini kullanır) ve SPA olmadığı için kök dizinden statik dosyaları döndürür.
- Tasarım koyu temalıdır; içerikleri eklediğinde aynı yapıyı koruyabilir veya bölümlere yeni linkler ekleyebilirsin.
