# MCP Setup — themes-md-open-design

Open Design daemon HTTP API'sini Claude Code (veya Claude Desktop) MCP server olarak bağlamak için kurulum rehberi.

## 1. Önkoşul / Prerequisites

- Node.js >= 20
- Open Design daemon `http://127.0.0.1:7456`'da çalışıyor olmalı:

```bash
cd ~/01dev/open-design
node apps/daemon/dist/cli.js &
# Veya arka planda: nohup node apps/daemon/dist/cli.js > /tmp/od-daemon.log 2>&1 &
```

Daemon URL'ini değiştirmek için: `OD_DAEMON_URL=http://host:port` env var set et.

## 2. Kurulum / Install

```bash
cd ~/01dev/themes.md/integrations/open-design
npm install
```

## 3. Claude Code config

`~/.claude/settings.json` (kullanıcı geneli) veya `.claude/settings.json` (proje bazlı) dosyasına ekle:

```json
{
  "mcpServers": {
    "themes-md-od": {
      "command": "node",
      "args": ["/Users/nadir/01dev/themes.md/integrations/open-design/mcp-server.js"]
    }
  }
}
```

Daemon URL override için:

```json
{
  "mcpServers": {
    "themes-md-od": {
      "command": "node",
      "args": ["/Users/nadir/01dev/themes.md/integrations/open-design/mcp-server.js"],
      "env": { "OD_DAEMON_URL": "http://127.0.0.1:7456" }
    }
  }
}
```

Claude Code'u yeniden başlat. Araçlar `mcp__themes_md_od__od_*` prefix'iyle erişilebilir hale gelir.

## 4. Mevcut araçlar / Available tools

| Araç | Açıklama |
|------|----------|
| `od_health` | Daemon sağlık kontrolü (ok, version, daemonUrl) |
| `od_list_agents` | Kullanılabilir agent'ları listeler (id, name, models) |
| `od_list_skills` | Skill'leri mode'a göre gruplu listeler |
| `od_list_design_systems` | Design system'leri listeler (id, title, category) |
| `od_list_artifacts` | Tamamlanmış run'ları listeler, opsiyonel project filter |
| `od_generate_prototype` | Yeni prototip üretimi başlatır, runId + poll_url döner |
| `od_open` | Daemon UI URL'ini döner (tarayıcıda açmak için) |

## 5. Kullanım örnekleri / Usage examples

Claude Code'da herhangi bir projede:

```
"Open Design'da bir SaaS landing page prototipi üret, brief: modern dark theme, hero section, pricing table"
→ Claude od_generate_prototype çağırır, runId döner

"Hangi Open Design agent'ları kullanılabilir?"
→ Claude od_list_agents çağırır

"OD'deki design system'lerini listele"
→ Claude od_list_design_systems çağırır

"Daemon çalışıyor mu kontrol et"
→ Claude od_health çağırır
```

## 6. Sorun giderme / Troubleshooting

- **Tool bulunamıyor** → Claude Code'u yeniden başlat (settings.json düzenlemesi sonrası gerekli)
- **Daemon çalışmıyor** → `cd ~/01dev/open-design && node apps/daemon/dist/cli.js` ile başlat
- **Port 7456 meşgul** → `OD_DAEMON_URL` env var ile farklı port kullan ve daemon'ı o portta başlat
- **npm install hatası** → Node.js >= 20 olduğunu doğrula: `node --version`
- **od_generate_prototype "no agents available"** → Daemon'ın agent'ları yüklediğinden emin ol: `curl http://127.0.0.1:7456/api/agents`
