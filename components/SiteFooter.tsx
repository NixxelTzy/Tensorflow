export function SiteFooter() {
  return (
    <footer className="border-t border-brand-500/10 bg-white/60">
      <div className="container mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 md:flex-row md:items-center md:justify-between">
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Lua Lab • Made for Roblox Studio learners.</div>
        <div className="text-xs text-slate-500">Tip: taruh GROQ_API_KEY di file .env untuk fitur AI.</div>
      </div>
    </footer>
  );
}

