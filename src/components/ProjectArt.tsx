/* Small animated illustrations, one per project. Colours stay inside the site palette. */

const INK = "#141413";
const PAPER = "#f3f0e9";
const PAPER2 = "#e4ddd0";
const ACCENT = "#ff4a1c";

export const artTheme: Record<string, { bg: string; fg: string }> = {
  chatdock: { bg: INK, fg: PAPER },
  "ppe-fall-detection": { bg: ACCENT, fg: INK },
  "orka-ai": { bg: PAPER, fg: INK },
  "nl-to-sql": { bg: INK, fg: PAPER },
  blinqtrack: { bg: PAPER2, fg: INK },
  elderease: { bg: ACCENT, fg: INK },
};

const d = (s: number) => ({ animationDelay: `${s}s` });

export default function ProjectArt({ id, className = "" }: { id: string; className?: string }) {
  const t = artTheme[id] ?? artTheme.chatdock;
  return (
    <svg viewBox="0 0 160 200" className={`art block h-full w-full ${className}`} aria-hidden>
      <rect width="160" height="200" fill={t.bg} />
      {id === "chatdock" && (
        <g>
          <rect className="art-pop" style={d(0)} x="16" y="26" width="92" height="24" rx="12" fill={PAPER} opacity=".92" />
          <rect className="art-pop" style={d(0.5)} x="52" y="60" width="92" height="24" rx="12" fill={ACCENT} />
          <rect className="art-pop" style={d(1)} x="16" y="94" width="72" height="24" rx="12" fill={PAPER} opacity=".92" />
          <rect x="16" y="130" width="48" height="22" rx="11" fill={PAPER} opacity=".18" />
          {[30, 40, 50].map((cx, i) => (
            <circle key={cx} className="art-bounce" style={d(i * 0.15)} cx={cx} cy="141" r="3" fill={PAPER} />
          ))}
        </g>
      )}

      {id === "ppe-fall-detection" && (
        <g>
          <path d="M66 52 a14 14 0 0 1 28 0 z" fill={PAPER} />
          <circle cx="80" cy="60" r="10" fill={INK} />
          <path d="M80 72 L80 118 M80 84 L62 102 M80 84 L98 102 M80 118 L66 148 M80 118 L94 148" stroke={INK} strokeWidth="6" strokeLinecap="round" fill="none" />
          <rect className="art-march" x="48" y="36" width="64" height="122" rx="4" fill="none" stroke={PAPER} strokeWidth="2" strokeDasharray="6 4" />
          <rect x="48" y="22" width="58" height="13" fill={PAPER} />
          <text x="52" y="32" fontFamily="monospace" fontSize="8" fill={INK}>helmet 0.97</text>
          <rect className="art-scan" x="0" y="20" width="160" height="2" fill={PAPER} opacity=".7" />
        </g>
      )}

      {id === "orka-ai" && (
        <g>
          {[
            "M40 50 L80 100",
            "M120 50 L80 100",
            "M80 100 L40 150",
            "M80 100 L120 150",
            "M40 50 L120 50",
          ].map((p, i) => (
            <g key={p}>
              <path d={p} stroke={INK} strokeOpacity=".2" strokeWidth="2" />
              <path className="art-march" style={d(i * 0.2)} d={p} stroke={ACCENT} strokeWidth="2" strokeDasharray="3 9" />
            </g>
          ))}
          {[
            [40, 50],
            [120, 50],
            [40, 150],
            [120, 150],
          ].map(([cx, cy]) => (
            <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="9" fill={PAPER} stroke={INK} strokeWidth="2" />
          ))}
          <circle className="art-pulse" cx="80" cy="100" r="13" fill={ACCENT} />
          <circle cx="80" cy="100" r="4" fill={PAPER} />
        </g>
      )}

      {id === "nl-to-sql" && (
        <g fontFamily="monospace" fontSize="11">
          <text x="16" y="36" fill={ACCENT}>SELECT</text>
          <text x="16" y="52" fill={PAPER}>count(*)</text>
          <text x="16" y="68" fill={PAPER} opacity=".6">FROM visits</text>
          <rect className="art-blink" x="88" y="59" width="6" height="11" fill={PAPER} />
          {[40, 70, 55, 90, 75].map((h, i) => (
            <rect
              key={i}
              className="art-grow"
              style={d(i * 0.18)}
              x={18 + i * 26}
              y={176 - h}
              width="18"
              height={h}
              rx="2"
              fill={i === 3 ? ACCENT : PAPER}
              opacity={i === 3 ? 1 : 0.85}
            />
          ))}
        </g>
      )}

      {id === "blinqtrack" && (
        <g>
          <g className="art-spin">
            <circle cx="80" cy="92" r="44" fill="none" stroke={INK} strokeOpacity=".15" strokeWidth="16" />
            <circle cx="80" cy="92" r="44" fill="none" stroke={INK} strokeWidth="16" strokeDasharray="120 157" />
            <circle cx="80" cy="92" r="44" fill="none" stroke={ACCENT} strokeWidth="16" strokeDasharray="60 217" strokeDashoffset="-124" />
          </g>
          <g className="art-bounce-lg">
            <circle cx="80" cy="92" r="17" fill={PAPER} stroke={INK} strokeWidth="2" />
            <text x="80" y="98" textAnchor="middle" fontSize="16" fontFamily="serif" fill={INK}>₹</text>
          </g>
          <rect x="30" y="160" width="100" height="6" rx="3" fill={INK} opacity=".15" />
          <rect className="art-grow-x" x="30" y="160" width="70" height="6" rx="3" fill={INK} />
        </g>
      )}

      {id === "elderease" && (
        <g>
          <path
            className="art-pulse"
            d="M80 128 C44 102 34 76 56 64 C68 58 78 64 80 74 C82 64 92 58 104 64 C126 76 116 102 80 128 Z"
            fill={PAPER}
          />
          <polyline
            className="art-draw"
            points="8,166 52,166 62,146 72,184 84,152 94,166 152,166"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinejoin="round"
            strokeDasharray="220"
          />
        </g>
      )}
    </svg>
  );
}
