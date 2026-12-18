import { useState } from 'react';
import { Map, TrendingUp } from 'lucide-react';

/**
 * Interactive architectural floor plan for Unit 6 Listening Part 2
 * (Northfields' Shopping Centre — Book p.73, Ex 10)
 */
export function NorthfieldsMapVisual() {
  const [activeZone, setActiveZone] = useState<string | null>(null);

  const zoneClass = (letter: string) =>
    `cursor-pointer transition-all duration-200 ${
      activeZone === letter
        ? 'fill-teal-600/25 stroke-teal-600 dark:fill-teal-400/25 dark:stroke-teal-300'
        : 'fill-amber-50/90 stroke-amber-500/80 hover:fill-amber-100/90 dark:fill-amber-500/15 dark:stroke-amber-400/80 dark:hover:fill-amber-500/25'
    }`;

  return (
    <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs dark:border-white/[0.08] dark:bg-[#181b21]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Map className="h-4 w-4 text-[#1e3a5f] dark:text-teal-400" />
          <h4 className="text-sm font-semibold text-stone-900 dark:text-white">
            Northfields&apos; Shopping Centre — Floor Plan (A–F)
          </h4>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          {activeZone ? `Đang chọn vị trí [${activeZone}]` : 'Nhấn vào ô A–F để đánh dấu khi nghe'}
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 760 390"
          className="h-auto w-full min-w-[540px]"
          role="img"
          aria-label="Northfields Shopping Centre Floor Plan with letters A to F"
        >
          {/* FIRST FLOOR (Top Strip) */}
          <rect
            x="20"
            y="14"
            width="720"
            height="92"
            rx="12"
            className="fill-[#faf8f5] stroke-stone-300 dark:fill-[#14171c] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text
            x="36"
            y="36"
            className="fill-stone-500 text-[11px] font-bold tracking-wider uppercase dark:fill-stone-400"
          >
            FIRST FLOOR
          </text>

          {/* Zone F (Large area on First Floor) */}
          <g onClick={() => setActiveZone((z) => (z === 'F' ? null : 'F'))}>
            <rect x="36" y="46" width="380" height="48" rx="8" strokeWidth="2" className={zoneClass('F')} />
            <text x="226" y="76" textAnchor="middle" className="fill-amber-900 text-[18px] font-bold dark:fill-amber-200">
              F
            </text>
          </g>

          {/* Cafes and Restaurants (Smaller area opposite F) */}
          <rect
            x="456"
            y="46"
            width="264"
            height="48"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="588" y="74" textAnchor="middle" className="fill-stone-700 text-[13px] font-semibold dark:fill-stone-200">
            Cafes &amp; Restaurants (Smaller area)
          </text>

          {/* GROUND FLOOR (Main Box) */}
          <rect
            x="20"
            y="122"
            width="720"
            height="232"
            rx="12"
            className="fill-[#faf8f5] stroke-stone-300 dark:fill-[#14171c] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text
            x="36"
            y="144"
            className="fill-stone-500 text-[11px] font-bold tracking-wider uppercase dark:fill-stone-400"
          >
            GROUND FLOOR
          </text>

          {/* Top Row (Left to Right): [A], Fashions, [E], Cafe + Toilets */}
          <g onClick={() => setActiveZone((z) => (z === 'A' ? null : 'A'))}>
            <rect x="36" y="156" width="160" height="90" rx="8" strokeWidth="2" className={zoneClass('A')} />
            <text x="116" y="198" textAnchor="middle" className="fill-amber-900 text-[20px] font-bold dark:fill-amber-200">
              A
            </text>
            <text x="116" y="218" textAnchor="middle" className="fill-amber-800/80 text-[10px] dark:fill-amber-300/80">
              (2nd biggest)
            </text>
          </g>

          {/* Men's & Women's Fashions */}
          <rect
            x="212"
            y="156"
            width="126"
            height="58"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="275" y="182" textAnchor="middle" className="fill-stone-700 text-[11px] font-semibold dark:fill-stone-200">
            Men&apos;s &amp; Women&apos;s
          </text>
          <text x="275" y="198" textAnchor="middle" className="fill-stone-700 text-[11px] font-semibold dark:fill-stone-200">
            Fashions
          </text>

          {/* Zone E (Between Fashions and Cafe) */}
          <g onClick={() => setActiveZone((z) => (z === 'E' ? null : 'E'))}>
            <rect x="348" y="156" width="74" height="58" rx="8" strokeWidth="2" className={zoneClass('E')} />
            <text x="385" y="191" textAnchor="middle" className="fill-amber-900 text-[18px] font-bold dark:fill-amber-200">
              E
            </text>
          </g>

          {/* Cafe & Toilets */}
          <rect
            x="432"
            y="156"
            width="110"
            height="58"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="487" y="181" textAnchor="middle" className="fill-stone-700 text-[12px] font-semibold dark:fill-stone-200">
            Cafe
          </text>
          <text x="487" y="199" textAnchor="middle" className="fill-stone-500 text-[10px] dark:fill-stone-400">
            + Toilets (same side)
          </text>

          {/* Zone C (BIGGEST shop — last on the right from Car Park) */}
          <g onClick={() => setActiveZone((z) => (z === 'C' ? null : 'C'))}>
            <rect x="560" y="156" width="164" height="82" rx="8" strokeWidth="2" className={zoneClass('C')} />
            <text x="642" y="195" textAnchor="middle" className="fill-amber-900 text-[20px] font-bold dark:fill-amber-200">
              C
            </text>
            <text x="642" y="214" textAnchor="middle" className="fill-amber-800/80 text-[10px] dark:fill-amber-300/80">
              (Biggest · last on right)
            </text>
          </g>

          {/* Bottom-Left Row: Bank, [D] (smallest), Shoes */}
          <rect
            x="36"
            y="282"
            width="92"
            height="54"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="82" y="314" textAnchor="middle" className="fill-stone-700 text-[12px] font-semibold dark:fill-stone-200">
            Bank
          </text>

          <g onClick={() => setActiveZone((z) => (z === 'D' ? null : 'D'))}>
            <rect x="136" y="290" width="52" height="46" rx="8" strokeWidth="2" className={zoneClass('D')} />
            <text x="162" y="319" textAnchor="middle" className="fill-amber-900 text-[16px] font-bold dark:fill-amber-200">
              D
            </text>
          </g>

          <rect
            x="196"
            y="282"
            width="92"
            height="54"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="242" y="314" textAnchor="middle" className="fill-stone-700 text-[12px] font-semibold dark:fill-stone-200">
            Shoes
          </text>

          {/* Right Side Walking from Car Park: Sports Shop -> [B] -> [C] */}
          <g onClick={() => setActiveZone((z) => (z === 'B' ? null : 'B'))}>
            <rect x="588" y="246" width="136" height="42" rx="8" strokeWidth="2" className={zoneClass('B')} />
            <text x="656" y="272" textAnchor="middle" className="fill-amber-900 text-[17px] font-bold dark:fill-amber-200">
              B
            </text>
          </g>

          <rect
            x="588"
            y="296"
            width="136"
            height="42"
            rx="8"
            className="fill-white stroke-stone-300 dark:fill-[#1c2028] dark:stroke-white/15"
            strokeWidth="1.5"
          />
          <text x="656" y="321" textAnchor="middle" className="fill-stone-700 text-[12px] font-semibold dark:fill-stone-200">
            Sports Shop
          </text>

          {/* Center Walkway Hint */}
          <text x="430" y="264" textAnchor="middle" className="fill-stone-400 text-[11px] italic dark:fill-stone-500">
            Central Walkway
          </text>

          {/* Two Entrances at Bottom */}
          <rect x="304" y="344" width="130" height="28" rx="6" className="fill-[#1e3a5f] dark:fill-teal-700" />
          <text x="369" y="362" textAnchor="middle" className="fill-white text-[11px] font-semibold">
            ↑ Bus Station Entrance
          </text>

          <rect x="452" y="344" width="124" height="28" rx="6" className="fill-[#1e3a5f] dark:fill-teal-700" />
          <text x="514" y="362" textAnchor="middle" className="fill-white text-[11px] font-semibold">
            ↑ Car Park Entrance
          </text>
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive IELTS Academic Writing Task 1 Line Graph for Unit 10
 * Ownership of Technology Devices (2010–2025)
 */
const SERIES = [
  {
    key: 'smartphone',
    label: 'Smartphone',
    color: '#2563eb',
    darkColor: '#60a5fa',
    values: [38, 62, 78, 86],
  },
  {
    key: 'laptop',
    label: 'Laptop',
    color: '#0f766e',
    darkColor: '#2dd4bf',
    values: [45, 58, 60, 55],
  },
  {
    key: 'tablet',
    label: 'Tablet',
    color: '#d97706',
    darkColor: '#fbbf24',
    values: [10, 35, 50, 55],
  },
  {
    key: 'smartwatch',
    label: 'Smart watch',
    color: '#e11d48',
    darkColor: '#fb7185',
    values: [0, 5, 20, 35],
  },
] as const;

const YEARS = ['2010', '2015', '2020', '2025'];

export function DeviceOwnershipGraphVisual() {
  const [spotlight, setSpotlight] = useState<string | null>(null);

  const chartLeft = 58;
  const chartRight = 640;
  const chartTop = 28;
  const chartBottom = 268;
  const chartW = chartRight - chartLeft;
  const chartH = chartBottom - chartTop;

  const xPos = (i: number) => chartLeft + (i / (YEARS.length - 1)) * chartW;
  const yPos = (val: number) => chartBottom - (val / 100) * chartH;

  return (
    <div className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-2xs dark:border-white/[0.08] dark:bg-[#181b21]">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-[#1e3a5f] dark:text-teal-400" />
          <h4 className="text-sm font-semibold text-stone-900 dark:text-white">
            Ownership of Technology Devices (2010–2025)
          </h4>
        </div>
        <span className="text-xs text-stone-500 dark:text-stone-400">
          Nhấn vào chú giải để làm nổi bật từng đường
        </span>
      </div>

      {/* Interactive Legend */}
      <div className="mb-3 flex flex-wrap gap-2">
        {SERIES.map((s) => {
          const active = spotlight === s.key;
          return (
            <button
              key={s.key}
              type="button"
              onClick={() => setSpotlight((cur) => (cur === s.key ? null : s.key))}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1 text-xs font-medium transition ${
                active
                  ? 'border-stone-900 bg-stone-900 text-white dark:border-white dark:bg-white dark:text-stone-900'
                  : 'border-stone-200 bg-[#faf8f5] text-stone-700 hover:border-stone-300 dark:border-white/10 dark:bg-[#14171c] dark:text-stone-200'
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 700 315"
          className="h-auto w-full min-w-[480px]"
          role="img"
          aria-label="Line graph showing percentage ownership of Smartphone, Laptop, Tablet, and Smart watch from 2010 to 2025"
        >
          {/* Horizontal gridlines */}
          {[0, 20, 40, 60, 80, 100].map((tick) => {
            const y = yPos(tick);
            return (
              <g key={tick}>
                <line
                  x1={chartLeft}
                  y1={y}
                  x2={chartRight}
                  y2={y}
                  className="stroke-stone-200 dark:stroke-white/10"
                  strokeDasharray={tick === 0 ? undefined : '4 4'}
                />
                <text
                  x={chartLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-stone-500 font-mono text-[11px] dark:fill-stone-400"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          {/* Vertical separator between past (2015) and predicted (2020-2025) */}
          <line
            x1={(xPos(1) + xPos(2)) / 2}
            y1={chartTop}
            x2={(xPos(1) + xPos(2)) / 2}
            y2={chartBottom}
            className="stroke-stone-300 dark:stroke-white/20"
            strokeDasharray="6 4"
          />
          <text
            x={(xPos(0) + xPos(1)) / 2}
            y={18}
            textAnchor="middle"
            className="fill-stone-400 text-[10px] font-semibold uppercase"
          >
            Past (Past Simple)
          </text>
          <text
            x={(xPos(2) + xPos(3)) / 2}
            y={18}
            textAnchor="middle"
            className="fill-stone-400 text-[10px] font-semibold uppercase"
          >
            Predicted (Future will)
          </text>

          {/* X-axis Year Labels */}
          {YEARS.map((yr, idx) => (
            <text
              key={yr}
              x={xPos(idx)}
              y={chartBottom + 24}
              textAnchor="middle"
              className="fill-stone-700 font-mono text-[12px] font-semibold dark:fill-stone-300"
            >
              {yr}
            </text>
          ))}

          {/* Series Lines & Data Points */}
          {SERIES.map((s) => {
            const dimmed = spotlight !== null && spotlight !== s.key;
            const points = s.values.map((v, i) => `${xPos(i)},${yPos(v)}`).join(' ');
            return (
              <g
                key={s.key}
                className="transition-opacity duration-200"
                style={{ opacity: dimmed ? 0.18 : 1 }}
              >
                <polyline
                  fill="none"
                  stroke={s.color}
                  strokeWidth={spotlight === s.key ? 3.5 : 2.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={points}
                />
                {s.values.map((v, i) => {
                  // Offset overlapping 55% labels at 2025 cleanly
                  const labelOffsetY =
                    i === 3 && s.key === 'tablet'
                      ? 16
                      : i === 3 && s.key === 'laptop'
                        ? -10
                        : -10;
                  return (
                    <g key={i}>
                      <circle
                        cx={xPos(i)}
                        cy={yPos(v)}
                        r={spotlight === s.key ? 5 : 4}
                        fill={s.color}
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                      <text
                        x={xPos(i)}
                        y={yPos(v) + labelOffsetY}
                        textAnchor="middle"
                        className="font-mono text-[10.5px] font-semibold"
                        fill={s.color}
                      >
                        {v}%
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
