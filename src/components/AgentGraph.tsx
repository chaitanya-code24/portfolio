/* Animated "query → answer" pipeline used as the About figure. */
const PATH =
  "M120 46 C120 76 62 72 62 104 S120 132 120 162 S182 190 182 222 S120 248 120 272";

const nodes: { x: number; y: number; label: string; side: "l" | "r"; hot?: boolean }[] = [
  { x: 120, y: 46, label: "query", side: "r" },
  { x: 62, y: 104, label: "retrieve", side: "r" },
  { x: 120, y: 162, label: "rerank", side: "l" },
  { x: 182, y: 222, label: "agent / llm", side: "l", hot: true },
  { x: 120, y: 272, label: "answer", side: "r" },
];

export default function AgentGraph() {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden>
      <path d={PATH} fill="none" stroke="var(--paper)" strokeOpacity=".22" strokeWidth="1.5" strokeDasharray="4 5" />
      <path d={PATH} fill="none" stroke="var(--accent)" strokeWidth="2" className="graph-trace" pathLength={1} />

      {[0, 1.6].map((b) => (
        <circle key={b} r="4" fill="var(--accent)">
          <animateMotion dur="3.2s" begin={`${b}s`} repeatCount="indefinite" path={PATH} />
        </circle>
      ))}

      {nodes.map((n) => (
        <g key={n.label}>
          {n.hot && (
            <circle cx={n.x} cy={n.y} r="10" fill="none" stroke="var(--accent)">
              <animate attributeName="r" values="9;22" dur="1.8s" repeatCount="indefinite" />
              <animate attributeName="opacity" values=".8;0" dur="1.8s" repeatCount="indefinite" />
            </circle>
          )}
          <circle
            cx={n.x}
            cy={n.y}
            r={n.hot ? 9 : 6}
            fill={n.hot ? "var(--accent)" : "var(--ink)"}
            stroke="var(--paper)"
            strokeWidth="1.5"
          />
          <text
            x={n.side === "r" ? n.x + 14 : n.x - 14}
            y={n.y + 3.5}
            textAnchor={n.side === "r" ? "start" : "end"}
            fontFamily="var(--font-geist-mono)"
            fontSize="10"
            letterSpacing="1"
            fill="var(--paper)"
            fillOpacity=".75"
          >
            {n.label.toUpperCase()}
          </text>
        </g>
      ))}
    </svg>
  );
}
