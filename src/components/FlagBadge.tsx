import type { Question } from '../types/game';

interface FlagBadgeProps {
  flagCode: NonNullable<Question['flagCode']>;
}

export function FlagBadge({ flagCode }: FlagBadgeProps) {
  return (
    <div className="mx-auto mb-5 w-52 overflow-hidden rounded-2xl shadow-2xl ring-2 ring-white/30 sm:w-64">
      <svg viewBox="0 0 300 200" className="block h-auto w-full" role="img" aria-label="وێنەی ئاڵا">
        {flagCode === 'kurdistan' && (
          <>
            <rect width="300" height="67" y="0" fill="#ed2024" />
            <rect width="300" height="66" y="67" fill="#ffffff" />
            <rect width="300" height="67" y="133" fill="#278e43" />
            <g transform="translate(150,100)" fill="#febe10">
              {Array.from({ length: 21 }).map((_, idx) => {
                const angle = (idx * 360) / 21;
                return (
                  <polygon
                    key={idx}
                    points="0,-42 4,-16 -4,-16"
                    transform={`rotate(${angle})`}
                  />
                );
              })}
              <circle r="21" />
            </g>
          </>
        )}

        {flagCode === 'japan' && (
          <>
            <rect width="300" height="200" fill="#ffffff" />
            <circle cx="150" cy="100" r="56" fill="#bc002d" />
          </>
        )}

        {flagCode === 'france' && (
          <>
            <rect width="100" height="200" x="0" fill="#002395" />
            <rect width="100" height="200" x="100" fill="#ffffff" />
            <rect width="100" height="200" x="200" fill="#ed2939" />
          </>
        )}

        {flagCode === 'italy' && (
          <>
            <rect width="100" height="200" x="0" fill="#009246" />
            <rect width="100" height="200" x="100" fill="#ffffff" />
            <rect width="100" height="200" x="200" fill="#ce2b37" />
          </>
        )}

        {flagCode === 'germany' && (
          <>
            <rect width="300" height="67" y="0" fill="#111111" />
            <rect width="300" height="66" y="67" fill="#dd0000" />
            <rect width="300" height="67" y="133" fill="#ffce00" />
          </>
        )}

        {flagCode === 'brazil' && (
          <>
            <rect width="300" height="200" fill="#009c3b" />
            <polygon points="150,24 270,100 150,176 30,100" fill="#ffdf00" />
            <circle cx="150" cy="100" r="42" fill="#002776" />
            <path
              d="M110 92 Q152 110 190 96"
              fill="none"
              stroke="#ffffff"
              strokeWidth="7"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </div>
  );
}
