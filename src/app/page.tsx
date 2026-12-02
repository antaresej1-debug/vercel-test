type IconProps = { className?: string };

const BellIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className={className}>
    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" strokeLinecap="round" />
  </svg>
);

const ChevronIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className}>
    <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const quickMenus = [
  { emoji: "📶", label: "인터넷" },
  { emoji: "📱", label: "휴대폰" },
  { emoji: "🧺", label: "렌탈" },
  { emoji: "📺", label: "TV" },
];

const items = [
  { title: "인터넷 + TV 결합", desc: "월 요금 비교하고 사은품까지", tag: "인기" },
  { title: "알뜰폰 요금제", desc: "내 사용량에 맞는 요금제 찾기", tag: "신규" },
  { title: "정수기 렌탈", desc: "브랜드별 월 렌탈료 한눈에", tag: "" },
];

export default function Home() {
  return (
    <div className="mx-auto min-h-dvh max-w-[360px] bg-white pb-10">
      {/* 헤더 */}
      <header className="sticky top-0 z-10 flex h-14 items-center justify-between bg-white px-5">
        <span className="text-lg font-extrabold tracking-tight">vercel-test</span>
        <button aria-label="알림" className="relative text-gray-800">
          <BellIcon className="size-6" />
          <span className="absolute right-0.5 top-0.5 size-1.5 rounded-full bg-red-500" />
        </button>
      </header>

      {/* 메인 배너 */}
      <section className="px-5 pt-2">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-500 p-5 text-white">
          <p className="text-xs font-medium opacity-80">이번 달 혜택</p>
          <h1 className="mt-1 text-xl font-bold leading-snug">
            통신비, 비교만 해도
            <br />
            평균 3만 원 아껴요
          </h1>
          <button className="mt-4 h-10 rounded-lg bg-white px-4 text-sm font-semibold text-blue-600 active:bg-blue-50">
            내 요금 진단하기
          </button>
        </div>
      </section>

      {/* 퀵메뉴 */}
      <section className="grid grid-cols-4 gap-2 px-5 pt-6">
        {quickMenus.map((m) => (
          <button key={m.label} className="flex flex-col items-center gap-1.5 rounded-xl py-2 active:bg-gray-100">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gray-100 text-2xl">
              {m.emoji}
            </span>
            <span className="text-[13px] font-medium text-gray-700">{m.label}</span>
          </button>
        ))}
      </section>

      <div className="mt-6 h-2 bg-gray-100" />

      {/* 추천 리스트 */}
      <section className="px-5 pt-6">
        <h2 className="text-base font-bold">지금 많이 보는 상품</h2>
        <ul className="mt-3 divide-y divide-gray-100">
          {items.map((it) => (
            <li key={it.title}>
              <button className="flex w-full items-center gap-3 py-4 text-left active:bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[15px] font-semibold">{it.title}</span>
                    {it.tag && (
                      <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-semibold text-blue-600">
                        {it.tag}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[13px] text-gray-500">{it.desc}</p>
                </div>
                <ChevronIcon className="size-5 text-gray-400" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
