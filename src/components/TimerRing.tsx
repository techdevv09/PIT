import { AlertTriangle, Pause, Play } from 'lucide-react';

interface TimerRingProps {
  timeRemaining: number;
  totalTime: number;
  isPaused: boolean;
  disabled?: boolean;
  onTogglePause: () => void;
}

export function TimerRing({
  timeRemaining,
  totalTime,
  isPaused,
  disabled = false,
  onTogglePause,
}: TimerRingProps) {
  const ratio = Math.max(0, Math.min(1, timeRemaining / totalTime));
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ratio);

  const isCritical = timeRemaining <= 10 && timeRemaining > 0 && !disabled;
  const isWarning = timeRemaining <= 20 && timeRemaining > 10 && !disabled;
  const isTimedOut = timeRemaining === 0 && !disabled;

  const strokeColor = isCritical || isTimedOut
    ? '#ef4444'
    : isWarning
      ? '#f59e0b'
      : isPaused
        ? '#94a3b8'
        : '#38bdf8';

  const textColor = isCritical || isTimedOut
    ? 'text-red-300'
    : isWarning
      ? 'text-amber-300'
      : 'text-white';

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3.5">
        <div
          className={`relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-black/25 shadow-inner ${
            isCritical && !isPaused ? 'animate-timer-urgent ring-2 ring-red-400/70' : 'ring-1 ring-white/15'
          }`}
          aria-live="polite"
        >
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="7"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke={strokeColor}
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 280ms linear, stroke 200ms ease' }}
            />
          </svg>
          <span
            className={`font-display absolute text-2xl font-extrabold tabular-nums ${textColor}`}
          >
            {timeRemaining}
          </span>
        </div>

        <div className="flex flex-col">
          <span className="text-xs font-medium text-indigo-200">
            {isPaused
              ? 'تایمەر وەستاوە'
              : isTimedOut
                ? 'کات تەواو بوو'
                : 'کاتی ماوە (چرکە)'}
          </span>
          {isCritical && !isPaused ? (
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-red-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              کات خەریکە تەواو دەبێت!
            </span>
          ) : isWarning && !isPaused ? (
            <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              خێرا بکە، کەمێک کات ماوە
            </span>
          ) : (
            <span className="mt-0.5 text-sm font-semibold text-white/85">
              وەڵامی خێراتر خاڵی زیاترت پێ دەدات
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={onTogglePause}
        disabled={disabled}
        className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-2xl px-4 py-2.5 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer ${
          disabled
            ? 'cursor-not-allowed bg-white/5 text-white/35 ring-1 ring-white/10'
            : isPaused
              ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/40 hover:bg-emerald-400'
              : 'bg-white/12 text-white ring-1 ring-white/25 hover:bg-white/20'
        }`}
        aria-label={isPaused ? 'دەستپێکردنەوەی کات' : 'وەستاندنی کات'}
      >
        {isPaused ? (
          <>
            <Play className="h-4 w-4 fill-current" />
            <span>بەردەوامبە</span>
          </>
        ) : (
          <>
            <Pause className="h-4 w-4 fill-current" />
            <span>وەستان</span>
          </>
        )}
      </button>
    </div>
  );
}
