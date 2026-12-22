# GeoExplore Pro — İnteraktif Maden Arama & Sondaj Dashboard (PWA)

Tarayıcı tabanlı, hiçbir sunucu kurulumu gerektirmeyen ve **Progressive Web App (PWA)** olarak Windows bilgisayarlara veya Android/iOS tabletlere kurulabilen çok-elementli maden arama ve sondaj analiz uygulamasıdır.

> 🔒 **Veri Gizliliği Garantisi:** Bu depo yalnızca %100 sentetik bir örnek demo sahası içerir. Uygulamaya sürükleyip bıraktığınız tüm gerçek `.xlsx` / `.csv` verileri yalnızca cihazınızın kendi tarayıcı belleğinde (RAM veya isteğe bağlı yerel IndexedDB) işlenir; **hiçbir sunucuya gönderilmez**.

---

## Temel Özellikler
* **🗺️ 2D Harita (Plan View — UTM):** 1:1 ölçekli kuyu başları, Desurvey eğimli kuyu izleri, yüzey jeokimya ısı/nokta katmanları, seçilen elemente göre **Yanal Devamlılık Zarfı (ha)** ve 2-element birliktelik vurgusu.
* **🧊 3B Sondaj Görünümü:** Gerçek UTM `(Doğu, Kuzey, Kot)` uzayında döndürülebilir 3B sondaj izleri, ayarlanabilir düşey abartı (`1x–3x`) ve cevherli zon merkezleri.
* **🧱 Fence Diagram (2D Kesit & 3B Perde):** Seçilen 2–10 kuyu arasında topografya profili, litoloji korelasyonu ve cevherli zon devamlılık kesiti.
* **🔗 Element Birlikteliği:** Tıklanabilir `8×8` log-korelasyon matrisi, 4-kadranlı Log-Log saçılım grafiği ve ortak zenginleşme harita filtresi.
* **📊 Kuyu Logu (Strip Log & 2D Eğim Kesiti):** Litoloji, alterasyon, aktif element ve eşlikçi element sütunları; dinamik cut-off çizgisi ve iç seyrelme (`0/1/2 m`) hesaplaması.
* **🛡️ Otomatik QA/QC & Excel Şablonu:** Ters Doğu/Kuzey koordinatı, `/`↔`-` kuyu ID farkı, pozitif Dip açısı ve `<DL` dedeksiyon altı değer düzeltmesi.

---

## GitHub Pages ile Yayınlama (3 Adım)
1. GitHub'da yeni bir depo (repository) oluşturun (ör. `GeoExplore-Pro`).
2. Bu klasördeki tüm dosyaları (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `README.md` ve `icons/` klasörü) deponun ana dizinine yükleyin.
3. Depoda **Settings → Pages → Build and deployment** altında:
   * **Source:** `Deploy from a branch`
   * **Branch:** `main` / `/ (root)` seçip **Save** butonuna basın.
   * 1–2 dakika içinde `https://<kullanici-adiniz>.github.io/GeoExplore-Pro/` adresinden uygulamanız yayına girer.

---

## Uygulama Olarak Yükleme (PWA — Çevrimdışı Kullanım)
GitHub Pages adresinizi bir kez internet varken açtığınızda Service Worker (`sw.js`) uygulamayı ve grafik kütüphanelerini cihazın önbelleğine alır:
* **Windows (Chrome / Edge):** Üst bardaki **`📲 Uygulamayı Yükle`** butonuna (veya adres çubuğundaki yükleme simgesine) tıklayın. Uygulama Başlat Menüsü ve Masaüstüne bağımsız pencere olarak eklenir.
* **Android Tablet / Telefon (Chrome):** **`📲 Uygulamayı Yükle`** butonuna veya menüden **"Ana ekrana ekle / Uygulamayı yükle"** seçeneğine dokunun.
* **Sahada Çevrimdışı Veri Saklama:** `Veri Yükle` penceresinde **"Bu cihazda sakla"** kutucuğunu işaretlerseniz yüklediğiniz Excel dosyaları yalnızca o tablet/PC'deki yerel IndexedDB'de tutulur; internet olmadan sahada uygulamayı tekrar açtığınızda verileriniz hazır gelir.

---

## Excel Şablon Yapısı
Uygulama içindeki **`⚙️ Araçlar → Örnek Excel Şablonu`** butonuna basarak 5 sayfalık hazır şablonu indirebilirsiniz:
* `Collar`: `DH_ID`, `Dogu`, `Kuzey`, `Kot`, `Derinlik`, `Yil`
* `Desurvey`: `DH_ID`, `Derinlik`, `Azimuth`, `Dip`
* `Assay`: `DH_ID`, `Numune_No`, `Giris`, `Cikis`, `Au_ppb`, `Ag_ppm`, `Cu_ppm`, `Pb_ppm`, `Zn_ppm`, `Mo_ppm`, `As_ppm`, `Sb_ppm`
* `Litoloji`: `DH_ID`, `Giris`, `Cikis`, `Litoloji`, `Alterasyon`
* `Yuzey_Jeokimya`: `Tip`, `Numune_No`, `Dogu`, `Kuzey`, `Au_ppb`, `Ag_ppm`, `Cu_ppm`, `Pb_ppm`, `Zn_ppm`, `Mo_ppm`, `As_ppm`, `Sb_ppm`

## Lisans
Uygulama kodu açık kaynaklıdır. Harici kütüphaneler: [Plotly.js](https://plotly.com/javascript/) (MIT), [SheetJS Community Edition](https://sheetjs.com/) (Apache-2.0).
