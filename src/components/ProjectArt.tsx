import type { ReactNode } from "react";

/** 실제 화면이 없는 프로젝트를 위한 그림. 스크린샷처럼 보이지 않게 단순한 도형만 쓴다. */
const stairs = Array.from({ length: 9 }, (_, i) => i);

const art: Record<string, ReactNode> = {
  stairking: (
    <>
      <rect width="320" height="240" fill="#1b2a5c" />
      {stairs.map((i) => (
        <rect key={i} x={i * 36} y={206 - i * 20} width="37" height={34 + i * 20} fill={i === 5 ? "#ffd15c" : `hsl(225 52% ${30 + i * 3}%)`} />
      ))}
      <path transform="translate(-35 20)" d="M220 74v-22l9 9 8-13 8 13 9-9v22z" fill="#ffd15c" />
    </>
  ),
  "shooter-1941": (
    <>
      <rect width="320" height="240" fill="#142c33" />
      <g transform="translate(24 18) scale(.85)">
        {stairs.map((i) => (
          <circle key={i} cx={160 + Math.round(Math.cos((i * Math.PI) / 8) * 104)} cy={36 + Math.round(Math.sin((i * Math.PI) / 8) * 78)} r="6" fill="#ff8a5c" />
        ))}
        <path d="M160 28l22 14-22 12-22-12z" fill="#ff8a5c" />
        <path d="M157 128h6v34h-6z" fill="#eef4d8" />
        <path d="M160 170l7 18 37 12v9l-37-4-3 14 10 6v5h-28v-5l10-6-3-14-37 4v-9l37-12z" fill="#eef4d8" />
      </g>
    </>
  ),
  "jeongsan-calculator": (
    <>
      <rect width="320" height="240" fill="#12382f" />
      <circle cx="160" cy="120" r="74" fill="#2f8f72" />
      <path d="M160 120V46a74 74 0 0 1 64 111z" fill="#f2f4ee" transform="translate(9 -5)" />
      <path d="M160 120l64 37a74 74 0 0 1-64 37z" fill="#8fd9bd" transform="translate(5 9)" />
    </>
  ),
  gumson95: (
    <>
      <rect width="320" height="240" fill="#2b2f36" />
      {[[70, 150, 1], [134, 150, 1], [198, 150, 1], [102, 92, 1], [166, 92, 1], [134, 34, 0]].map(([x, y, on]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="56" height="50" rx="4" fill={on ? "#d9b98a" : "none"} stroke="#d9b98a" strokeWidth="2" strokeDasharray={on ? undefined : "6 5"} />
          {on ? <path d={`M${x + 22} ${y}h12v18h-12z`} fill="#8b6b40" /> : null}
        </g>
      ))}
    </>
  ),
  "health-coach": (
    <>
      <rect width="320" height="240" fill="#3a1f2c" />
      <circle cx="160" cy="120" r="72" fill="none" stroke="#6b3a50" strokeWidth="18" />
      <circle cx="160" cy="120" r="72" fill="none" stroke="#ff9d8a" strokeWidth="18" strokeLinecap="round" strokeDasharray="300 453" transform="rotate(-90 160 120)" />
      <path d="M124 122h18l10-24 16 46 10-22h18" fill="none" stroke="#fbe9e4" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export default function ProjectArt({ id, icon }: { id: string; icon: string }) {
  if (!art[id]) {
    return (
      <span className="art-icon" aria-hidden="true">
        {icon}
      </span>
    );
  }
  return (
    <svg className="art" viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {art[id]}
    </svg>
  );
}
