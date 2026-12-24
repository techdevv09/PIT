import { useState } from 'react';
import { Download, Share, X, PlusSquare } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white ring-1 ring-white/25 transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
        aria-label="دامەزراندنی یارییەکە"
      >
        <Download className="h-4 w-4" />
        <span>دامەزراندن</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white ring-1 ring-white/25 transition hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
          aria-label="دامەزراندن لەسەر ئایفۆن"
        >
          <Download className="h-4 w-4" />
          <span>دامەزراندن</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="stage-modal w-full max-w-sm rounded-3xl border border-white/15 p-6 text-right text-white shadow-2xl animate-card-enter"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold">
                  دامەزراندنی PIT لەسەر ئایفۆن
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  aria-label="داخستن"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="space-y-3 text-sm leading-relaxed text-indigo-100">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/30 text-blue-200">
                    <Share className="h-4 w-4" />
                  </span>
                  <span>
                    ١. لە سەفاریدا پەنجە بنێ بە دوگمەی <strong className="text-white">Share (هاوبەشکردن)</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-rose-500/30 text-rose-200">
                    <PlusSquare className="h-4 w-4" />
                  </span>
                  <span>
                    ٢. بەرەو خوارەوە بڕۆ و <strong className="text-white">Add to Home Screen</strong> هەڵبژێرە.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="cta-red mt-5 w-full rounded-2xl py-3 text-sm font-bold text-white cursor-pointer"
              >
                باشە، تێگەیشتم
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
