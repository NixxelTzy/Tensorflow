import Link from 'next/link';

const nav = [
  { href: '/', label: 'Beranda' },
  { href: '/strings', label: 'Strings' },
  { href: '/learn', label: 'Belajar & Coding' },
  { href: '/visualize', label: 'Visualisasi' }
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-500/10 bg-white/85 backdrop-blur">
      <div className="container mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-2xl bg-brand-500/10 text-brand-700">
            <span className="text-xl">🟦</span>
          </div>
          <div>
            <div className="text-sm font-semibold leading-none">Lua Lab</div>
            <div className="text-xs text-slate-600">Roblox Studio Learning</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-brand-500/10 hover:text-brand-700"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="md:hidden">
          <Link
            href="/learn"
            className="rounded-xl bg-brand-500 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600"
          >
            Mulai Coding
          </Link>
        </div>
      </div>
    </header>
  );
}

