# Open Design ↔ themes.md Bridge

> 4 katmanlı entegrasyon planı. OD üretir, themes.md hatırlar.

## Vizyon

Open Design (15.6k★, Apache-2.0) AI-powered bir tasarım üretim motoru — 12 adet CLI otomatik tespit modeli ile brief'ten HTML prototype'a kadar pipeline sunar. themes.md ise Foundation Layer + Atelier Brain: her üretilen çıktıyı bellekleştirir, geçmiş pattern'leri proaktif sunar. Bridge ile OD'nin çıktısı themes.md Pool 3'e (Motion & Video Library) düşer; themes.md zamanla OD'ye hangi agent/skill/design_system kombinasyonunun işe yaradığını geri besler.

## Mevcut Durum

- OD repo: `~/01dev/open-design/` (ayrı clone, themes.md submodule değil)
- OD daemon (prod): `http://127.0.0.1:7456` (static export serve eder)
- OD artifacts dizini: `~/01dev/open-design/.od/artifacts/<timestamp>-<slug>/`
- themes.md `motion-save` (Pool 3) ve `pattern-save` (Brain) v0.3.2/0.3.3'te aktif

## 4 Katman

### Katman 1 — Capture Köprüsü (v0.4 — bu PR)

**Yön:** OD → themes.md

**Mekanizma:** `integrations/open-design/watcher.js` OD artifacts dizinini chokidar ile izler. Her yeni `<slug>/index.html` kayıt edildiğinde `themes-md motion-save` çağrılır, çıktı `motion/captures/` altına düşer ve `motion/INDEX.md` güncellenir.

**Bu PR'da teslim edilenler:**
- `integrations/open-design/watcher.js` — chokidar tabanlı watcher, `startWatcher()` export eder
- `cli/src/commands/od-watch.js` — `themes-md od-watch start|stop|status` komutları (PID file tabanlı daemon)
- `motion/captures/` otomatik dolar

**Kullanım:**
```bash
# Watcher'ı arka planda başlat
themes-md od-watch start

# Durum kontrol
themes-md od-watch status

# Durdur
themes-md od-watch stop
```

### Katman 2 — Theme Import (v0.4 sonraki PR)

**Yön:** OD → themes.md

**Mekanizma:** OD Design System mode'unun ürettiği `DESIGN.md` çıktısı parse edilir, `themes/<slug>.md` (lightweight) veya `clones/<slug>/` (heavy paket) formatına dönüştürülür.

**Planlanan komut:** `themes-md theme-import <od-slug>` (henüz yazılmadı)

### Katman 3 — Brain → OD Pre-launch (v0.4 sonraki PR)

**Yön:** themes.md → OD

**Mekanizma:** Brief verirsin → `themes-md od-bridge "<brief>"` Atelier Brain'e (remix-matrix.json) sorgu yapar → `{agent, skill, design_system, model}` JSON döner → OD bu seçimle pre-selected açılır. Geçmiş başarılı üretimler OD'ye rehberlik eder.

**Planlanan komut:** `themes-md od-bridge "<brief>"` (henüz yazılmadı)

### Katman 4 — Skill Ortak Registry (Uzun Vadeli)

**Yön:** Çift yönlü

**Mekanizma:** OD'nin `skills/` dizinindeki 31 skill ile `~/.claude/skills/` altındaki 200+ skill arasında ortak discovery layer. Skill overlap tespiti, cross-project reuse. Daha invasive değişiklik gerektirir — sonraki sprint.

**Bonus — MCP wrapper (v0.3.5'te ek):** `integrations/open-design/mcp-server.js` Open Design daemon HTTP API'sini Claude Code MCP tool'ları olarak expose eder. Setup: [`MCP-SETUP.md`](./MCP-SETUP.md). Bu sayede Claude Code, herhangi bir projede iken `mcp__themes_md_od__*` tool'ları üzerinden OD'ye doğrudan komut gönderebilir.

## v0.4 PR Sırası

| # | İçerik | Durum |
|---|--------|-------|
| 1 | **Bu PR:** Katman 1 — capture watcher + od-watch CLI | ✅ Tamamlandı |
| 2 | PR #2: Katman 2 — theme-import komutu | ⏳ Bekliyor |
| 3 | PR #3: Katman 3 — od-bridge + Brain integration | ⏳ Bekliyor |
| 4 | Daha sonra: Katman 4 — skill registry | ⏳ Uzun vade |

## Test

Manuel test akışı:

1. Watcher'ı başlat: `themes-md od-watch start`
2. OD'de küçük bir prototip üret ve "Save to disk" ile export et
3. `~/01dev/open-design/.od/artifacts/` altında yeni dizin oluştuğunu gözlemle
4. `motion/captures/` dizininde yeni `.html` ve `.meta.json` dosyalarının belirdiğini doğrula
5. `motion/INDEX.md`'nin güncellendiğini doğrula
6. Watcher'ı durdur: `themes-md od-watch stop`

Otomatik testler: `cd cli && npm test` (PID lifecycle testleri)

## Referanslar

- [`book/01-ATELIER-LAYER.md`](../../book/01-ATELIER-LAYER.md) — Atelier Layer vizyonu, Pool 3 spec
- [`book/00-MASTER.md`](../../book/00-MASTER.md) — Platform katmanı (Layer 4)
- `~/01dev/open-design/QUICKSTART.md` — OD hızlı başlangıç
- `~/01dev/open-design/docs/architecture.md` — OD mimari
