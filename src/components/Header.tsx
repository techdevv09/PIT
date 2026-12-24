import { useEffect, useRef, useState } from 'react';
import { Check, Palette, Volume2, VolumeX } from 'lucide-react';
import { THEMES } from '../data/themes';
import type { ThemeId } from '../types/game';
import { gameAudio } from '../utils/sound';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  theme: ThemeId;
  onChangeTheme: (theme: ThemeId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onGoHome?: () => void;
}

export function Header({
  theme,
  onChangeTheme,
  soundEnabled,
  onToggleSound,
  onGoHome,
}: HeaderProps) {
  const [showThemes, setShowThemes] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showThemes) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowThemes(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showThemes]);

  return (
    <header className="pt-safe stage-header relative z-30 w-full border-b border-white/10 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <button
          type="button"
          onClick={onGoHome}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl text-right focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          aria-label="PIT - پەڕەی سەرەکی"
        >
          <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 via-indigo-700 to-blue-600 shadow-lg ring-1 ring-white/25 sm:h-10 sm:w-10">
            <img
              src="/pwa-192x192.png"
              alt="لۆگۆی یاری PIT"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <span className="font-display text-xl font-extrabold tracking-wider text-white">
            PIT
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2">
          <PWAInstallButton />

          {/* Theme Switcher Popover */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => {
                gameAudio.click();
                setShowThemes((v) => !v);
              }}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              aria-label="گۆڕینی ڕەنگی شاشە (تێم)"
              aria-expanded={showThemes}
              title="گۆڕینی تێم"
            >
              <Palette className="h-5 w-5" />
            </button>

            {showThemes && (
              <div
                className="stage-modal animate-card-enter absolute left-0 top-12 z-50 w-56 rounded-2xl border border-white/15 p-2.5 shadow-2xl"
                role="menu"
                aria-label="هەڵبژاردنی تێم"
              >
                <p className="mb-2 px-2 text-xs font-bold text-white/75">ڕەنگ و شێوازی شاشە</p>
                <div className="space-y-1.5">
                  {THEMES.map((item) => {
                    const active = item.id === theme;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={active}
                        onClick={() => {
                          gameAudio.click();
                          onChangeTheme(item.id);
                          setShowThemes(false);
                        }}
                        className={`flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-right transition cursor-pointer ${
                          active ? 'bg-white/18 ring-1 ring-white/40' : 'hover:bg-white/10'
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-lg shadow ring-1 ring-white/25"
                          style={{ background: item.swatchGradient }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-white">{item.name}</p>
                          <p className="text-[10px] text-white/65">{item.subtitle}</p>
                        </div>
                        {active && <Check className="h-4 w-4 shrink-0 text-emerald-300" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/20 transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
            aria-label={soundEnabled ? 'بێدەنگکردنی دەنگ' : 'چالاککردنی دەنگ'}
            title={soundEnabled ? 'دەنگ چالاکە' : 'دەنگ بێدەنگە'}
          >
            {soundEnabled ? (
              <Volume2 className="h-5 w-5" />
            ) : (
              <VolumeX className="h-5 w-5 text-rose-300" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
