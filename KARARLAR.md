# Kararlar

## 1. Telefonda üç sütun yerine üç sekme

- **Karar:** 720 pikselden dar ekranda To Do, In Progress ve Done sekme oldu. Aynı anda tek sütun görünüyor, sekmeler kaydırırken üstte kalıyor.
- **Neden:** Her şey daha net görünüyor ve hangi sütunda olduğum belli oluyor. Sekmelerdeki sayılar sayesinde diğer sütunların durumu da görülüyor.
- **Alternatif:** Sütunları alt alta dizmek. İlk hâli böyleydi ama In Progress'e ulaşmak için 103 kartı kaydırmak gerekiyordu.
- **Bedeli:** Telefonda iki sütun yan yana karşılaştırılamıyor. Taşınan kart ekrandan kaybolduğu için nereye gittiğini kısa bir mesajla söylüyorum.

## 2. Taşıma kuralları bileşenlerden ayrı

- **Karar:** Kurallar `utils/taskRules.js` içindeki `getMoveError` fonksiyonunda. Taşıma yasaksa nedenini, serbestse `null` dönüyor.
- **Neden:** Aynı kuralı iki yer kullanıyor: düğme kullanıcıya nedenini gösteriyor, `moveTask` ise kurala uymayan taşımayı engelliyor. Ekran olmadan test edilebiliyor.
- **Alternatif:** Kontrolü doğrudan `MoveButton` içine yazmak. Sürükle-bırak gibi ikinci bir taşıma yolu eklense kuralı orada tekrar yazmak gerekirdi.
- **Bedeli:** Bir taşımanın nasıl çalıştığını anlamak için birden fazla dosyaya bakmak gerekiyor.

## 3. Durum yönetimi için kütüphane yok

- **Karar:** Görevler ve filtreler `App.jsx` içinde `useState` ile tutuluyor. Filtrelenmiş liste ayrıca saklanmıyor, bu ikisinden hesaplanıyor.
- **Neden:** Tek sayfa var ve bileşenler en fazla birkaç kat derinde. Listeyi hesaplamak, görevlerle ekranın birbirinden farklı kalmasını önlüyor.
- **Alternatif:** Redux, Zustand veya React Context.
- **Bedeli:** `onMove` ve `onToggleSubtask` fonksiyonları App, Board ve TaskCard üzerinden elden ele geçiyor. Uygulama büyürse bu zahmetli olur.

## 4. Done durumundaki görevin alt görevleri kilitli

- **Karar:** Görev Done olduktan sonra alt görevlerin işareti değiştirilemiyor.
- **Neden:** Belgede bu durum yazmıyor. İşaret kaldırılabilseydi Done sütununda tamamlanmamış alt görevi olan bir görev oluşurdu.
- **Alternatif:** Görevi In Progress'e geri almak. Kurallar geri taşımayı yasakladığı için seçmedim.
- **Bedeli:** Yanlışlıkla işaretlenen bir alt görev, görev Done olduktan sonra düzeltilemiyor.

## 5. Arayüz kütüphanesi yerine HTML'in hazır öğeleri ve düz CSS

- **Karar:** Form penceresi `<dialog>`, alt görev listesi `<details>` ile yapıldı. Stil için tek bir CSS dosyası var.
- **Neden:** Esc ile kapanma, klavyenin pencere içinde kalması ve listenin klavyeyle açılması tarayıcıdan hazır geliyor. Klavye kullanımı zorunlu olduğu için bu önemliydi.
- **Alternatif:** Material UI gibi bir kütüphane veya Tailwind.
- **Bedeli:** Tarih alanı ve seçim listeleri her tarayıcıda biraz farklı görünüyor. CSS dosyası büyürse bölmek gerekir.

## Belgede olmayan durumlar

- **Eksik veri:** Kişisi olmayan 5 görev "Atanmamış", tarihi olmayan 6 görev "Belirlenmemiş" görünüyor. Atanmamış görevler filtreden seçilebiliyor. Alt görevi olmayan kartta "0 / 0" yazmıyor.
- **Uzun başlıklar:** Kısaltmadım, alt satıra geçiyor. Boşluk içermeyen uzun bağlantı da kartı taşırmıyor.
- **Gecikme:** Son tarihi bugün olan görev gecikmiş sayılmıyor.
- **Zorunlu alanlar:** Başlık, kişi ve öncelik zorunlu. Son tarih isteğe bağlı, çünkü verilen dosyada da tarihsiz görevler var. Geçmiş bir tarih girilemiyor.
- **Yeni görevin yeri:** Listenin başına ekleniyor, sonda olsa 103 kartın altında kalırdı. O anki filtreye uymuyorsa filtreler temizleniyor.

## Bilerek yapmadıklarım

- **Sürükle-bırak:** Telefonda ve klavyede düğme yine gerekecekti. Önce herkesin kullanabildiği yolu bitirdim.
- **Değişiklikleri saklama:** Belgede zorunlu olmadığı yazıyor.

## Düşünme sorusu

**1. Mehmet ekranda ne görmeli? Neden?**

Kart Done'dan eski yerine, In Progress'e dönmeli. Kaydedilmediği hâlde Done'da kalırsa Mehmet işin bittiğini sanır, ekip ise görevi hâlâ In Progress'te görür. Kart sessizce dönerse de Mehmet ne olduğunu anlamaz. Bu yüzden yanında şöyle bir mesaj olmalı: "Görev kaydedilemedi ve In Progress sütununa geri alındı." Mesajda "Tekrar dene" düğmesi bulunmalı ve Mehmet kapatana kadar ekranda kalmalı.

**2. Bunu kodunda nasıl yönetirdin?**

`handleMove` içinde görevin eski durumunu saklar, kartı hemen taşır ve isteği gönderirdim. Hata gelirse:

- Bütün listeyi değil, yalnızca o görevin durumunu eski değerine döndürürdüm. Mehmet o 2 saniyede başka bir şey değiştirmiş olabilir, onu kaybetmemeli.
- Geri dönüş için `moveTask` kullanmazdım, çünkü geri taşımayı reddeder. Bu yeni bir taşıma değil, sunucunun kabul etmediği bir değişikliğin iptali. Ayrı bir fonksiyon yazardım.
- Cevap gelene kadar o kartın taşıma düğmesini ve alt görevlerini kapatırdım, böylece aynı görev için iki istek çakışmazdı.
