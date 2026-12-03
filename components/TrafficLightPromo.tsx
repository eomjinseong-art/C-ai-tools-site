const UTM = "utm_source=nadoo-ai&utm_medium=promo&utm_campaign=traffic-light";

const withUtm = (href: string) => `${href}${href.includes("?") ? "&" : "?"}${UTM}`;

const CAR_URL = withUtm("https://nadoo-traffic-car.vercel.app");

const TOPICS: { href: string; label: string; primary?: boolean }[] = [
  { href: withUtm("https://nadoo-traffic-car.vercel.app"), label: "자동차", primary: true },
  { href: withUtm("https://nadoo-traffic-ai.vercel.app"), label: "AI툴" },
  { href: withUtm("https://nadoo-traffic-realestate.vercel.app"), label: "부동산" },
  { href: withUtm("https://nadoo-traffic-coin.vercel.app"), label: "코인" },
  { href: withUtm("https://nadoo-traffic-it.vercel.app"), label: "IT리뷰" },
];

const FEATURES = [
  "2시간마다 자동 수집, AI가 요약",
  "초록은 볼 만, 빨강은 패스",
  "카드 누르면 바로 재생",
  "하루 엄선 50개 · 가입 없이 무료",
];

function Lights({ size = "md" }: { size?: "sm" | "md" }) {
  const dim = size === "sm" ? "h-2.5 w-2.5" : "h-4 w-4 sm:h-5 sm:w-5";
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className={`${dim} rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]`} />
      <span className={`${dim} rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.9)]`} />
      <span className={`${dim} rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.9)]`} />
    </div>
  );
}

export function TrafficLightPromo() {
  return (
    <aside aria-label="나두 유튜브 신호등 추천" className="mb-6">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1220] text-white shadow-lg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 left-1/3 h-40 w-40 rounded-full bg-rose-500/10 blur-3xl"
        />

        <div className="relative flex flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#0b1220]">
              NEW
            </span>
            <Lights size="sm" />
            <span className="text-xs font-medium tracking-wide text-white/70">나두 유튜브 신호등</span>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 max-w-2xl">
              <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">
                유튜브, 보기 전에 신호등부터
              </h2>
              <p className="mt-2 text-sm text-white/75 sm:text-base">
                안 봐도 3초면 볼 영상인지 안다. AI가 요약하고 초록·노랑·빨강으로 나눠 줍니다.
              </p>

              <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-white/90 sm:grid-cols-2">
                {FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col gap-3 lg:w-auto lg:items-end">
              <a
                href={CAR_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center justify-center rounded-full bg-emerald-400 px-5 py-3 text-sm font-bold text-[#0b1220] no-underline shadow-[0_0_24px_rgba(52,211,153,0.35)] transition hover:bg-emerald-300"
              >
                자동차 신호등 열기 →
              </a>
              <div className="flex flex-wrap items-center gap-2">
                {TOPICS.map((topic) =>
                  topic.primary ? (
                    <a
                      key={topic.label}
                      href={topic.href}
                      target="_blank"
                      rel="noopener"
                      className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white no-underline ring-1 ring-white/20 hover:bg-white/25"
                    >
                      {topic.label}
                    </a>
                  ) : (
                    <a
                      key={topic.label}
                      href={topic.href}
                      target="_blank"
                      rel="noopener"
                      className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85 no-underline ring-1 ring-white/15 hover:bg-white/20"
                    >
                      {topic.label}
                    </a>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

