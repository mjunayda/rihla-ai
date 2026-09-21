import React from 'react';
import { useThemeStore } from '@/store/useThemeStore';
import { copy } from '@/copy';
import { Link } from 'react-router-dom';
import { Sun, Moon, Sparkles, Navigation, Layers, Check } from 'lucide-react';

export const DevScreen: React.FC = () => {
  const { theme, toggleTheme } = useThemeStore();

  const tokenList = [
    { label: '--bg (page)', bgClass: 'bg-bg', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--sf (cards)', bgClass: 'bg-sf', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--rs (raised)', bgClass: 'bg-rs', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--sb (subtle fill)', bgClass: 'bg-sb', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--tx (primary)', bgClass: 'bg-tx', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--t2 (secondary)', bgClass: 'bg-t2', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--t3 (placeholder)', bgClass: 'bg-t3', borderClass: 'border-ln', textClass: 'text-bg' },
    { label: '--ln (border)', bgClass: 'bg-ln', borderClass: 'border-ls', textClass: 'text-tx' },
    { label: '--ls (strong line)', bgClass: 'bg-ls', borderClass: 'border-ln', textClass: 'text-tx' },
    { label: '--ia (interactive)', bgClass: 'bg-ia', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--aiq (AI cyan)', bgClass: 'bg-aiq', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--soc (social)', bgClass: 'bg-soc', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--ok (status ok)', bgClass: 'bg-ok', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--wn (warning)', bgClass: 'bg-wn', borderClass: 'border-ln', textClass: 'text-sf' },
    { label: '--er (error)', bgClass: 'bg-er', borderClass: 'border-ln', textClass: 'text-sf' },
  ];

  return (
    <div className="min-h-screen bg-bg text-tx p-4 pb-12 flex flex-col gap-6 max-w-[390px] mx-auto">
      {/* Header bar */}
      <header className="flex items-center justify-between border-b border-ln pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-tajawal text-xl font-bold text-ia">{copy.app.arabicMark}</span>
            <h1 className="text-lg font-extrabold tracking-tight">{copy.screens.dev.title}</h1>
          </div>
          <p className="text-xs text-t2 mt-1">{copy.screens.dev.subtitle}</p>
        </div>

        {/* Theme Toggle Button */}
        <button
          id="theme-toggle-btn"
          type="button"
          onClick={toggleTheme}
          aria-label={copy.screens.dev.themeToggle}
          className="min-h-[38px] min-w-[38px] px-3 py-2 rounded-xl bg-sb border border-ln text-tx hover:border-ia transition-colors flex items-center gap-2 cursor-pointer"
        >
          {theme === 'dark' ? (
            <>
              <Sun className="w-4 h-4 text-wn" />
              <span className="text-xs font-bold">{copy.screens.dev.light}</span>
            </>
          ) : (
            <>
              <Moon className="w-4 h-4 text-ia" />
              <span className="text-xs font-bold">{copy.screens.dev.dark}</span>
            </>
          )}
        </button>
      </header>

      {/* Theme Status Card */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-ia" />
            <span className="text-xs font-bold text-t2 uppercase tracking-wider">
              {copy.screens.dev.currentTheme}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-ok-bg text-ok">
            <Check className="w-3.5 h-3.5" />
            {theme.toUpperCase()} MODE
          </span>
        </div>
        <p className="text-xs text-t3">
          Toggling flips the <code className="font-mono text-ia">.dark</code> class on <code className="font-mono text-ia">&lt;html&gt;</code> and updates all semantic CSS tokens instantly.
        </p>
      </section>

      {/* Brand Gradients */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-ia" />
          <h2 className="text-sm font-bold text-tx">Brand Gradients & Elevation</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-16 rounded-[14px] bg-grad shadow-brand flex items-center justify-center p-2 text-center text-white font-bold text-xs">
            --grad + shadow-brand
          </div>
          <div className="h-16 rounded-[14px] bg-grad-2 flex items-center justify-center p-2 text-center text-white font-bold text-xs border border-ln">
            --grad-2 (fills & avatars)
          </div>
        </div>
      </section>

      {/* Semantic Color Tokens */}
      <section className="flex flex-col gap-3">
        <h2 className="text-sm font-bold text-tx">{copy.screens.dev.systemTokens}</h2>
        <div className="grid grid-cols-2 gap-2">
          {tokenList.map((token) => (
            <div
              key={token.label}
              className={`p-2.5 rounded-[11px] border ${token.borderClass} ${token.bgClass} flex flex-col justify-between h-14`}
            >
              <span className={`text-[10.5px] font-mono font-bold leading-none ${token.textClass}`}>
                {token.label}
              </span>
              <span className={`text-[9.5px] opacity-80 ${token.textClass}`}>
                var(...)
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Typography Validation */}
      <section className="bg-sf border border-ln rounded-[18px] p-4 flex flex-col gap-3">
        <h2 className="text-sm font-bold text-tx">Typography Verification</h2>
        <div className="flex flex-col gap-2">
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">Plus Jakarta Sans (Body 15px)</span>
            <p className="text-[15px] font-medium text-tx">
              Karachi (KHI) to Jeddah (JED) — 2 adults, economy.
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">JetBrains Mono (Stats / Codes)</span>
            <p className="font-mono text-sm font-semibold tracking-wide text-ia tabular-nums">
              PKR 148,500 · PNR: SKY7Q2 · 14:35 UTC
            </p>
          </div>
          <div>
            <span className="text-[11px] font-bold text-t3 uppercase">Tajawal 700 (Logo Mark)</span>
            <p className="font-tajawal text-2xl font-bold text-tx">
              رحلة
            </p>
          </div>
        </div>
      </section>

      {/* Placeholder Routes Navigation */}
      <section className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-ia" />
          <h2 className="text-sm font-bold text-tx">Placeholder Routes</h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[
            { path: '/home', label: copy.nav.home },
            { path: '/discover', label: copy.nav.discover },
            { path: '/rihla', label: copy.nav.rihla },
            { path: '/trips', label: copy.nav.trips },
            { path: '/profile', label: copy.nav.profile },
            { path: '/dev', label: copy.nav.dev },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="px-3 py-2 text-center rounded-[11px] bg-sb border border-ln text-xs font-bold text-t2 hover:text-ia hover:border-ia transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <footer className="text-center text-[11px] text-t3 border-t border-ln pt-4">
        {copy.screens.dev.viewportNotice}
      </footer>
    </div>
  );
};
