import { NextRequest, NextResponse } from "next/server";
import { getThemeBySlug } from "@/lib/themes";

const STRIP_HEADERS = [
  "x-frame-options",
  "content-security-policy",
  "content-security-policy-report-only",
  "x-content-type-options",
];

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path } = await params;
  const [slug, ...rest] = path;

  const theme = getThemeBySlug(slug);
  if (!theme || theme.source === "#") {
    return NextResponse.json({ error: "Theme not found" }, { status: 404 });
  }

  const origin = theme.source;
  const targetPath = rest.join("/") || "";
  const search = req.nextUrl.search || "";
  const targetUrl = `${origin}/${targetPath}${search}`;

  try {
    const response = await fetch(targetUrl, {
      headers: {
        "User-Agent": req.headers.get("user-agent") || "",
        Accept: req.headers.get("accept") || "*/*",
        "Accept-Language": req.headers.get("accept-language") || "en-US,en;q=0.9",
        "Accept-Encoding": "identity",
      },
      redirect: "follow",
    });

    const headers = new Headers();

    response.headers.forEach((value, key) => {
      if (!STRIP_HEADERS.includes(key.toLowerCase())) {
        headers.set(key, value);
      }
    });

    headers.set("access-control-allow-origin", "*");
    headers.set("access-control-allow-methods", "GET, OPTIONS");

    const contentType = response.headers.get("content-type") || "";

    if (contentType.includes("text/html")) {
      let html = await response.text();

      // <base href> ekle
      if (!html.includes("<base")) {
        html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${origin}/">`);
      }

      // fetch/XHR interceptor enjekte et
      const interceptScript = `
<script data-proxy="true">
(function() {
  var O = '${origin}';
  var _f = window.fetch;
  window.fetch = function(u, o) {
    if (typeof u === 'string' && u.startsWith('/') && !u.startsWith('//')) u = O + u;
    return _f.call(this, u, o);
  };
  var _o = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(m, u) {
    if (typeof u === 'string' && u.startsWith('/') && !u.startsWith('//')) u = O + u;
    return _o.apply(this, arguments);
  };
})();
</script>`;
      html = html.replace("</head>", interceptScript + "\n</head>");

      headers.delete("content-length");
      headers.delete("content-encoding");

      return new NextResponse(html, { status: response.status, headers });
    }

    // Static assets: cache
    if (
      contentType.includes("javascript") ||
      contentType.includes("css") ||
      contentType.includes("font") ||
      contentType.includes("image")
    ) {
      headers.set("cache-control", "public, max-age=86400");
    }

    return new NextResponse(response.body, { status: response.status, headers });
  } catch {
    return NextResponse.json({ error: "Upstream connection failed" }, { status: 502 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, OPTIONS",
      "access-control-allow-headers": "*",
    },
  });
}
