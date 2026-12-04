import type { ProjectVisualType } from '../data/portfolioData';

export function ProjectVisualPreview({
  type,
  accent,
}: {
  type: ProjectVisualType;
  accent: string;
}) {
  if (type === 'vexa') {
    return (
      <div className="preserve-3d relative flex h-full w-full items-center justify-center p-6">
        <div
          style={{ transform: 'translateZ(36px)' }}
          className="w-full max-w-[340px] border border-white/15 bg-[#07090E]/95 p-5 shadow-[0_28px_60px_rgba(0,0,0,0.85)]"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                Live Request
              </div>
              <div className="mt-0.5 font-display text-sm font-semibold text-white">
                Smart Electrical Setup
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 border border-[#2D6BFF]/40 bg-[#2D6BFF]/15 px-2.5 py-1 font-mono text-[10px] uppercase text-[#60A5FA]">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#2D6BFF]" />
              Socket Live
            </span>
          </div>

          <div className="mt-3.5 space-y-2">
            {[
              { pro: 'Arjun K. · Verified', price: '₹1,150', eta: '25 min', win: true },
              { pro: 'Prime Home Tech', price: '₹1,290', eta: '40 min', win: false },
              { pro: 'Ravi Services', price: '₹1,400', eta: 'Today', win: false },
            ].map((bid) => (
              <div
                key={bid.pro}
                style={bid.win ? { transform: 'translateZ(22px)' } : undefined}
                className={`flex items-center justify-between border px-3.5 py-2.5 ${
                  bid.win
                    ? 'border-[#2D6BFF] bg-[#2D6BFF]/15'
                    : 'border-white/8 bg-white/[0.02]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-white">{bid.pro}</div>
                  <div className="font-mono text-[10px] text-white/45">ETA {bid.eta}</div>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold text-white">{bid.price}</span>
                  {bid.win && (
                    <span className="bg-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-[#040406]">
                      Accept
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mobility') {
    return (
      <div className="preserve-3d relative flex h-full w-full flex-col justify-between p-6">
        <div
          style={{ transform: 'translateZ(26px)' }}
          className="flex items-center justify-between"
        >
          <div className="flex items-center gap-1.5">
            {['A', '1', '7', 'L'].map((line, i) => (
              <span
                key={line}
                className="flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] font-bold text-white"
                style={{
                  backgroundColor: ['#2D6BFF', '#EF4444', '#818CF8', '#64748B'][i],
                }}
              >
                {line}
              </span>
            ))}
          </div>
          <span className="border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#38BDF8]">
            NYC Subway Stream
          </span>
        </div>

        <svg
          viewBox="0 0 360 150"
          style={{ transform: 'translateZ(42px)' }}
          className="my-2 w-full overflow-visible"
        >
          <path
            d="M 12 118 C 95 112, 130 40, 215 48 C 275 54, 305 26, 348 22"
            fill="none"
            stroke="#2D6BFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M 12 68 C 88 72, 148 104, 232 94 C 288 88, 318 68, 348 64"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.7"
          />
          {[
            [12, 118],
            [118, 74],
            [215, 48],
            [348, 22],
            [156, 96],
            [268, 86],
          ].map(([cx, cy], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="5.5" fill="#040406" stroke="#ffffff" strokeWidth="2" />
              <circle cx={cx} cy={cy} r="2.2" fill={accent} />
            </g>
          ))}
        </svg>

        <div
          style={{ transform: 'translateZ(26px)' }}
          className="flex items-center justify-between border border-white/10 bg-[#07090E]/90 px-4 py-2.5 font-mono text-[11px]"
        >
          <span className="text-white/55">KAFKA → SPARK → POSTGRES</span>
          <span className="text-[#38BDF8]">AZURE LIVE</span>
        </div>
      </div>
    );
  }

  if (type === 'raksha') {
    return (
      <div className="preserve-3d relative flex h-full w-full items-center justify-center p-6">
        <div className="preserve-3d relative flex h-56 w-56 items-center justify-center">
          <div className="absolute inset-0 animate-pulse rounded-full border border-[#60A5FA]/25" />
          <div className="absolute inset-7 rounded-full border border-[#60A5FA]/40" />
          <div className="absolute inset-14 rounded-full border border-white/25" />

          <div
            style={{ transform: 'translateZ(48px)' }}
            className="relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#2D6BFF] text-white shadow-[0_0_40px_rgba(45,107,255,0.65)]"
          >
            <span className="font-syne text-base font-extrabold tracking-wider">SOS</span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-white/80">
              LIVE
            </span>
          </div>

          <div
            style={{ transform: 'translateZ(30px)' }}
            className="absolute -left-6 top-5 border border-white/20 bg-[#07090E] px-3 py-1 font-mono text-[10px] uppercase text-white"
          >
            Police · 0.6 km
          </div>
          <div
            style={{ transform: 'translateZ(30px)' }}
            className="absolute -right-6 bottom-8 border border-white/20 bg-[#07090E] px-3 py-1 font-mono text-[10px] uppercase text-white"
          >
            Hospital · 1.1 km
          </div>
        </div>
      </div>
    );
  }

  if (type === 'visa') {
    return (
      <div className="preserve-3d relative flex h-full w-full items-center justify-center p-6">
        <div
          style={{ transform: 'translateZ(36px)' }}
          className="w-full max-w-[340px] space-y-3.5 border border-white/15 bg-[#07090E]/95 p-5"
        >
          <div className="flex items-center justify-between font-mono text-[11px]">
            <span className="text-white">DISPUTE #10.4</span>
            <span className="border border-[#818CF8]/40 bg-[#818CF8]/15 px-2 py-0.5 text-[10px] text-[#C7D2FE]">
              LANGGRAPH
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="h-2 bg-[#2D6BFF]" />
            ))}
          </div>
          <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
            7 / 7 Validation Gates Cleared
          </div>

          <div
            style={{ transform: 'translateZ(20px)' }}
            className="border border-white/12 bg-white/[0.03] p-3.5"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#818CF8]">
              ChromaDB Rule Retrieval
            </div>
            <div className="mt-1 text-xs text-white/90">
              Matched Card-Absent Fraud Rule · Decision Dispatched
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'sign') {
    return (
      <div className="preserve-3d relative flex h-full w-full flex-col justify-between p-6">
        <div
          style={{ transform: 'translateZ(24px)' }}
          className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/55"
        >
          <span>21-Node Hand Skeleton</span>
          <span className="text-[#2DD4BF]">30 FPS Vision</span>
        </div>

        <svg
          viewBox="0 0 260 140"
          style={{ transform: 'translateZ(44px)' }}
          className="mx-auto h-36 w-full max-w-[260px]"
        >
          <g stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" opacity="0.9">
            <line x1="130" y1="124" x2="92" y2="88" />
            <line x1="92" y1="88" x2="72" y2="56" />
            <line x1="130" y1="124" x2="110" y2="68" />
            <line x1="110" y1="68" x2="104" y2="26" />
            <line x1="130" y1="124" x2="132" y2="62" />
            <line x1="132" y1="62" x2="134" y2="18" />
            <line x1="130" y1="124" x2="154" y2="68" />
            <line x1="154" y1="68" x2="162" y2="28" />
            <line x1="130" y1="124" x2="172" y2="82" />
            <line x1="172" y1="82" x2="188" y2="48" />
          </g>
          {[
            [130, 124],
            [92, 88],
            [72, 56],
            [110, 68],
            [104, 26],
            [132, 62],
            [134, 18],
            [154, 68],
            [162, 28],
            [172, 82],
            [188, 48],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4" fill="#ffffff" stroke="#2D6BFF" strokeWidth="2" />
          ))}
        </svg>

        <div
          style={{ transform: 'translateZ(26px)' }}
          className="flex items-center justify-between border border-white/12 bg-[#07090E]/90 px-4 py-2.5"
        >
          <span className="font-mono text-xs text-white">&ldquo;Hello, how can I help?&rdquo;</span>
          <div className="flex items-center gap-1">
            {[10, 18, 12, 20, 14].map((h, i) => (
              <span
                key={i}
                className="w-1 bg-[#2DD4BF]"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="preserve-3d relative flex h-full w-full flex-col justify-between p-6">
      <div
        style={{ transform: 'translateZ(24px)' }}
        className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-white/55"
      >
        <span>SPEI-12 Horizon</span>
        <span className="text-white">XGBoost · SARIMA</span>
      </div>

      <svg
        viewBox="0 0 340 140"
        style={{ transform: 'translateZ(40px)' }}
        className="my-2 w-full"
      >
        <path
          d="M 200 68 C 245 40, 285 36, 330 22 L 330 84 C 285 90, 245 86, 200 68 Z"
          fill="rgba(45,107,255,0.22)"
        />
        <path
          d="M 10 96 C 55 62, 95 110, 145 74 C 172 55, 186 72, 200 68"
          fill="none"
          stroke="#94A3B8"
          strokeWidth="2.5"
        />
        <path
          d="M 200 68 C 245 58, 285 56, 330 48"
          fill="none"
          stroke="#2D6BFF"
          strokeWidth="3"
        />
        <line x1="200" y1="16" x2="200" y2="126" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        <circle cx="200" cy="68" r="4.5" fill="#ffffff" stroke="#2D6BFF" strokeWidth="2.5" />
      </svg>

      <div
        style={{ transform: 'translateZ(24px)' }}
        className="flex items-center justify-between border border-white/12 bg-[#07090E]/90 px-4 py-2.5 font-mono text-[11px] text-white/70"
      >
        <span>40+ YR METEOROLOGICAL ETL</span>
        <span className="text-white">FORECAST →</span>
      </div>
    </div>
  );
}
