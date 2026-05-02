# Atelier Layer — Sanatsal Tasarım Zihni (v0.3.1)

## 0. Önsöz

`themes.md` v0.3 ile ekosistem, referans alınabilecek bir tasarım atlasına kavuştu. 142'den fazla markanın kurumsal DNA'sını barındıran bu merkezi kütüphane, ölçeklenebilir ve tutarlı sistemler kurmak için sağlam bir temel (Foundation) sundu. Ancak bir kütüphane, ne kadar zengin olursa olsun, statiktir. Bilgiyi depolar ama ondan öğrenmez, yeni bağlantılar kurmaz. v0.3.1'in getirdiği "Atelier Layer" vizyonu, bu statik kütüphaneye bir hafıza ve zihin ekleme adımıdır. Amacımız, sadece üreten değil, ürettikçe zenginleşen, kararlarından öğrenen ve zamanla daha isabetli öneriler sunabilen bir yapıya dönüşmektir.

Bu yeni katman, bir potada iki zıt kutbu eritmeyi hedefler: Awwwards ödüllü işlerin sanatsal cüretini ve Stripe gibi teknoloji devlerinin kurumsal disiplinini. "Sanatsal Tasarım Zihni", bu iki dünyanın en iyi yönlerini bir araya getiren bir melezdir. Bir yandan pazarın kanıtlanmış, milyarlarca dolarlık şirketlerin kullandığı yapısal grameri anlarken, diğer yandan dijital sanatın sınırlarını zorlayan estetik ve etkileşim kalıplarından ilham alır. Atelier, `themes.md`'in bir referans atlasından, yaşayan, öğrenen bir tasarım partnerine dönüşümünün ilk ve en önemli adımıdır.

---

## 1. Mimari: 3 Havuz + 1 Beyin

Atelier Layer, mevcut 5 katmanlı mimariyi yıkmak yerine onu derinleştiren bir eklenti olarak tasarlanmıştır. Temelde 3 ilham havuzundan beslenir ve bu ilhamı işleyip öğrenen bir "Beyin" mekanizmasıyla birleştirir. Bu bileşenler, mevcut mimarinin mantıksal katmanlarına entegre olur.

```
ANA MİMARİ (v0.3)                    | ATELIER LAYER (v0.3.1 EKLENTİSİ)
--------------------------------------|--------------------------------------------------------------
                                      |
[ KATMAN 1: FOUNDATION ]--------------+-> Havuz 1: Kurumsal Disiplin  ✓ Var
| - Design Tokens                     |   themes/external/ (142 marka)
| - Tipografi & Renk Sistemleri       |-> Havuz 2: Sanatsal Cesaret   ❌ YOK (v0.3.1 hedefi)
| - CLI + Marketplace MVP             |   themes/awwwards/ (Awwwards/Codrops/Lapa)
|                                     |-> Havuz 3: Motion & Video     ⚒ Skill'ler var / pipeline yok
[ KATMAN 2: PROCESS ]                 |   motion/captures/
| - /brief akışı                      |
|                                     |
[ KATMAN 3: CRAFT ]                   |   (HIS framework & 3-dial: değişmez)
| - HIS Motion Framework              |
| - 3-dial Config                     |
|                                     |
[ KATMAN 4: PLATFORM ]----------------+-> Capture Pipeline
| - landing-factory çıktıları         |   Her üretim → motion/captures/ + .themes/web.md
| - Hyperframes (v0.4)                |
|                                     |
[ KATMAN 5: QUALITY ]-----------------+-> Geri Besleme Döngüsü
| - output-discipline                 |   Beyin: Remix Matrix          ❌ YOK (v0.3.1 hedefi)
| - KİREM hata tespiti                |   ~/.claude/canavar/remix-matrix.json
```

Bu yapı, ilham kaynaklarını (Havuzlar) Foundation katmanına, üretim sonrası veri yakalamayı Platform katmanına ve bu veriden öğrenmeyi Quality katmanına yerleştirerek mevcut akışa doğal bir şekilde entegre olur.

---

## 2. Havuz 1 — Kurumsal Disiplin (mevcut)

`themes/external/` submodule'ü, Stripe, Vercel, Apple, BMW, Notion, Linear, Revolut, Wise gibi 142'den fazla sektör lideri markayı bünyesinde barındırır. Bu zengin koleksiyon, yapısal gramer, ölçeklenebilir tasarım kalıpları ve sağlam bir tasarım sistemi referansı sunarak projelerimize kurumsal disiplin katar. Her bir markanın `DESIGN.md` analizi, tasarım felsefelerinin derinlemesine anlaşılmasına olanak tanır.

Bu havuzun temel rolü, tasarımlarımızda tutarlılık ve profesyonellik sağlamaktır. Mevcut markaların stil rehberleri, tipografi sistemleri ve renk paletleri, yeni projeler için sağlam bir başlangıç noktası oluşturur. Ancak şu an için, hangi markanın hangi sektörde veya coğrafyada daha fazla rezonans yarattığına dair kullanım paterni verileri eksiktir. Bu eksiklik, markaların stratejik olarak kullanımını kısıtlamaktadır.

Yeni bir proje başlatıldığında akış şöyledir: ilgili markaları bu havuzdan seç, temel tasarım token'larını (fontlar, renkler, boşluklar, bileşen stilleri) çıkar, projenin ihtiyaçlarına göre remixle. Birebir kopyalama değil — ilham ve token karşılaştırması. Bu yaklaşım, özgün bir kimlik oluştururken kurumsal disiplinden faydalanmayı sağlar.

v0.4 planında, bu markaların herkese açık bir "Marka Bankası" galerisi olarak marketplace'te sunulması hedeflenmektedir. Her bir markanın güçlü yönleri ve uygulama senaryoları öne çıkarılacak; hem dahili ekipler hem de harici kullanıcılar bu referans koleksiyonuna kolayca erişebilecektir.

---

## 3. Havuz 2 — Sanatsal Cesaret (yeni, v0.3.1 odağı)

Kurumsal disiplin tek başına güvenli ve öngörülebilir tasarımlar üretirken, sanatsal cesaret projelerimize ruh katar ve ödüller kazandıran o "farkı" yaratır. Bu havuz, tasarım dünyasının en ilham verici ve yenilikçi kaynaklarından beslenir. Awwwards SOTD/SOTM/SOTY, Lapa.ninja Featured, Httpster daily, Codrops makaleleri ve demoları, Dribbble SOTD, Codepen Picks gibi kürasyon kalitesi yüksek platformlardan oluşur.

**Pipeline:**

1. **Kürasyon:** Her ay ortalama 30 site manuel olarak veya otomatik araçlarla belirlenir ve bir "tohum liste" oluşturulur.
2. **Analiz:** Her site için `visual-forensics` skill'i çalıştırılır; renk paletleri, tipografi hiyerarşisi, grid yapısı, temel etkileşimler ve genel estetik üzerine bir `DESIGN.md` dosyası üretilir.
3. **Depolama:** Analiz sonuçları `themes/awwwards/<slug>/` formatında saklanır.
4. **İndeksleme:** Kök `README.md`, arşivlenmiş tüm siteleri kategoriye göre indeksler: deneysel tipografi, sürükleyici arka planlar, mikro-etkileşimler, editoryal düzenler, 3D/WebGL.

**Somut Kullanım Örneği:** Bir B2B SaaS projesi için brief geldiğinde, yapısal iskelet olarak `themes/external/stripe` referans alınır, metinlerin ekrana geliş ritmi ve akıcılığı için `themes/awwwards/<awwwards-sotm-slug>` arşivinden, arka plan dokusu için ise `Codrops 2024 - Generative Noise Mesh` demosundan ilham alınarak bir "remix" oluşturulur. "Güvenilir kurumsal" üzerine "yaratıcı özgünlük" katmanı eklenerek sektöre yeni bir soluk getirilir.

**Takip Edilecek Kategoriler:**
- Deneysel tipografi (variable font, kinetic text)
- Sürükleyici arka planlar (WebGL, shader, generative)
- Mikro-etkileşimler (cursor, hover, scroll reveal)
- Editoryal düzenler (asimetrik grid, masonry, magazine)
- 3D / WebGL (Three.js, Spline entegrasyonları)

---

## 4. Havuz 3 — Motion & Video Library

Statik tasarımların ötesinde projelere canlılık katan hareket ve video öğeleri için özel bir havuzdur. Sıfırdan üretim yapmak yerine, daha önce denenmiş ve başarılı olmuş efektleri, animasyonları ve video işleme tekniklerini yeniden kullanmayı hedefler.

**Mevcut Skill Envanteri:**

| Skill | Açıklama |
|---|---|
| `seedance-2` | Seedance 2.0 ile video tabanlı generative sanat üretimi |
| `gpu-canvas-effects` | GPU hızlandırmalı kanvas efektleri (noise, distortion, mesh) |
| `atmospheric-backgrounds` | Strata horizon, color block, dessn tarzı atmosferik arka planlar |
| `motion-ambient` | Ortama duyarlı, döngüsel ve incelikli idle animasyonlar |
| `motion-physics` | Yay, atalet ve manyetik çekim tabanlı arayüz animasyonları |
| `motion-choreography` | 5 fazlı DSL ile kompleks animasyon orkestrasyon dizileri |

**Mevcut Boşluk:** Bu değerli varlıkları üretiyoruz ancak sistematik olarak yakalamıyoruz. Her üretim sonrası ne yaptığımız kayıt altına alınmıyor; bu da değerli efektlerin tekrar bulunmasını ve yeniden kullanımını zorlaştırıyor.

**v0.3.1 Hedefi:** `cli/src/commands/motion-save.js` iskeleti. Her üretim sonrası `motion/captures/` dizinine otomatik kayıt:

```json
{
  "project": "project-xyz",
  "scene": "hero-section-intro",
  "skill_used": "gpu-canvas-effects",
  "params": {
    "effect": "soft-particle-drift",
    "color_palette": "warm-earth",
    "intensity": 0.6
  },
  "date": "2026-05-02",
  "quality_rating": 8.5,
  "file": "soft-particle-drift-2026-05-02.html"
}
```

`motion/captures/INDEX.md` yapısı: kategorilere (atmosferik arka planlar, mikro-etkileşimler, hero efektleri, hover reaktif) ve anahtar kelimelere göre filtrelenebilir bir indeks. Tasarımcıların ihtiyaç duydukları hareket varlıklarını 30 saniyede bulmalarını sağlar.

---

## 5. Beyin — Remix Matrix

KİREM canavarı şu an `error-ledger.jsonl` ile hata paternlerini öğreniyor — aynı hatayı iki kez yapmamak için. Bu kritik bir fonksiyon, ancak eksik olan yarısı: **başarı paternlerini öğrenmek**. Neyin işe yaramadığını bilmek kadar, neyin ve neden işe yaradığını bilmek de değerlidir.

Remix Matrix, bu eksikliği gidermek üzere tasarlanmış KİREM'in kardeş dosyasıdır: `~/.claude/canavar/remix-matrix.json`.

**Tam Şema:**

```json
{
  "schema_version": "1.0",
  "last_updated": "2026-05-02",
  "patterns": [
    {
      "id": "b2b-fintech-warm-tr",
      "created": "2026-05-02",
      "domain": ["fintech", "b2b"],
      "locale": "tr",
      "brief_keywords": ["güven", "dönüşüm", "sıcak", "kurumsal ama insan"],
      "sources": {
        "structure": "themes/external/stripe",
        "soul": "themes/awwwards/lusion-2023",
        "motion": "motion/captures/soft-particle-drift-2024.html"
      },
      "tokens": {
        "accent": "#C16E5A",
        "type_display": "Söhne",
        "type_body": "Inter",
        "motion_feel": "calm-premium"
      },
      "outcome": "shipped",
      "feedback_score": 8.5,
      "projects_used": ["project-x", "project-y"],
      "notes": "Sıcak toprak tonu ile Stripe grid yapısı fintech TR segmentinde iyi tutuyor"
    }
  ]
}
```

**Öğrenme Eğrisi:**

- **5 proje sonra:** İlk anlamlı patern ortaya çıkar. Örneğin: "Türkiye B2B Fintech'ler için Stripe yapısı + sanatsal dokunuş + toprak tonu iyi tutuyor."
- **20 proje sonra:** AI yeni brief geldiğinde proaktif olarak başarılı remix'leri önerir. Manuel araştırma süresi %60-70 düşer.

**Cross-Pollination:** Remix Matrix sektörler arası ödünç almayı mümkün kılar. Fintech için işe yarayan bir yapısal oran + tipografi dengesi, edtech projesinde de test edilebilir. Benzer brief anahtar kelimeleri farklı sektörlerde ortak paternlere işaret edebilir. KİREM altyapısı zaten mevcut — Remix Matrix bunu success-side'a genişletir.

---

## 6. Living Mind — 1.5 Yıl Sonra Hedef Sahne

**BUGÜN (Acı Veren Gerçeklik):** Bir B2B fintech SaaS şirketi Türkiye pazarı için "güven veren ama modern, sıcak ama kurumsal" bir web sitesi teması istediğinde süreç, saatler süren manuel araştırma ve sonu gelmeyen revizyon döngüleriyle doluydu. "Acaba bu renk tonu yeterince sıcak mı?", "Rakip firmalar ne yapıyor?" gibi sorularla boğuşurken, her tasarım kararı haftalarımızı alıyor ve her projeye sıfırdan başlanıyordu.

**1.5 YIL SONRA (Atelier ile Hedef Sahne):**

**Adım 1 — Brief:** Fintech sektöründen bir B2B SaaS müşterisi `gemini /design-brief` ile şunu girer: _"B2B fintech SaaS, TR pazarı, güven inşa eden, sıcak ama kurumsal."_ Sistem anahtar kelimeleri çıkarır.

**Adım 2 — Akıllı Tarama:** AI, 3 havuzu ve Remix Matrix'i paralel tarar. `domain: fintech`, `locale: tr`, `brief_keywords: güven + sıcak` ile eşleşen geçmiş başarı paternlerini bulur. Yüksek `feedback_score`'a sahip olanları önceliklendirir.

**Adım 3 — 3 Moodboard:** AI üç farklı remix önerisi sunar:
- **Mood A (Stratejik):** Stripe yapısı + #C16E5A sıcak vurgu + zarif parçacık drift animasyonu. Algılanan profesyonelliği sıcaklıkla dengeler.
- **Mood B (Dengeli):** Vercel grid + Awwwards SOTM editoryal tipografi ritmi + atmosferik gradyan arka plan. Yeniliği güvenilirliğe bağlar.
- **Mood C (Cesur):** Linear disiplin + Codrops deneysel WebGL efekti + koreografik ekran geçişleri. Sektörde fark yaratmak isteyenler için.

**Adım 4 — Seçim ve İnce Ayar:** Müşteri Mood A'yı seçer. Anlık ince ayar oturumunda renk tonu ve animasyon hızı üzerine küçük değişiklikler yapılır.

**Adım 5 — Otomatik Yakalama:** Onay verildiğinde sistem şunu yapar: proje token'ları `.themes/web.md` olarak kaydedilir, başarılı remix paterni `remix-matrix.json`'a eklenir, feedback_score müşteri geri bildiriminden beslenir.

**Adım 6 — 6 Ay Sonra:** Aynı şirketin mobil uygulaması başladığında AI, `web.md`'yi otomatik referans alır. Renk paleti, tipografi ve etkileşim paternleri mobil kısıtlamalarına uyarlanmış tutarlı önerilerle hazır gelir.

**Adım 7 — 1 Yıl Sonra:** Benzer bir fintech brief'i geldiğinde AI proaktif olarak der: _"Geçen yılki [proje-adı] için kullandığınız kalıp bu brief'le yüksek uyum gösteriyor. Güncellenmiş bir versiyonunu önerebilirim."_

---

## 7. 90 Günlük Yol Haritası

Vizyonu hayata geçirmek için önümüzdeki 3 ayda atılacak somut adımlar. Her ay bir öncekinin üzerine inşa eder.

| Ay | Hedef | Çıktı | Başarı Kriteri |
|---|---|---|---|
| **Ay 1** | Havuz 2 tohumu | `themes/awwwards/` dizini + 30 SOTM/SOTY küratörlük + `visual-forensics` batch çalışması | 30 `DESIGN.md` dosyası oluşturulmuş, kategorilere göre indekslenmiş |
| **Ay 2** | Motion capture pipeline | `cli/src/commands/motion-save.js` iskeleti + `motion/captures/INDEX.md` | Her yeni motion üretiminde otomatik `meta.json` kaydı çalışıyor |
| **Ay 3** | Remix matrix tohumu | `~/.claude/canavar/remix-matrix.json` şema + `retro` komutu + 5 proje retrospektifi | İlk 5 patern kayıt altında, retrospektif akışı test edildi |

Bu hedefler birbiriyle sıkı şekilde bağlıdır. Ay 2'deki motion capture, Ay 1'de oluşturulan görsel bağlamdan beslenecektir. Ay 3'teki retrospektifler ise analiz edilecek gerçek proje çıktılarına ihtiyaç duyar. Ay 1 ve Ay 2'nin sağlam tamamlanması, Ay 3'ün başarısı için kritik öneme sahiptir.

---

## 8. Disiplin Şartı (Dürüst Gerçek)

Bu belgede çizilen vizyon güçlü ve heyecan vericidir. Ancak "tüm internetin tasarım dahisi olmak" hedefi, sihirli bir şekilde gerçekleşmeyecektir. Bu hedefe ulaşmak, hem T2-T3 seviyesinde AI otomasyonu hem de bu otomasyonu besleyecek sürekli bir insan disiplini gerektirir. AI hızlandırması 5-7 kat sunabilir; ancak projeye, retrospektiflere ve öğrenmeye gösterilen disiplinin yerini tutamaz.

Awwwards SOTD seviyesindeki işlerin arkasındaki ekipler, tek bir proje için 6-12 ay boyunca iterasyon yapmaktadır. Bu sihir değil, metodik bir çalışmanın sonucudur. T2-T3 disipliniyle çalışılırsa, bu sistemin proaktif öneriler sunan "yaşayan bir zihin" haline gelmesi 12-18 ay sürecektir. Disiplin olmadan sonuç "iyi ama Awwwards seviyesinde değil" pozisyonlamasıdır. Bu kötü bir sonuç değildir — ama vizyonun gerisinde kalır.

**Üç Pazarlık Edilmez Alışkanlık:**

1. **Her brief için `/design-brief`:** Her projenin başlangıcında 5 dakika ayırarak brief'i sisteme doğru girmek. AI'ın doğru referansları bulması bu adıma bağlı.
2. **Her onayda `capture`:** Tasarım onaylandığında sistemin çıktıları yakalamasına ve token'laştırmasına izin vermek. Remix Matrix'i besleyen en önemli veri kaynağı budur.
3. **Her proje sonunda `retro`:** 15 dakika ayırarak çıktıları ve müşteri geri bildirimlerini analiz etmek ve `remix-matrix.json`'a kaydetmek.

**"Disiplinsiz kullanım = ölü Beyin."** Retrospektifler atlanırsa, Matrix büyümez, AI öğrenmez, Atelier Layer potansiyelinin çok altında kalır. Bu bir uyarı değil, kendimizle yaptığımız bir sözleşmedir.

---

## 9. Master Kitap'la İlişki

Atelier Layer, mevcut 5 katmanlı mimariyi geçersiz kılmaz — her katmanı derinleştirir ve güçlendirir. Çakışma sıfır.

**Katman 1 (Foundation) genişlemesi:** 3 yeni ilham havuzu, Foundation'ın "ham madde" deposunu zenginleştirir. `themes/awwwards/`, `themes/external/`'ın kardeş dizini olarak konumlanır. Mevcut tema formatları ve spec dosyaları değişmez.

**Katman 2 (Process) genişlemesi:** `/design-brief` komutu (v0.4) brief alma sürecine "Hangi marka referansı? Hangi sanatsal referans?" adımlarını ekleyecektir. Mevcut `/brief` akışı değişmez, sadece zenginleşir.

**Katman 3 (Craft) genişlemesi:** HIS framework ve 3-dial konfigürasyonu değişmeden kalır. Motion havuzu, Craft'ı besler: `motion-choreography` çalıştırıldığında `motion/captures/` içindeki yerleşik paternleri referans alabilir. Değiştirme değil, besleme.

**Katman 4 (Platform) genişlemesi:** Capture pipeline doğal bir Platform çıktısıdır. Her teslim edilen landing sayfası, her üretilen motion asset, potansiyel bir capture nesnesidir. `motion-save.js` Platform'u genişletir.

**Katman 5 (Quality) genişlemesi:** Remix Matrix geri bildirim döngüsü bir Quality mekanizmasıdır. `ui-design-critic` skill, yeni tasarımları Remix Matrix'teki başarılı paternlerle karşılaştırarak "hizalanma kontrolü" yapabilir. KİREM altyapısı zaten mevcut — bu onu success-side'a genişletir.

**Çakışma Kontrol Tablosu:**

| Bileşen | Atelier etkisi | Çakışma |
|---|---|---|
| `docs/AI-DESIGN-PROFILE-v2.md` | Referans alınır, değiştirilmez | YOK |
| `themes/external/` | Havuz 1 olarak adlandırılır, içeriği değişmez | YOK |
| `HIS framework` | Havuz 3 motion pattern'leriyle beslenir | YOK |
| `3-dial config` | Remix Matrix pattern'lerinde kullanılır | YOK |
| `output-discipline` | Atelier çıktıları aynı disipline tabi | YOK |
| `~/.claude/canavar/error-ledger.jsonl` | `remix-matrix.json` kardeş dosya olarak eklenir | YOK |

---

## 10. Referanslar

### Dahili Dosyalar
- `book/00-MASTER.md` — 5-katmanlı mimari, mevcut durum ve v0.4 yol haritası
- `docs/AI-DESIGN-PROFILE-v2.md` — kanonik lightweight tema spec (yeniden tanımlanmaz)
- `docs/THEME-FORMAT.md` — heavy paket formatı
- `docs/TAXONOMY.md` — kategori taksonomisi
- `~/.claude/skills/seedance-2/SKILL.md` — video hareket üretimi
- `~/.claude/skills/gpu-canvas-effects/SKILL.md` — GPU canvas efektleri
- `~/.claude/skills/atmospheric-backgrounds/SKILL.md` — atmosferik arka planlar
- `~/.claude/skills/motion-ambient/SKILL.md` — ambient hareket tasarımı
- `~/.claude/skills/motion-physics/SKILL.md` — fizik tabanlı animasyon
- `~/.claude/skills/motion-choreography/SKILL.md` — hareket koreografisi ve orkestrasyon
- `~/.claude/skills/visual-forensics/SKILL.md` — tasarım analiz ve tersine mühendislik
- `~/.claude/skills/saaspo-design-reference/SKILL.md` — SaaS tasarım referansları
- `~/.claude/skills/landing-factory/SKILL.md` — landing sayfa üretimi
- `~/.claude/skills/ui-design-critic/SKILL.md` — UI kalite değerlendirme
- `~/.claude/canavar/error-ledger.jsonl` — hata paterni kaydı (`remix-matrix.json`'un kardeşi)

### Dış Kaynaklar
- Awwwards.com — SOTD/SOTM/SOTY arşivi (Havuz 2 birincil kaynağı)
- Codrops.com — teknik demo ve artikel koleksiyonu
- Lapa.ninja — küratörlü landing tasarımları
- Httpster.com — günlük küratörlük akışı
- Dribbble.com — görsel keşif ve SOTD
- Codepen.io — component düzeyinde interaktif demo

---

## Versiyon

| Versiyon | Tarih | Değişiklik |
|---|---|---|
| v0.3.1 | 2026-05-02 | Atelier Layer addendum: 3 havuz + 1 beyin mimarisi tanımı, 90 günlük yol haritası, Remix Matrix şeması, KİREM success-side genişlemesi. Kod değişikliği yok. |
