export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <main className="flex flex-col items-center justify-center px-8 py-16 text-center">
        <h1 className="mb-6 text-6xl font-bold leading-tight tracking-wide text-white md:text-7xl lg:text-8xl">
          将棋6段の挑戦
        </h1>
        <p className="mb-12 text-xl text-slate-200 md:text-2xl lg:text-3xl">
          AI × ビジネスで革命を起こす
        </p>
        <button className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 px-8 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-amber-500/50 active:scale-95">
          <span className="relative z-10">ポートフォリオを見る</span>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
        </button>
      </main>
    </div>
  );
}
