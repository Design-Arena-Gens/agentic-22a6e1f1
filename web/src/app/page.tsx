import Link from "next/link";

const STARS = [
  { top: "6%", left: "8%", size: "w-1.5 h-1.5", delay: "[animation-delay:0s]" },
  { top: "12%", left: "45%", size: "w-2 h-2", delay: "[animation-delay:1.2s]" },
  { top: "22%", left: "72%", size: "w-1 h-1", delay: "[animation-delay:0.6s]" },
  { top: "30%", left: "18%", size: "w-1 h-1", delay: "[animation-delay:2.4s]" },
  { top: "40%", left: "86%", size: "w-1.5 h-1.5", delay: "[animation-delay:3s]" },
  { top: "55%", left: "60%", size: "w-1 h-1", delay: "[animation-delay:1.8s]" },
  { top: "68%", left: "12%", size: "w-2 h-2", delay: "[animation-delay:2.8s]" },
  { top: "78%", left: "70%", size: "w-1.5 h-1.5", delay: "[animation-delay:0.4s]" },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-[#030417] via-[#111a36] to-[#040510] text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.12),transparent_55%),radial-gradient(circle_at_75%_15%,rgba(82,113,255,0.14),transparent_60%),radial-gradient(circle_at_30%_80%,rgba(27,78,191,0.2),transparent_65%)]" />

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pb-24 pt-20 md:px-12 lg:px-20">
        <header className="flex flex-col-reverse items-center gap-16 lg:flex-row lg:items-start lg:gap-24">
          <div className="flex-1 text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-slate-200 backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-300" />
              Nightfall Chronicles
            </span>
            <h1 className="mt-8 text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
              Cat on Hill
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-200 md:text-lg">
              High above the sleepy valley, a curious cat keeps watch atop a moonlit hill. This vignette captures the hush between twilight and dawn—a moment painted with stardust, soft grass, and the promise of adventure.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 text-sm font-medium lg:justify-start">
              <Link
                href="#story"
                className="rounded-full bg-emerald-400 px-6 py-3 text-slate-900 transition hover:bg-emerald-300"
              >
                Read the short tale
              </Link>
              <Link
                href="#scene"
                className="rounded-full border border-white/30 px-6 py-3 text-white transition hover:border-emerald-300 hover:text-emerald-200"
              >
                Explore the scene
              </Link>
            </div>
          </div>

          <div id="scene" className="relative flex flex-1 items-center justify-center">
            <div className="relative h-[380px] w-full max-w-[540px] overflow-hidden rounded-[48px] border border-white/10 bg-gradient-to-b from-[#141b3b] via-[#0d1228] to-[#020306] p-8 shadow-[0_40px_120px_rgba(6,16,45,0.55)]">
              <div className="absolute inset-0 rounded-[44px] border border-white/5" />
              <div className="absolute inset-x-0 bottom-10 mx-auto h-[240px] w-[240px] rounded-full bg-[#f4f7ff]/30 blur-3xl" />
              <svg
                viewBox="0 0 600 400"
                role="img"
                aria-labelledby="cat-scene"
                className="relative z-10 h-full w-full"
              >
                <title id="cat-scene">Silhouette of a cat sitting on a hill under a moonlit sky</title>
                <defs>
                  <linearGradient id="hillGradient" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#1c2b54" />
                    <stop offset="100%" stopColor="#05070f" />
                  </linearGradient>
                  <radialGradient id="moonGlow" cx="50%" cy="50%" r="65%">
                    <stop offset="40%" stopColor="#fefae0" stopOpacity="1" />
                    <stop offset="100%" stopColor="#f1f5f9" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="600" height="400" fill="transparent" />
                <circle cx="140" cy="110" r="60" fill="url(#moonGlow)" />
                <circle cx="140" cy="110" r="52" fill="#fefae0" />
                <path
                  d="M0 280 Q140 220 240 280 T520 280 T600 320 V400 H0 Z"
                  fill="url(#hillGradient)"
                />
                <path
                  d="M360 240 Q400 220 440 240 T520 250 L520 400 L320 400 L320 245 Z"
                  fill="#050911"
                  opacity="0.85"
                />
                <g className="origin-bottom animate-sway-slow" transform="translate(380 110)">
                  <ellipse cx="100" cy="200" rx="70" ry="80" fill="#0c121f" />
                  <circle cx="155" cy="128" r="36" fill="#0c121f" />
                  <path
                    d="M140 165 Q160 140 182 152 Q188 130 170 118 Q175 98 192 96 Q180 74 158 80 Q150 64 130 70 Q120 48 96 60 Q110 90 102 106 Q88 104 80 120 Q96 132 104 154 Q118 176 110 190"
                    fill="#0c121f"
                  />
                  <path
                    d="M70 240 Q20 250 12 310 Q50 300 90 290 Z"
                    fill="#0c121f"
                  />
                  <path
                    d="M160 190 Q210 200 228 250 Q206 246 186 236 Q172 252 188 272 Q154 268 142 226"
                    fill="#0c121f"
                  />
                  <circle cx="168" cy="118" r="6" fill="#fefae0" />
                  <circle cx="185" cy="121" r="6" fill="#fefae0" />
                </g>
                <path
                  d="M90 250 Q110 220 140 230 T198 240 Q236 238 256 210 Q280 200 300 210"
                  stroke="#2d3c6b"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.6"
                  className="animate-draw"
                />
              </svg>
            </div>
          </div>
        </header>

        <section className="relative mt-24 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <article id="story" className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur">
            <h2 className="text-2xl font-semibold text-white">The Midnight Watcher</h2>
            <p className="mt-6 leading-relaxed text-slate-200">
              When the village lights dim and windows flicker shut, a lone cat slips through the sleepy grass. She scales the hillside with practiced patience, paws hardly troubling the dew. From this quiet perch she listens—ears tuned to cricket songs, eyes reflecting the moon.
            </p>
            <p className="mt-4 leading-relaxed text-slate-200">
              Below, chimneys sigh and rivers whisper, carrying stories she keeps for dawn. The hill is her observatory, the night her companion. Every rustle is a secret, every star a promise that morning will arrive on schedule. Until then, she waits, guardian of all the small things that dream.
            </p>
          </article>

          <aside className="flex flex-col gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h3 className="text-lg font-semibold text-white">Scene Notes</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-200/80">
                <li>North-facing hill, washed in lunar blue.</li>
                <li>Soft coastal wind curling the grass.</li>
                <li>Constellation of distant village lanterns.</li>
                <li>Cat named Lyra—ever curious, ever calm.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-emerald-300/30 bg-emerald-400/10 p-8 text-sm text-emerald-100">
              <h3 className="text-lg font-semibold text-emerald-200">Listen Closely</h3>
              <p className="mt-4 leading-relaxed">
                Lean in. A hush of distant waves, a sleepy hoot, a heartbeat of paws on moss. The hill hums with secrets only night wanderers hear.
              </p>
            </div>
          </aside>
        </section>
      </main>

      <footer className="relative border-t border-white/10 bg-black/40 py-8 text-center text-xs text-slate-400">
        Crafted under the midnight sky — Cat on Hill
      </footer>

      {STARS.map((star, index) => (
        <span
          key={index}
          style={{ top: star.top, left: star.left }}
          className={`pointer-events-none absolute rounded-full bg-white/90 shadow-[0_0_12px_rgba(255,255,255,0.5)] ${star.size} animate-twinkle ${star.delay}`}
        />
      ))}
    </div>
  );
}
