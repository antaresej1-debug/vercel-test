export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[360px] flex-col justify-center gap-6 px-5">
      <span className="w-fit rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
        Next.js · Vercel
      </span>
      <h1 className="text-2xl font-bold leading-snug">
        배포 테스트 앱이
        <br />
        잘 떠 있어요 🎉
      </h1>
      <p className="text-sm leading-relaxed text-gray-600">
        <code className="rounded bg-gray-200 px-1">src/app/page.tsx</code>를 고치고
        깃허브에 올리면 Vercel이 자동으로 다시 배포해요.
      </p>
      <a
        href="https://nextjs.org/docs"
        target="_blank"
        rel="noreferrer"
        className="flex h-12 items-center justify-center rounded-xl bg-blue-600 text-[15px] font-semibold text-white active:bg-blue-700"
      >
        Next.js 문서 보기
      </a>
    </main>
  );
}
