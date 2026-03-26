"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  filterThemes,
  CATEGORIES,
  INDUSTRIES,
  STACKS,
  STYLES,
  type ThemeMeta,
} from "@/lib/themes";

function ThemeCard({ theme }: { theme: ThemeMeta }) {
  const isComingSoon = theme.status === "coming-soon";
  const hasClone = theme.entrypoint && theme.status !== "coming-soon";
  const hasVideo = !!theme.video;
  const [isHovered, setIsHovered] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const scrollRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const startAutoScroll = useCallback(() => {
    if (!iframeRef.current?.contentWindow) return;
    const scroll = () => {
      try {
        const doc = iframeRef.current?.contentDocument || iframeRef.current?.contentWindow?.document;
        if (doc) {
          scrollRef.current += 0.6;
          doc.documentElement.scrollTop = scrollRef.current;
          if (scrollRef.current >= doc.documentElement.scrollHeight - 800) {
            scrollRef.current = 0;
          }
        }
      } catch {}
      rafRef.current = requestAnimationFrame(scroll);
    };
    rafRef.current = requestAnimationFrame(scroll);
  }, []);

  const stopAutoScroll = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    scrollRef.current = 0;
    try {
      const doc = iframeRef.current?.contentDocument || iframeRef.current?.contentWindow?.document;
      if (doc) doc.documentElement.scrollTop = 0;
    } catch {}
  }, []);

  useEffect(() => {
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  const inner = (
    <div
      className={cn(
        "bg-[#111] border border-white/[0.06] rounded-xl overflow-hidden transition-all duration-300 group",
        !isComingSoon && "hover:border-emerald-500/30 hover:bg-[#161616] hover:-translate-y-0.5",
        isComingSoon && "opacity-50 cursor-default"
      )}
      onMouseEnter={() => {
        setIsHovered(true);
        if (hasVideo && videoRef.current) { videoRef.current.play().catch(() => {}); }
        else if (iframeLoaded) startAutoScroll();
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        if (hasVideo && videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; }
        else stopAutoScroll();
      }}
    >
      {/* Browser frame */}
      <div className="flex flex-col" style={{ height: 220 }}>
        <div className="h-8 bg-[#1a1a1a] flex items-center px-3 gap-3 border-b border-white/[0.06] shrink-0 relative z-10">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex-1 bg-[#0e0e0e] rounded px-2.5 py-0.5 text-[11px] text-[#444] truncate font-mono">
            {theme.source.replace("https://", "").replace("www.", "")}
          </div>
          {!isComingSoon && (
            <svg className="w-3.5 h-3.5 text-[#333] group-hover:text-[#666] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
            </svg>
          )}
        </div>
        <div className="flex-1 relative overflow-hidden">
          {/* Video preview (preferred — shows scroll animation) */}
          {hasVideo && (
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            >
              <video
                ref={videoRef}
                src={theme.video}
                muted
                loop
                playsInline
                preload="none"
                className="w-full h-full object-cover object-top"
              />
            </div>
          )}
          {/* Scaled iframe preview (fallback for themes without video) */}
          {!hasVideo && hasClone && (
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                isHovered && iframeLoaded ? "opacity-100" : "opacity-0"
              )}
            >
              <iframe
                ref={iframeRef}
                src={`/clones/${theme.slug}/${theme.entrypoint}`}
                className="pointer-events-none border-0"
                style={{
                  width: 1440,
                  height: 900,
                  transform: "scale(0.236)",
                  transformOrigin: "top left",
                }}
                tabIndex={-1}
                loading="lazy"
                onLoad={() => { setIframeLoaded(true); if (isHovered) startAutoScroll(); }}
                title={`${theme.name} preview`}
              />
            </div>
          )}
          {/* Gradient placeholder (visible when not hovered or no clone) */}
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-opacity duration-500",
              (isHovered && hasVideo) || (isHovered && iframeLoaded && hasClone) ? "opacity-0" : "opacity-100"
            )}
            style={{
              background: `linear-gradient(145deg, ${theme.colors.primary}dd, ${theme.colors.bg === "#FCFCFC" || theme.colors.bg === "#ffffff" || theme.colors.bg === "#F8F8F8" || theme.colors.bg === "#F9F9F7" || theme.colors.bg === "#F7F7F7" ? "#1a1a2e" : theme.colors.bg})`,
            }}
          >
            <div className="text-center px-6">
              <span className="text-lg font-bold tracking-tight block mb-1" style={{ color: theme.colors.accent }}>
                {theme.name}
              </span>
              <span className="text-[11px] text-white/30 font-medium">
                {theme.fonts.display}
              </span>
            </div>
          </div>
          {isComingSoon && (
            <div className="absolute inset-0 bg-[#0a0a0a]/60 flex items-center justify-center backdrop-blur-sm z-10">
              <span className="text-xs font-semibold text-[#666] border border-white/10 rounded-full px-4 py-1.5">
                Coming Soon
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <p className="text-sm font-semibold text-white truncate pr-2">{theme.name}</p>
          {theme.status === "free" && (
            <Badge className="bg-emerald-500/15 text-emerald-400 border-0 text-[10px] px-2 py-0 shrink-0">
              Free
            </Badge>
          )}
          {theme.status === "premium" && (
            <Badge className="bg-amber-500/15 text-amber-400 border-0 text-[10px] px-2 py-0 shrink-0">
              {theme.credits} credits
            </Badge>
          )}
          {theme.status === "coming-soon" && (
            <Badge variant="outline" className="border-white/10 text-[#444] text-[10px] px-2 py-0 shrink-0">
              Soon
            </Badge>
          )}
        </div>
        <p className="text-xs text-[#666] line-clamp-2 mb-3 leading-relaxed">{theme.description}</p>
        <div className="flex flex-wrap gap-1">
          <Badge variant="outline" className="border-white/[0.08] text-[#555] text-[10px] px-1.5 py-0">
            {theme.category}
          </Badge>
          <Badge variant="outline" className="border-white/[0.08] text-[#555] text-[10px] px-1.5 py-0">
            {theme.stack}
          </Badge>
          {theme.style.slice(0, 2).map((s) => (
            <Badge key={s} variant="outline" className="border-white/[0.08] text-[#555] text-[10px] px-1.5 py-0">
              {s}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  if (isComingSoon) return <div>{inner}</div>;
  return <Link href={`/theme/${theme.slug}`}>{inner}</Link>;
}

function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-[#111] border border-white/[0.08] rounded-lg px-3 py-1.5 text-sm text-[#888] hover:border-white/20 transition-colors cursor-pointer focus:outline-none focus:border-emerald-500/40 appearance-none"
      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center", paddingRight: "28px" }}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}

export default function HomePage() {
  const [category, setCategory] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [stack, setStack] = useState("all");
  const [style, setStyle] = useState("all");
  const [search, setSearch] = useState("");

  const themes = filterThemes({ category, industry, stack, style, search });
  const liveCount = themes.filter((t) => t.status !== "coming-soon").length;
  const totalCount = themes.length;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-md border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-0.5">
            <span className="text-lg font-bold">themes</span>
            <span className="text-lg font-bold text-[#666]">.md</span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {[
              { label: "Themes", count: totalCount, active: true },
              { label: "Elements", count: 0 },
              { label: "Templates", count: 0 },
            ].map((item) => (
              <button
                key={item.label}
                className={cn(
                  "px-3 py-1.5 text-sm rounded-md transition-colors relative",
                  item.active ? "text-white bg-white/[0.06]" : "text-[#666] hover:text-[#999] hover:bg-white/[0.03]"
                )}
              >
                {item.label}
                {item.count > 0 && (
                  <span className="ml-1.5 text-[10px] text-emerald-400 font-mono">{item.count}</span>
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#111] border border-white/[0.08] rounded-lg text-sm text-[#555] hover:border-white/20 transition-colors">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              Search...
              <kbd className="ml-4 text-[10px] text-[#444] border border-white/[0.08] rounded px-1">⌘K</kbd>
            </button>
            <button className="px-3 py-1.5 bg-emerald-500 text-black text-sm font-semibold rounded-lg hover:bg-emerald-400 transition-colors">
              Submit Theme
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-16 pb-10 px-6 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-black tracking-tighter mb-3 leading-none">
          <span className="text-emerald-400">{liveCount}</span>
          {" "}Design {category === "all" ? "Themes" : CATEGORIES.find(c => c.value === category)?.label + " Themes"}
        </h1>
        <p className="text-[#666] text-base mb-8 max-w-lg">
          Clone any website design, customize it, and use it with AI tools. Feed directly into Cursor, Claude, or v0.
        </p>

        {/* Category pills */}
        <div className="flex gap-2 flex-wrap mb-4">
          {CATEGORIES.filter(c => ["all", "landing", "pricing", "dashboard", "portfolio", "blog", "e-commerce"].includes(c.value)).map((cat) => (
            <button
              key={cat.value}
              onClick={() => setCategory(cat.value)}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-sm font-medium transition-all",
                category === cat.value
                  ? "bg-emerald-500 text-black"
                  : "text-[#666] border border-white/[0.08] hover:border-white/20 hover:text-white"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Advanced filters */}
        <div className="flex gap-2 flex-wrap">
          <FilterDropdown label="Industry" value={industry} options={INDUSTRIES} onChange={setIndustry} />
          <FilterDropdown label="Style" value={style} options={STYLES} onChange={setStyle} />
          <FilterDropdown label="Stack" value={stack} options={STACKS} onChange={setStack} />
        </div>
      </section>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {themes.map((theme) => (
            <ThemeCard key={theme.slug} theme={theme} />
          ))}
        </div>
        {themes.length === 0 && (
          <div className="text-center py-24 text-[#444]">
            <p className="text-lg mb-2">No themes found</p>
            <p className="text-sm">Try adjusting your filters.</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-8 text-center text-sm text-[#444]">
        © 2026 themes.md — AI-ready design clone marketplace.
      </footer>
    </div>
  );
}
