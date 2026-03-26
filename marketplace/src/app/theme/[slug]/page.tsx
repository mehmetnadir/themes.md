import { notFound } from "next/navigation";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type ThemeMeta, getThemeBySlug } from "@/lib/themes";

interface ThemeDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ThemeDetailPage({ params }: ThemeDetailPageProps) {
  const { slug } = await params;
  const theme: ThemeMeta | undefined = getThemeBySlug(slug);

  if (!theme) {
    notFound();
  }

  const metaRows: { label: string; value: string }[] = [
    { label: "Category", value: theme.category },
    { label: "Industry", value: theme.industry },
    { label: "Stack", value: theme.stack },
    { label: "Pages", value: `${theme.pages.length} pages` },
    { label: "Fonts", value: theme.fonts.display },
    { label: "Version", value: theme.version },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0a]">
      {/* Left panel */}
      <div className="w-[340px] flex-shrink-0 h-screen overflow-y-auto border-r border-[rgba(255,255,255,0.06)] bg-[#0a0a0a] flex flex-col">
        <div className="p-8 flex flex-col flex-1">
          {/* Back link */}
          <Link
            href="/"
            className="text-xs text-[#888888] hover:text-white transition-colors mb-8 inline-flex items-center gap-1"
          >
            ← All Themes
          </Link>

          {/* Theme name + description */}
          <h1 className="text-xl font-bold text-white mb-2 leading-tight">{theme.name}</h1>
          <p className="text-sm text-[#888888] mb-4 leading-relaxed">{theme.description}</p>

          {/* Status badge */}
          <div className="mb-6">
            {theme.status === "free" && (
              <Badge className="bg-[#22c55e]/20 text-[#22c55e] border-0">Free</Badge>
            )}
            {theme.status === "premium" && (
              <Badge variant="outline" className="border-amber-400/50 text-amber-400">
                Premium — ${theme.price}
              </Badge>
            )}
            {theme.status === "coming-soon" && (
              <Badge
                variant="outline"
                className="border-[rgba(255,255,255,0.1)] text-[#555555]"
              >
                Coming Soon
              </Badge>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-[rgba(255,255,255,0.06)] mb-6" />

          {/* Meta rows */}
          <div className="space-y-0 mb-6">
            {metaRows.map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between items-center text-sm py-2 border-b border-[rgba(255,255,255,0.04)]"
              >
                <span className="text-[#555555]">{label}</span>
                <span className="text-[#888888]">{value}</span>
              </div>
            ))}
          </div>

          {/* Style tags */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {theme.style.map((s) => (
              <span
                key={s}
                className="text-xs text-[#666666] border border-[rgba(255,255,255,0.06)] rounded px-2 py-0.5"
              >
                {s}
              </span>
            ))}
          </div>

          {/* Divider */}
          <div className="border-t border-[rgba(255,255,255,0.06)] mb-6" />

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            <Button
              variant="outline"
              className="border-[#22c55e] text-[#22c55e] hover:bg-[rgba(34,197,94,0.1)] hover:text-[#22c55e] justify-center"
              asChild
            >
              <a href={theme.source} target="_blank" rel="noopener noreferrer">
                Visit Website ↗
              </a>
            </Button>
            <Button
              variant="outline"
              disabled
              className="border-[rgba(255,255,255,0.08)] text-[#444444] cursor-not-allowed justify-between"
            >
              <span>Download ZIP</span>
              <span className="text-xs text-[#333333]">soon</span>
            </Button>
            <Button
              variant="outline"
              disabled
              className="border-[rgba(255,255,255,0.08)] text-[#444444] cursor-not-allowed justify-between"
            >
              <span>Connect MCP</span>
              <span className="text-xs text-[#333333]">soon</span>
            </Button>
            <Button
              variant="outline"
              disabled
              className="border-[rgba(255,255,255,0.08)] text-[#444444] cursor-not-allowed justify-between"
            >
              <span>CLI Install</span>
              <span className="text-xs text-[#333333]">soon</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 bg-[#0d0d0d] flex flex-col overflow-hidden">
        {/* Top bar */}
        <div className="h-12 border-b border-[rgba(255,255,255,0.06)] flex items-center px-5 justify-between flex-shrink-0">
          {/* Page selector */}
          <div className="flex gap-1">
            {theme.pages.map((page, index) => (
              <span
                key={page}
                className={
                  index === 0
                    ? "text-xs text-white px-3 py-1 rounded border border-[rgba(255,255,255,0.1)] cursor-default"
                    : "text-xs text-[#555555] px-3 py-1 rounded hover:text-[#888888] cursor-default"
                }
              >
                {page.replace(".html", "")}
              </span>
            ))}
          </div>
          {/* Device toggle */}
          <div className="flex gap-1">
            <button className="text-xs text-white px-3 py-1 rounded border border-[rgba(255,255,255,0.1)]">
              Desktop
            </button>
            <button className="text-xs text-[#555555] px-3 py-1 rounded hover:text-[#888888]">
              Mobile
            </button>
          </div>
        </div>

        {/* Browser preview */}
        <div className="flex-1 overflow-auto p-6">
          <div className="rounded-xl overflow-hidden border border-[rgba(255,255,255,0.06)] shadow-2xl h-full flex flex-col min-h-[500px]">
            {/* Browser chrome */}
            <div className="bg-[#1a1a1a] h-10 flex items-center px-4 gap-3 flex-shrink-0 border-b border-[rgba(255,255,255,0.06)]">
              <div className="flex gap-1.5">
                <span className="w-3 h-3 rounded-full bg-red-500 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 block" />
                <span className="w-3 h-3 rounded-full bg-green-500 block" />
              </div>
              <div className="flex-1 bg-[#0a0a0a] rounded px-3 py-1 text-xs text-[#555555] truncate">
                {theme.source}
              </div>
            </div>

            {/* Live preview iframe — proxy for full JS/animation fidelity */}
            {theme.source !== "#" && theme.status !== "coming-soon" ? (
              <iframe
                src={`/api/proxy/${theme.slug}/`}
                className="flex-1 w-full bg-white"
                style={{ minHeight: 600 }}
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
                title={`${theme.name} preview`}
              />
            ) : (
              <div
                className="flex-1 flex flex-col items-center justify-center relative"
                style={{
                  background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.bg === "#FCFCFC" ? "#1f1f1f" : theme.colors.bg} 100%)`,
                }}
              >
                <div className="text-center px-8">
                  <p
                    className="text-5xl font-black tracking-tight mb-4"
                    style={{ color: theme.colors.accent }}
                  >
                    {theme.name}
                  </p>
                  <p className="text-sm text-[#555555] mb-8">{theme.description}</p>
                  <span className="text-xs text-[#333333] border border-[rgba(255,255,255,0.06)] rounded-full px-4 py-1.5">
                    Clone coming soon
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
