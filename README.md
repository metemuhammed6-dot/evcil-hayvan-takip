# 🐾 PatiTakip – Evcil Hayvan Takip Sistemi

BLM2537 Ağ Tabanlı Programlamaya Giriş dersi dönem projesi.

Evcil hayvan sahiplerinin hayvanlarını kaydedip aşı, veteriner kontrolü ve ilaç tarihlerini takip edebileceği bir web sitesi. Veriler tarayıcının `localStorage` alanında tutulacak. Sunucu, veritabanı veya kurulum gerekmez.

## Proje Durumu

| Hafta | İş | Durum |
|---|---|---|
| 6 | 5 sayfanın HTML iskeleti, ortak menü, CSS (Flexbox/Grid), mobil uyum, mobil menü | ✅ |
| 7 | Hayvanlar sayfası: JavaScript form doğrulama, localStorage ile ekleme/listeleme/güncelleme/silme | ⏳ |
| 8 | Sağlık kayıtları: tablo, CRUD, hayvana göre filtre, durum etiketleri | ⏳ |
| 9 | Ana sayfa özet ve hatırlatmalar, iletişim formu doğrulama, son testler | ⏳ |

Şu an kartlardaki ve tablodaki veriler sabit örnek içeriktir. Sonraki haftalarda JavaScript ile oluşturulacak.

## Sayfalar (Site Haritası)

| Dosya | Sayfa |
|---|---|
| `index.html` | Ana sayfa: özet ve hatırlatmalar |
| `hayvanlar.html` | Hayvan ekleme formu ve hayvan kartları |
| `saglik.html` | Sağlık kaydı formu ve kayıt tablosu |
| `hakkinda.html` | Proje ve teknoloji bilgisi |
| `iletisim.html` | İletişim formu |

## Kullanılan Teknolojiler

HTML5 (semantik etiketler), CSS3 (Flexbox, Grid, medya sorguları), JavaScript (DOM, olaylar, localStorage).

## Klasör Yapısı

```
├── index.html, hayvanlar.html, saglik.html, hakkinda.html, iletisim.html
├── css/style.css
└── js/main.js        # mobil menü, aktif menü bağlantısı, footer yılı
```

## Nasıl Çalıştırılır

1. Depoyu indirin: `git clone <depo-adresi>` veya **Code → Download ZIP**.
2. Klasörü **VS Code** ile açın.
3. **Live Server** eklentisini kurun. `index.html` dosyasına sağ tıklayıp **Open with Live Server** seçin.
4. Live Server olmadan `index.html` dosyasını doğrudan tarayıcıda açmak da yeterlidir.
