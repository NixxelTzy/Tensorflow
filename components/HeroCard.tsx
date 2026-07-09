export function HeroCard() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-white p-6 shadow-sm">
      <div className="absolute -right-24 -top-24 size-64 rounded-full bg-brand-500/15 blur-2xl" />
      <div className="absolute -bottom-28 -left-24 size-64 rounded-full bg-sky-400/10 blur-2xl" />

      <div className="relative grid gap-4 md:grid-cols-[1fr_240px] md:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Belajar Lua untuk Roblox Studio dengan cara yang rapi & interaktif.
          </h1>
          <p className="mt-2 text-sm text-slate-700 md:text-base">
            Ada library string, editor coding dengan kotak, validasi AI (Groq), log & hasil, serta visualisasi output.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-700">
              UI putih-biru
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              Responsif semua device
            </span>
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700">
              Tooltip “lo”
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-brand-50 p-4">
          <div className="text-xs font-semibold text-slate-700">Fokus belajar</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            <li className="flex items-start gap-2">
              <span className="mt-0.5">✅</span>
              <span>Struktur kode & kebiasaan baik</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">✅</span>
              <span>Validasi logika dari AI</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">✅</span>
              <span>Visualisasi variabel</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

