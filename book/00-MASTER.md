# Tasarım Kitabı v0.3 — themes.md Master Dokümanı

## 0. Önsöz

Bu kitap, `themes.md` projesini Nadir'in dağınık ve çok-katmanlı tasarım ekosisteminin merkezî omurgası olarak konumlandırmak için hazırlanmıştır. Amacı, mevcut 13+ dış skill, 5 aktif proje `DESIGN.md` dosyası, Hyperframes motion framework'ü, brand library, Antigravity rolleri, KİREM ve landing-factory gibi bileşenleri yeniden icat etmek yerine, bu yapıları tek bir Foundation Layer üzerinde hizalamak ve aralarındaki ilişkileri netleştirmektir. Bu doküman, ekosisteme yeni katılan bir geliştiricinin veya AI ajanın, "bozmadan büyütme" prensibini benimseyerek sisteme nasıl adapte olacağını ve üretim yapacağını anlatan bir kılavuzdur.

---

## 1. Vizyon

`themes.md` projesi, ekosistemin "Foundation Layer"ıdır. Bu, tüm tasarım, kod ve hareket prensiplerinin temelini oluşturan, versiyonlanmış ve doğrulanabilir bir zemin katman olduğu anlamına gelir.

**Bozmadan büyütme prensibi:** Yeni özellikler veya projeler eklenirken, mevcut, çalışan ve doğrulanmış temel (CLI, temalar, formatlar) bozulmaz; üzerine inşa edilir. Herhangi bir sprint, mevcut bir dosyayı silmeden veya imzasını değiştirmeden yeni varlıklar ekler.

**Neden Markdown?** AI-readable design token'lar için Markdown formatı tercih edilmesinin iki sebebi vardır: hem insan tarafından kolayca okunabilir ve düzenlenebilir olması, hem de AI ajanlarının (LLM'ler) minimum token maliyetiyle ayrıştırıp yeni çıktılar üretebilmesidir. `.json` formatına kıyasla, Markdown body içinde bağlam, felsefe ve kural anlatımına izin verir; bu da AI üretim kalitesini doğrudan etkiler.

**Marketplace bağı:** Bu yapı, `VISION.md`'de detaylandırılan `themes.ndr.ist` marketplace'inin Foundation Layer'ıdır. %70/30 komisyon modeli ve kredi sistemiyle çalışacak olan bu platformda temalar, burada tanımlanan standart formatta alınıp satılacaktır.

---

## 2. 5-Katmanlı Mimari

Ekosistem, birbirinden beslenen ancak sorumlulukları net biçimde ayrılmış 5 katmandan oluşur. Katmanlar birbirini tüketir; en üstteki (QUALITY), alttaki tüm katmanların çıktısını denetler.

```
LAYER 5 — QUALITY        ← qa-engineer + project-guardian + output-discipline
LAYER 4 — PLATFORM       ← landing-factory + frontend-design + Hyperframes (v0.4)
LAYER 3 — CRAFT          ← Antigravity 11-role + HIS framework + 3-dial config
LAYER 2 — PROCESS        ← /brief flow + (v0.4: /grill-me, /redesign-audit, /handoff)
LAYER 1 — FOUNDATION     ← themes.md ekosistemi (sen buradasın)
```

---

### LAYER 1 — FOUNDATION (`themes.md/`)

Bu katman, sistemin temelini oluşturan, versiyonlanmış ve Git ile yönetilen çekirdek varlıklardır.

**Şu an ne var:**

- 4 ana tema, v2 frontmatter'a migrate edilmiş: `modern-saas.md`, `nadir-premium-editorial.md`, `portal-clean-saas.md`, `saveday-bold-knowledge.md`
- Node.js tabanlı CLI (`cli/`): `validate`, `create`, `extract-tokens`, `preview` komutları
- `marketplace/` — Next.js MVP, `themes.ndr.ist` hedefi; `src/lib/themes.ts` içinde 7 tema statik olarak hard-coded (2 free: SaveDay + Optimus, 5 coming-soon: Portal Clean SaaS, Minimal SaaS, Neo Brutalist, Dark Dashboard, Editorial Blog)
- `clones/` — heavy paketler: `save-day/` ve `optimus/`
- `docs/AI-DESIGN-PROFILE-v2.md` — lightweight tema spec (kanonik, yeniden tanımlanmaz)
- `docs/THEME-FORMAT.md` — heavy paket formatı (meta.json + design-tokens.json + USE-THIS-THEME.md + HTML pages + assets)
- `docs/TAXONOMY.md` — sayfa tipleri, endüstriler, stiller, stack'ler
- `docs/ROADMAP.md` — Faz 1 MVP → Faz 2 Büyüme → Faz 3 Platform

**v0.3'te ne eklendi:**

- `themes/external/` dizini altına `VoltAgent/awesome-design-md` projesi Git submodule olarak eklendi. Bu kütüphane, 140'tan fazla popüler markanın `DESIGN.md` profilini içerir. Kapsanan markalar ve kategoriler:
  - **Fintech:** Stripe, Wise, Revolut
  - **DevTools:** Vercel, Cursor, Linear, Framer
  - **Consumer:** Spotify, Netflix, Airbnb
  - **Otomotiv:** BMW
  - **AI:** NVIDIA ve diğerleri
  - **B2B SaaS:** Notion, Salesforce, HubSpot benzerleri

  Bu referans kütüphanesi, yeni tema oluşturulurken "rakip analizi" veya "marka ilhamı" adımında doğrudan kullanılabilir; birebir kopyalama yerine ilham ve token karşılaştırma için tasarlanmıştır.

- v2 frontmatter formatının CLI `validate` komutu aracılığıyla getirdiği somut faydalar. Bu komut temaları statik olarak analiz ederek şu yaygın hataları yakalar:
  - `purple-ban` — Nadir'in global kuralı olan mor/violet tonlarının (`#8B5CF6`, `#A855F7`) accent olarak kullanımını tespit eder
  - `slug-mismatch` — dosya adı ile frontmatter'daki `slug` alanının tutarsızlığını denetler
  - `missing-ai-instruction` — başlığın hemen altında bulunması zorunlu olan `> **AI INSTRUCTION:** ...` bloğunun yokluğunu hata olarak işaretler
  - `broken-ref` — token reference syntax içinde (`{colors.foo}`) var olmayan token referanslarını bulur
  - `section-order` — zorunlu bölümlerin (`CORE PHILOSOPHY`, `COLOR SYSTEM`, `TYPOGRAPHY`) doğru sırada bulunup bulunmadığını kontrol eder

**v0.4 hedefi:**

- Marketplace'in `src/lib/themes.ts` içindeki statik veriyi dinamik hale getirmek: `gray-matter` veya `js-yaml` ile `themes/` dizinindeki v2 frontmatter'lı `.md` dosyalarını doğrudan okuyup listelemesi. v2 frontmatter'ı olan temalar zenginleştirilmiş kart gösterir; v1 formatındakilere eski regex-based parse uygulanır.

---

### LAYER 2 — PROCESS (briefs & flow)

Bu katman, bir ihtiyacın veya fikrin, Foundation Layer'daki varlıkları kullanarak somut bir çıktıya dönüşme sürecini yönetir.

**Şu an ne var:**

- `landing-factory` içinde `/brief` akışı — kullanıcıya 12 soru sorarak bir HTML landing sayfası için gerekli bilgileri toplar. Çıktılar `ads-ai` ve `cognix-clone` üretimlerinde kullanıldı.

**v0.3'te ne eklendi:**

- Doğrudan yeni bir akış eklenmedi. Layer 1'e eklenen brand library, süreçlerin daha zengin referanslarla beslenmesinin önünü açtı; `/brief` akışına "brand referansı" adımı eklenebilir hale geldi.

**v0.4 hedefi:**

- Süreci otomatikleştiren yeni slash komutları:
  - `/grill-me` — proje gereksinimlerini derinlemesine sorgulama; `/brief`'ten daha detaylı, rekabetçi analiz ve kullanıcı profili adımlarını içerir
  - `/redesign-audit` — mevcut bir sitenin URL'si veya ekran görüntüsü üzerinden `DESIGN.md` spec'e göre mesafe analizi
  - `/handoff` — üretim çıktılarının (HTML/CSS/token) paketlenmesi ve `clones/<slug>` formatında teslimi

---

### LAYER 3 — CRAFT (subskills)

Bu katman, tasarımın ve geliştirmenin "nasıl" yapıldığını tanımlayan soyut prensipleri, konfigürasyonları ve uzmanlık alanlarını içerir.

**Şu an ne var:**

- Antigravity 11-role: `~/.antigravity/skills/` altında tanımlı `frontend-architect`, `game-mechanic` dahil 11 farklı uzmanlık rolü.

- HIS (Hooke/Inertia/Snap) motion framework — temaların `motion.feel` alanındaki değerlerle eşleştirilir. Bu framework üç temel bileşenden oluşur:
  - **Hooke:** Bir animasyonun başlangıcındaki ilk çekme veya itme kuvveti. Kullanıcının etkileşime girdiği anda hissettiği anlık tepkidir. Fizik yasalarındaki yay sabitine (Hooke's Law) atıfla isimlendirilmiştir.
  - **Inertia (Eylemsizlik):** Animasyonun başladıktan sonraki akışı ve sönümlenmesi. Hareketin ne kadar süre devam edeceği ve nasıl yavaşlayacağı ile ilgilidir. Yüksek Inertia, hareketi daha "ağır" ve akıcı hissettirir.
  - **Snap (Keskinlik):** Animasyonun ne kadar ani başlayıp bittiği. Yüksek Snap değeri, hareketin daha keskin ve kararlı olmasını sağlar; kısa, geri bildirim odaklı animasyonlar için idealdir.

**`motion.feel` Değerlerinin HIS Bileşenlerine Eşlenmesi:**

| `motion.feel` Değeri | Hooke | Inertia | Snap | Örnek Kullanım |
|---|---|---|---|---|
| `calm` | Düşük | Yüksek | Çok Düşük | Arka plan gradyan geçişleri, sakin atmosfer. |
| `gentle` | Düşük | Orta | Düşük | Modal pencere açılışı, rahatsız etmeyen bildirimler. |
| `calm-premium` | Orta | Yüksek | Düşük | Premium landing hero, yavaş parallax. |
| `energetic` | Yüksek | Düşük | Orta | Buton hover efektleri, aksiyon odaklı geri bildirimler. |
| `energetic-confident` | Yüksek | Çok Düşük | Yüksek | Kritik işlem onayı, tamamlandı mesajı gibi net geri bildirimler. |
| `playful` | Orta | Orta | Orta | Onboarding animasyonları, eğitici içerik vurgular. |

- 3-dial config (`DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY`) ve `AI-DESIGN-PROFILE-v2.md` §5'te tanımlanan preset'leri:

| Preset | DESIGN_VARIANCE | MOTION_INTENSITY | VISUAL_DENSITY | Tipik Kullanım |
|---|---|---|---|---|
| `brand-marketing` | 9 | 7 | 3 | Dönüşüm odaklı, dikkat çekici landing sayfaları. |
| `saas-dashboard` | 3 | 3 | 8 | Veri yoğun, fonksiyonel B2B uygulamaları. |
| `editorial` | 5 | 4 | 5 | Okunabilirlik odaklı, içerik ağırlıklı blog veya haber. |
| `awwwards` | 10 | 9 | 4 | Deneysel ve sanatsal siteler, showroom. |
| `mobile-app` | 4 | 5 | 6 | Dokunmatik etkileşimlere optimize edilmiş uygulamalar. |

**v0.3'te ne eklendi:**

- Mevcut yapıların konsolidasyonu ve bu doküman aracılığıyla belgelenmesi. Craft katmanının hangi bileşenlerden oluştuğu ilk kez net biçimde haritalandı; HIS eşleme tablosu ve Antigravity rol listesi yazılı hale getirildi.

**v0.4 hedefi:**

- Antigravity rollerinin 5 katmanlı mimarideki yerini ve sorumluluklarını gösteren `docs/ANTIGRAVITY-MAPPING.md` dokümanını oluşturmak. Bu doküman, 11 rolün hangi katmanda hangi çıktıyı ürettiğini net biçimde gösterecek; rol çakışmalarını önleyecek.

---

### LAYER 4 — PLATFORM (üretim çıktıları)

Bu katman, diğer katmanlardaki süreçler ve skill'ler sonucunda ortaya çıkan somut üretim artefaktlarıdır.

**Şu an ne var:**

- `landing-factory` tarafından üretilen statik HTML landing sayfaları.
- `frontend-design` skill'i tarafından üretilen `artifact/page/component` seviyesindeki kod parçaları.

**v0.3'te ne eklendi:**

- Platform katmanına doğrudan yeni bir çıktı türü eklenmedi. Hyperframes pilotu (Faz C) ertelendi.

**v0.4 hedefi:**

- Ertelenen Faz C'yi yeniden takvime almak: `bilet-alarmi-app/motion/` altında Hyperframes-bundle pilot çalıştırılacak. Hedef çıktı: `motion/video` formatında `MP4/WebM` dosyalar.
  - Composition HTML (~25KB) üretimi için DeepSeek V3.2 delegate edilecek (KİREM kuralı: büyük dosya üretimi).
  - Render doğrulaması: `ffprobe` ile süre/çözünürlük kontrolü, md5 hash ile deterministik test, anti-slop check.
  - Bu adım tamamlandığında Platform katmanı statik HTML'nin yanı sıra motion/video artefaktı da üretebilecek.

---

### LAYER 5 — QUALITY (review pipeline)

Bu katman, üretilen çıktıların kalite standartlarına, vizyona ve teknik gereksinimlere uygunluğunu denetler.

**Şu an ne var:**

- Antigravity `qa-engineer` ve `project-guardian` rolleri: manuel ve yarı-otomatik kontroller.

**v0.3'te ne eklendi:**

- `output-discipline` iskeleti: AI ajanlarının `placeholder`, `TODO`, `// rest of code unchanged` ve benzeri ifadeler kullanmasını veya eksik kod bırakmasını engelleyecek kuralların temeli. Tanımlanan yasaklı pattern'ler:
  - `// TODO` ve `/* placeholder */` — ertelenmiş veya geçici işler
  - `// rest of code remains the same` — kısmi üretim belirteci
  - İçeriği boş bırakılmış fonksiyon gövdeleri (stub fonksiyonlar)
  - Eksik `switch` case'leri veya dallanma blokları
  - `data`, `temp`, `item`, `foo`, `bar` gibi genel ve anlamsız değişken isimleri
  - İzinli belirsizlik formatı: `[BELİRSİZ: açıklama]` — AI ajanı bir konuda emin değilse, bunu bu formatla açıkça işaretlemelidir.
  - Pipeline bağlamı: 30-paralel ajan pipeline'ında prompt seviyesinde inject edilecek. `~/.gemini/skills/canavar-aware/SKILL.md`'ye referans eklenerek Gemini delegasyonlarında otomatik yüklenir.

**v0.4 hedefi:**

- `anti-slop-detector` skill: kodda ve tasarım çıktılarında istenmeyen pattern'leri otomatik tespit edip raporlar. Hedeflenen yakalama listesi:
  - **Purple/violet accent ban:** `#8B5CF6` ve `#A855F7` mor/violet accent kullanımını yakalar — Nadir global kuralı (bu engelleme v0.4 hedefidir; şu an manuel denetim yapılır).
  - **TCDD-kırmızısı ban:** Projeden projeye değişen, geçiş dönemlerine özgü renk yasaklarını denetler.
  - **`transition: all` yasağı:** Tüm CSS özelliklerini kapsayan bu performans anti-pattern'ini yakalar.
  - **`scale(0)` kullanımı:** Animasyonlarda erişilebilirlik sorunlarına yol açtığı için engellenir; `opacity: 0` + `visibility: hidden` kombinasyonu önerilir.
  - **`z-index` suiistimali:** `z-index: 9999` gibi yüksek ve "sihirli" sayıların kullanımını tespit eder.
  - **`!important` kullanımı:** CSS özgüllük kurallarını bozan bu kaçış yolunu engeller.

- `cli/lint.js` komutu: `validate.js`'in yanına eklenerek `AI-DESIGN-PROFILE-v2.md` §4'teki tüm Nadir-spesifik linting kurallarını çalıştırır: `purple-ban`, `missing-ai-instruction`, `slug-mismatch`, `non-pure-white-bg`, `motion-feel-set`, `dial-coverage`.

---

## 3. 5/5 Aktif Proje DESIGN.md Durumu

Sistemdeki 5 aktif proje ve kullandıkları v2 frontmatter preset'leri:

| Proje | DESIGN.md Mevcut | Preset | Notlar |
|---|---|---|---|
| `ads-ai` | ✓ | `brand-marketing` | Yüksek varyans (9), conversion odaklı; agresif A/B test esnekliğine uygun. |
| `yds-digital` | ✓ | `brand-marketing` | Eğitim sektörü, kurumsal ton; `ads-ai` ile aynı preset ancak renk paleti daha muhafazakâr. |
| `crm-impark` | ✓ | `saas-dashboard` | Düşük varyans (3), yüksek yoğunluk (8); veri odaklı arayüz, tutarlılık ön planda. |
| `kok-aktivasyon-kodu` | ✓ | `mobile-app` | Orta yoğunluk (6), dokunma geri bildirimleri ve akıcı geçişler kritik. |
| `mastershop` | ✓ | `brand-marketing` | E-ticaret estetiği, ürün sergileme odaklı; görsel çekicilik ve mikro-etkileşimler öncelikli. |

---

## 4. Faz Haritası

| Faz | Kapsam | Durum |
|---|---|---|
| **Faz A** | Bootstrap — vizyon, spec'ler, 4 tema v2'ye migrate | **TAMAMLANDI** |
| **Faz B** | Skill imports — `output-discipline` iskeleti + KİREM `canavar-aware` entegrasyon temelleri | **İSKELET** — v0.4'te tam kurulum |
| **Faz C** | Hyperframes pilot — `bilet-alarmi-app/motion/` | **ATLANDI** — sonraki sprint |
| **Faz D** | Brand library submodule — `themes/external/` | **TAMAMLANDI** |
| **Faz E** | Process Layer slash komutları — `/grill-me`, `/redesign-audit`, `/handoff` | **v0.4 HEDEFİ** |

**Faz C hakkında not:** Pilot, kaynak planlaması nedeniyle bu sprint'te atlandı. Çıktı olarak `bilet-alarmi-app/motion/output/` altında MP4/WebM render beklenmekteydi. Bu doküman, Faz C'yi sahte tamamlanmış olarak göstermez.

---

## 5. Mevcut Altyapı Çakışma Matrisi

Bu dokümanın temel ilkesi: mevcut hiçbir dosyayı yeniden tanımlamaz, üzerine yazmaz veya silmez. v0.3 güncellemesi yalnızca `book/` klasörünü ve `themes/external/` submodule'ünü ekler; README ve VISION'a 1-2 satır referans eklemek opsiyoneldir.

| Bileşen | v0.3'te Ne Oldu? | Çakışma? |
|---|---|---|
| `docs/AI-DESIGN-PROFILE-v2.md` | Kanonik spec olarak referans verildi, değiştirilmedi. | YOK |
| `docs/THEME-FORMAT.md` | Heavy paket spec olarak referans verildi, değiştirilmedi. | YOK |
| `themes/*.md` (4 tema) | Layer 1'in temel taşları olarak referans verildi, değiştirilmedi. | YOK |
| `cli/` | Layer 1'in ana aracı olarak referans verildi, değiştirilmedi. | YOK |
| `marketplace/` | Layer 1'deki MVP olarak referans verildi, değiştirilmedi. | YOK |
| `clones/` | Layer 1'deki heavy paketler olarak referans verildi, değiştirilmedi. | YOK |
| `themes/external/` | Yeni eklendi (Git submodule, `VoltAgent/awesome-design-md`). | YOK |

---

## 6. Kullanım Kılavuzu

### Akış 1 — Yeni Proje `DESIGN.md` Eklerken

1. **Bağlam topla:** Projenin doğasını belirle (landing mi, dashboard mi, mobil mi?).
2. **Preset seç:** Bölüm 2 Katman 3'teki 3-dial tablosuna göre uygun preset'i belirle. Çoğu landing/marketing projesi → `brand-marketing`; admin panel ve data-yoğun arayüzler → `saas-dashboard`.
3. **Dial ince ayarı yap:** Gerekirse `DESIGN_VARIANCE`, `MOTION_INTENSITY`, `VISUAL_DENSITY` değerlerini preset'ten `overrides` ile sapıtarak ayarla. Bu değerler `AI-DESIGN-PROFILE-v2.md` §5'te tanımlıdır.
4. **Dosyayı oluştur:** Projenin kendi dizinine `DESIGN.md` olarak yerleştir.
5. **Doğrula:** `npx themes-md validate --file my-project/DESIGN.md` komutuyla v2 formatına uygunluğu kontrol et. Frontmatter yoksa CLI v1 modda okur, hata vermez.

### Akış 2 — Yeni Tema Eklerken

1. **İskelet oluştur:** `npx themes-md create --name "yeni-tema-adi"` komutu `cli/templates`'den v2 frontmatter'lı bir başlangıç dosyası üretir.
2. **Frontmatter doldur:** `name`, `slug`, `version: "2.0"`, `extends`, `colors`, `typography`, `motion.feel` alanlarını doldur.
3. **Markdown body yaz:** `CORE PHILOSOPHY` (zorunlu), `COLOR SYSTEM` (zorunlu), `TYPOGRAPHY` (zorunlu) bölümlerini yaz. `> **AI INSTRUCTION:** ...` bloğunu başlığın hemen altına ekle — bu satır themes.md'nin imzasıdır.
4. **Doğrula:** `npx themes-md validate --file themes/yeni-tema-adi.md` çalıştır. `slug-mismatch`, `missing-ai-instruction` gibi hatalar varsa düzelt.
5. **(Opsiyonel) Heavy paket:** Temayı tam bir uygulama paketi olarak da sunmak istiyorsan, `clones/yeni-tema-adi/` dizinini `docs/THEME-FORMAT.md` spec'ine göre oluştur. Lightweight tema frontmatter'ına `heavy_package: clones/yeni-tema-adi` satırını ekle.

### Akış 3 — Brand Referansı Bulurken

1. **Submodule içinde ara:** `themes/external/` dizinini incele. Hedef marka için dosyayı bul ve oku. Komut satırından araştırma yaparken `ls themes/external/` ile mevcut markaları listele.
2. **Token'ları karşılaştır:** Brand'in renk sistemi ve tipografi yaklaşımını kendi temanın ilgili bölümüyle kıyasla. Birebir kopyalama yerine ilham kaynağı olarak kullan.
3. **Kullanım notunu düş:** Oluşturduğun `clones/<slug>/USE-THIS-THEME.md` içine hangi harici brand'den esinlenildiğini not olarak ekle. Bu hem telif hakkı açısından temizlik sağlar hem de gelecekteki düzenlemeler için bağlam oluşturur.
4. **Marketplace bağlantısı:** Tema marketplace'te yayınlanacaksa, `themes.ndr.ist` üzerindeki "Brand Bank" galerisi (v0.4 hedefi) bu referansları ziyaretçilere gösterecek.

---

## 7. v0.4 Yol Haritası

Bir sonraki versiyon olan v0.4 için planlanan ana hedefler ve her birinin gerekçesi:

- **Faz B tamamlama:** `output-discipline` kurallarını KİREM `canavar-aware` mekanizmasına enjekte etmek.
  _Gerekçe:_ AI ajanlarının üretimde tutarlı ve tamamlanmış çıktılar vermesini garantiler; manuel düzeltme ihtiyacını azaltır, 30-paralel pipeline'ın çıktı kalitesini homojenleştirir.

- **Faz C yeniden başlatma:** Ertelenen Hyperframes pilot projesini (`bilet-alarmi-app/motion/`) sprint takvimine geri almak.
  _Gerekçe:_ Statik tasarımların ötesine geçerek markanın hareket kimliğini tanımlayan dinamik video varlıkları üretme kapasitesi kazandırır; Platform katmanını çıktı türü bakımından genişletir.

- **Faz E başlatma:** `/grill-me`, `/redesign-audit`, `/handoff` slash komutlarının ilk versiyonlarını `landing-factory` içinde hayata geçirmek.
  _Gerekçe:_ Proje başlangıcındaki bilgi toplama ve analiz süreçlerini standartlaştırır; daha kaliteli ve hedefe yönelik üretim sağlar.

- **Marketplace dinamizmi:** `marketplace/src/lib/themes.ts` içindeki statik array'i kaldırıp, `gray-matter` veya `js-yaml` ile `themes/*.md` dosyalarını dinamik olarak okumak.
  _Gerekçe:_ Yeni temaların anında marketplace'e yansımasını sağlar, manuel güncelleme darboğazını ortadan kaldırır ve sistemi ölçeklenebilir kılar.

- **Public Brand Bank:** `themes/external/` submodule'ündeki markaları `themes.ndr.ist` marketplace'inde "Public Brand Bank" adıyla galeri olarak sergilemek.
  _Gerekçe:_ Tasarımcılara ilham kaynağı sunar ve marketplace'in değer teklifini artırarak organik trafik çeker.

- **Antigravity haritalama:** `docs/ANTIGRAVITY-MAPPING.md` oluşturmak — 11-role'ün 5 katmanlı mimarideki yerini ve hangi çıktıları ürettiğini belgelemek.
  _Gerekçe:_ Ekosistemdeki farklı AI uzmanlıklarının hangi katmanda ve ne sorumlulukla çalıştığını netleştirir, rol çatışmalarını önler.

- **Anti-slop detector:** `anti-slop-detector` skill'inin ilk prototipini geliştirmek.
  _Gerekçe:_ Kod ve tasarım kalitesini otomatize edilmiş kontrollerle yükseltir; `purple ban`, `transition: all`, `scale(0)` gibi kötü pratiklerin projelere sızmadan engellenmesini sağlar.

- **CLI linting:** `validate.js`'in yanına `lint.js` eklemek.
  _Gerekçe:_ `AI-DESIGN-PROFILE-v2.md` §4'teki tüm Nadir-spesifik linting kurallarını çalıştırır; projeler arası tutarlılığı otomatikleştirir.

---

## 8. Self-Check ve Bozmadan Büyütme Prensibi

`HANDOFF-V03-CONSOLIDATION.md` §4 ile paralel kontrol listesi:

- [x] `themes.md/book/` klasörü mevcut — `00-MASTER.md` + `fazlar/` + `referanslar/` alt dizinleri oluşturuldu
- [x] `book/00-MASTER.md` v0.3 sürümünde yazıldı — `docs/AI-DESIGN-PROFILE-v2.md`'yi kanonik referans alıyor, çakışma yok
- [x] `themes/external/` dizini `VoltAgent/awesome-design-md` submodule'ünü içeriyor (140+ brand DESIGN.md)
- [ ] `themes.md/README.md` kitaba referans eklemesi bekliyor (1-2 satır — kapsam dışı, ayrı commit)
- [ ] `themes.md/VISION.md` kitaba referans eklemesi bekliyor (kapsam dışı, ayrı commit)
- [ ] `bilet-alarmi-app/motion/` tam kurulu (Faz C — ATLANDI, v0.4'e ertelendi)
- [ ] `~/.claude/skills/quality/output-discipline/SKILL.md` iskeleti tam dolu hale getirilecek (v0.4)
- [x] Mevcut `docs/`, `cli/`, `marketplace/`, `themes/` (4 tema), `clones/` HİÇ DOKUNULMAMIŞ — yalnızca üzerine eklendi

**Bozmadan büyütme prensibi:** v0.3, yukarıdaki [x] işaretli maddeleri tamamlar. [ ] olanlar ya sonraki sprint'e aittir ya da bu dokümanda "ATLANDI" olarak işaretlenmiştir. Hiçbir mevcut dosya silinmedi, yeniden yazılmadı veya imzası değiştirilmedi.

---

## 10. Atelier Layer — Sanatsal Tasarım Zihni

themes.md sadece tema kütüphanesi değil; ürettikçe zenginleşen bir tasarım zihni olarak da konumlanır. Bu vizyon **Atelier Layer** olarak adlandırılır ve 3 havuz + 1 beyin mimarisiyle Layer 1 (Foundation) ve Layer 4 (Platform) altına derinleşir:

- **Havuz 1 — Kurumsal Disiplin** (`themes/external/`, mevcut)
- **Havuz 2 — Sanatsal Cesaret** (`themes/awwwards/`, v0.3.1 hedefi)
- **Havuz 3 — Motion & Video Library** (`motion/captures/`, `video/`, v0.3.1 hedefi)
- **Beyin — Remix Matrix** (`~/.claude/canavar/remix-matrix.json`, v0.3.1 hedefi)

Tam mimari, 90 günlük yol haritası ve disiplin şartı için: [`book/01-ATELIER-LAYER.md`](./01-ATELIER-LAYER.md).

---

## 9. Referanslar

Bu doküman aşağıdaki temel belgeler ve sistem bileşenleriyle birlikte bir bütün oluşturur. Herhangi bir çakışma durumunda referans alınan dosya bu listedeki sıraya göre öncelik taşır.

| Dosya / Bileşen | Açıklama | Öncelik |
|---|---|---|
| `docs/AI-DESIGN-PROFILE-v2.md` | Lightweight tema formatının kanonik spec'i. Yeniden tanımlanmaz. | 1 |
| `docs/THEME-FORMAT.md` | Heavy paket formatı (meta.json, design-tokens.json, USE-THIS-THEME.md). | 2 |
| `docs/TAXONOMY.md` | Sayfa tipleri, endüstriler, stiller, stack'ler — tema kategorilendirme referansı. | 3 |
| `docs/ROADMAP.md` | Faz 1 MVP → Faz 2 Büyüme → Faz 3 Platform genel yol haritası. | 4 |
| `docs/HANDOFF-V03-CONSOLIDATION.md` | Bu dokümanın dayanağı olan handoff notu (3 oturumun özeti). | 5 |
| `VISION.md` | Marketplace stratejisi, komisyon modeli, roadmap. | 6 |
| `README.md` | GitHub public görünümü, mevcut tema listesi, kullanım talimatları. | 7 |
| `~/.claude/CLAUDE.md` | Global KURAL #0 (GLM-FIRST, 30-paralel pipeline), KİREM, Override. | 8 |
| `~/.claude/canavar/error-ledger.jsonl` | Hata ledger'ı — output-discipline ve anti-slop-detector beslenir. | 9 |
| `~/.antigravity/skills/` | 11-role uzmanlık skill'leri (v0.4'te ANTIGRAVITY-MAPPING.md ile haritalanacak). | 10 |

---

## Versiyon

| Versiyon | Tarih | Değişiklik |
|---|---|---|
| v0.3 | 2026-05-02 | İlk konsolide yayın — 5-katmanlı mimari, brand library submodule (`themes/external/`), output-discipline iskeleti, HIS motion framework detayları, kullanım kılavuzu komut örnekleri, v0.4 hedeflerinin gerekçelendirilmesi. |
