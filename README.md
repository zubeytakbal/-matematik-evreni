# Matematik Evreni
Khan Academy esintili, fonksiyon-limit-türev-integral odaklı bir landing page taslağı.

## İçerik
- Ana sayfada çekirdek konular ve öğrenme yolculuğu
- Basit ilerleme kartı ve çağrı butonları
- E-posta formu (demo) başarı mesajı gösterir

## Docusaurus ile geliştirme fikri

Facebook'un açık kaynaklı **[Docusaurus](https://github.com/facebook/docusaurus)** projesi; dokümantasyon, blog ve çoklu dil desteği sunan, React tabanlı bir statik site üreticisi. Matematik Evreni'ni içerik ağırlıklı bir platforma dönüştürmek için Docusaurus'u şu şekilde kullanabilirsin:

1. **Docusaurus şablonunu klonla**
   ```bash
   npx create-docusaurus@latest matematik-evreni-docs classic
   cd matematik-evreni-docs
   npm install
   npm run start
   ```
   Bu komut klasik tema ile lokal geliştirme sunucusunu (varsayılan 3000) açar.

2. **Bu depo ile entegrasyon**
   - `static/` klasörüne mevcut `styles.css`, `script.js` ve görselleri ekle; `index.html` içindeki ana içerik bloklarını `src/pages/index.js` içine JSX olarak taşı.
   - `docusaurus.config.js` içinde site adı, footer linkleri ve navbar ögelerini "Fonksiyonlar", "Limit", "Türev", "İntegral" gibi bölümlerle doldur.
   - `docs/` klasöründe her konu için Markdown sayfaları aç (örn. `docs/fonksiyonlar/giris.md`) ve `sidebar.js` ile gezinme ağaçlarını tanımla.

3. **Dağıtım**
   ```bash
   npm run build
   npm run serve
   ```
   Üretilen `build/` klasörü statik dosya olarak herhangi bir sunucuya (Netlify, Vercel veya kendi Node sunucun) aktarılabilir.

Bu repo kısa vadede statik HTML/CSS için hafif bir başlangıç sağlar; yukarıdaki adımlar Docusaurus'a geçişte izlemen gereken yolu özetler.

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
