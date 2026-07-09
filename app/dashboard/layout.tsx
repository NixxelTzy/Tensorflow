import Link from 'next/link';

export default function LuaCourseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-6">
      <nav>
        <Link href="/learn" className="text-sm font-medium text-slate-500 hover:text-brand-600">
          &larr; Kembali ke Pilihan Kursus
        </Link>
      </nav>
      {children}
    </div>
  );
}