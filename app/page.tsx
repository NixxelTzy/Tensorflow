import Link from 'next/link';
import { HeroCard } from '@/components/HeroCard';

export default function HomePage() {
  return (
    <div className="grid gap-6">
      <HeroCard />

      <section className="grid gap-4 md:grid-cols-3">
        <Link
          href="/strings"
          className="group rounded-2xl border border-brand-500/20 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500/35"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-700 group-hover:bg-brand-500/15">
              <span className="text-lg">🧩</span>
            </div>
            <div>
              <h2 className="text-base font-semibold">Library Strings</h2>
              <p className="text-sm text-slate-600">Pilih string pelengkap untuk mempercepat scripting.</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            Ada tooltip <span className="font-medium">lo</span> kecil transparan.
          </p>
        </Link>

        <Link
          href="/learn"
          className="group rounded-2xl border border-brand-500/20 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500/35"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-700 group-hover:bg-brand-500/15">
              <span className="text-lg">⌨️</span>
            </div>
            <div>
              <h2 className="text-base font-semibold">Belajar & Coding</h2>
              <p className="text-sm text-slate-600">Editor kode dengan kotak, Run/Submit, dan log.</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">AI memvalidasi hasil dan menampilkan output.</p>
        </Link>

        <Link
          href="/visualize"
          className="group rounded-2xl border border-brand-500/20 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-500/35"
        >
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-brand-500/10 text-brand-700 group-hover:bg-brand-500/15">
              <span className="text-lg">📊</span>
            </div>
            <div>
              <h2 className="text-base font-semibold">Visualisasi Output</h2>
              <p className="text-sm text-slate-600">Lihat log, hasil variabel, dan diagram sederhana.</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-slate-500">Biar makin gampang memahami alur.</p>
        </Link>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-slate-900">Cara penggunaan cepat</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-slate-700">
          <li>Pilih string pelengkap di menu <b>Strings</b>.</li>
          <li>Masuk ke <b>Belajar & Coding</b>, tulis/ubah kode Lua.</li>
          <li>Klik <b>Submit ke AI</b>. Sistem akan menampilkan log, hasil, dan saran perbaikan.</li>
          <li>Buka <b>Visualisasi Output</b> untuk melihat ringkasan hasilnya.</li>
        </ol>
      </section>
    </div>
  );
}

