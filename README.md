# Ekip Görev Panosu

Küçük bir yazılım ekibinin görevlerini To Do, In Progress ve Done sütunlarında takip ettiği React uygulaması. Intellium frontend stajı vaka çalışması olarak hazırlandı.

| Bilgisayar | Telefon |
|---|---|
| ![Panonun bilgisayar görünümü](docs/bilgisayar.png) | ![Panonun telefon görünümü](docs/telefon.png) |

## Neler yapılabiliyor?

- Alt görevleri görme ve tamamlandı olarak işaretleme
- Görevi bir sonraki sütuna taşıma; taşınamıyorsa nedenini görme
- Yeni görev ekleme
- Başlıkta arama, kişiye ve önceliğe göre filtreleme
- Geciken görevleri kırmızı kenar ve "Gecikti" yazısıyla fark etme
- Telefonda sekmeli görünüm, bilgisayarda yalnızca klavyeyle kullanım

## Kurulum ve çalıştırma

Node.js 22.12 veya üstü bir 22 sürümü ya da 24 sürümü gerekir.

```
git clone https://github.com/tuvbanur/ekip-gorev-panosu.git
cd ekip-gorev-panosu
npm install
npm run dev
```

Terminalde yazan adresi (genellikle http://localhost:5173) tarayıcıda aç.

## Test

```
npm test
```

Testler taşıma kurallarını, alt görev işaretlemeyi, gecikme hesabını, form doğrulamasını ve arama ile filtreleri kapsar.

## Yükleme hatasını görmek

Adresin sonuna `?hata=1` ekle: http://localhost:5173/?hata=1

Bu parametre adreste durdukça "Tekrar dene" de hata verir. Normal görünüme dönmek için parametreyi sil.

## Klasör yapısı

```
src/
  data/        Verilen gorevler.json dosyası
  services/    Veriyi 1 saniye bekleyerek dönen sahte API
  utils/       Kurallar, hesaplamalar ve testleri (React içermez)
  components/  Ekran bileşenleri
  App.jsx      Verinin tutulduğu ve yüklendiği yer
```

Verdiğim kararlar ve nedenleri [KARARLAR.md](KARARLAR.md) dosyasında.

## Bilinen sınırlar

- Değişiklikler saklanmaz, sayfa yenilenince pano ilk hâline döner.
- Testler fonksiyonları kapsar; bileşenler için otomatik test yok, onları tarayıcıda elle denedim.
