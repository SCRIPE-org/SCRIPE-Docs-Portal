"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Search,
  Menu,
  Building,
  Globe,
  Check,
  Moon,
  Sun,
  Code2,
  Github,
  Cpu,
  Sparkles,
} from "lucide-react";
import { useDocsI18n } from "../../providers/DocsI18nProvider";
import { BRAND } from "@/lib/branding";
import { ARCHIFY_TOTAL_COUNT } from "@/data/archify-catalog";

interface DocsHeaderProps {
  onSearchOpen: () => void;
  onMobileMenuOpen?: () => void;
}

export function DocsHeader({ onSearchOpen, onMobileMenuOpen }: DocsHeaderProps) {
  const { t } = useDocsI18n();
  const pathname = usePathname();
  const isTechnical = pathname?.startsWith("/technical");
  const isCommercial = pathname?.startsWith("/commercial");
  const isUnderstand = pathname?.startsWith("/understand");
  const isArchify = pathname?.startsWith("/archify");

  return (
    <header className="sticky top-0 z-40 shrink-0 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="flex items-center justify-between h-14 gap-1 px-3 sm:px-6">
        <div className="flex items-center gap-2 sm:gap-5">
          {onMobileMenuOpen && (
            <button
              className="flex lg:hidden items-center justify-center p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
              onClick={onMobileMenuOpen}
              aria-label={t("common.menu")}
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          )}

          {/* Logo */}
          <Link href="/" prefetch={false} className="flex items-center gap-2.5 group shrink-0">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-muted/50 border border-border transition-transform group-hover:scale-105">
              <Image
                src="/brand/app-logo-1024.png"
                alt={BRAND.namePascal}
                width={22}
                height={22}
                priority
                className="object-contain"
              />
            </div>
            <span className="font-bold text-foreground tracking-tight text-base group-hover:text-primary transition-colors">
              {BRAND.nameUpper}
              <span className="hidden min-[360px]:inline ms-1.5 text-[10px] px-1.5 py-0.5 rounded bg-muted border border-border text-foreground font-mono font-semibold">
                DOCS
              </span>
            </span>
          </Link>

          {/* Section Navigation Switcher (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 bg-muted/50 p-1 rounded-lg border border-border text-xs font-medium">
            <Link
              href="/technical"
              prefetch={false}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                isTechnical
                  ? "bg-background text-foreground font-semibold shadow-2xs border border-border"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/40"
              }`}
            >
              <Code2 size={13} className={isTechnical ? "text-primary" : ""} />
              <span>Technical</span>
            </Link>
            <Link
              href="/commercial"
              prefetch={false}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                isCommercial
                  ? "bg-background text-foreground font-semibold shadow-2xs border border-border"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/40"
              }`}
            >
              <Building size={13} className={isCommercial ? "text-primary" : ""} />
              <span>Commercial Ops</span>
            </Link>
            <Link
              href="/archify"
              prefetch={false}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                isArchify
                  ? "bg-background text-foreground font-semibold shadow-2xs border border-primary/40"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/40"
              }`}
            >
              <Sparkles size={13} className="text-primary" />
              <span>Archify SSOT</span>
              <span className="px-1 py-0.2 rounded bg-primary/15 text-primary text-[10px] font-mono font-bold">
                {ARCHIFY_TOTAL_COUNT}
              </span>
            </Link>
            <Link
              href="/understand"
              prefetch={false}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${
                isUnderstand
                  ? "bg-background text-foreground font-semibold shadow-2xs border border-primary/40"
                  : "text-muted-foreground hover:text-foreground hover:bg-background/40"
              }`}
            >
              <Cpu size={13} className={isUnderstand ? "text-primary" : "text-sky-400"} />
              <span>Understand Hub</span>
            </Link>
          </nav>
        </div>

        {/* Search Trigger */}
        <button
          className="flex items-center gap-3 px-3.5 py-1.5 rounded-lg border border-border bg-muted/30 hover:border-primary/50 hover:bg-muted text-muted-foreground hover:text-foreground transition-all text-sm max-w-full max-sm:h-9 max-sm:w-9 max-sm:shrink-0 max-sm:p-0 justify-center sm:w-56 sm:justify-between xl:w-64"
          onClick={onSearchOpen}
          aria-label={t("common.search")}
        >
          <div className="flex items-center gap-2">
            <Search size={14} className="text-muted-foreground" />
            <span className="hidden sm:inline text-xs">{t("common.search")}</span>
          </div>
          <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono rounded bg-muted border border-border text-muted-foreground">
            ⌘K
          </kbd>
        </button>

        {/* Header Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="https://github.com/SCRIPE-org"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            aria-label="GitHub Repository"
          >
            <Github size={16} />
          </a>

          <DocsLangSwitcher />
          <DocsThemeToggle />
        </div>
      </div>

      {/* Responsive Mobile Mode Switcher (< lg) */}
      <nav
        aria-label="Documentation Modes"
        className="flex lg:hidden items-center gap-1.5 overflow-x-auto px-4 pb-2.5 pt-0.5 text-xs font-medium"
      >
        <Link
          href="/technical"
          prefetch={false}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md whitespace-nowrap transition-all ${
            !isCommercial && !isUnderstand && !isArchify
              ? "bg-primary text-primary-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground bg-muted/40"
          }`}
        >
          <Code2 size={12} />
          <span>Technical</span>
        </Link>
        <Link
          href="/commercial"
          prefetch={false}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md whitespace-nowrap transition-all ${
            isCommercial
              ? "bg-primary text-primary-foreground font-semibold"
              : "text-muted-foreground hover:text-foreground bg-muted/40"
          }`}
        >
          <Building size={12} />
          <span>Commercial</span>
        </Link>
        <Link
          href="/understand"
          prefetch={false}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md whitespace-nowrap transition-all ${
            isUnderstand
              ? "bg-primary text-primary-foreground font-semibold"
              : "text-primary bg-primary/10 border border-primary/25"
          }`}
        >
          <Cpu size={12} />
          <span>Understand</span>
        </Link>
        <Link
          href="/archify"
          prefetch={false}
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md whitespace-nowrap transition-all ${
            isArchify
              ? "bg-primary text-primary-foreground font-semibold"
              : "text-primary bg-primary/10 border border-primary/30"
          }`}
        >
          <Sparkles size={12} />
          <span>Archify SSOT ({ARCHIFY_TOTAL_COUNT})</span>
        </Link>
      </nav>
    </header>
  );
}

export function DocsLangSwitcher() {
  const { language, setLanguage, languages, currentLanguageInfo, t } = useDocsI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        className="flex items-center gap-1.5 h-8 px-2.5 rounded-lg border border-border bg-muted/30 hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-medium transition-colors"
        onClick={() => setOpen(!open)}
        aria-label={t("common.language")}
        aria-expanded={open}
      >
        <Globe size={14} className="text-primary" />
        <span>{currentLanguageInfo.code.toUpperCase()}</span>
      </button>

      {open && (
        <div className="absolute end-0 mt-2 w-40 rounded-xl border border-border bg-popover text-popover-foreground p-1.5 shadow-2xl z-50 animate-fade-in text-xs">
          {languages.map((lang) => (
            <button
              key={lang.code}
              className={`flex w-full items-center justify-between px-3 py-2 rounded-lg text-start transition-colors ${
                lang.code === language
                  ? "bg-primary/15 text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              onClick={() => {
                setLanguage(lang.code);
                setOpen(false);
              }}
            >
              <span>{lang.nativeLabel}</span>
              {lang.code === language && <Check size={13} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function DocsThemeToggle() {
  const { t } = useDocsI18n();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-8 w-8 rounded-lg border border-border bg-muted/20" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      className="flex items-center justify-center h-8 w-8 rounded-lg border border-border bg-muted/30 hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={t("common.toggleTheme")}
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
