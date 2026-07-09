import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { LUA_COURSE_STAGES } from '@/app/dashboard/lua';
import type { CodeExample } from '@/app/dashboard/lua';
import { StageWorkspace } from './StageWorkspace';

const COURSES = { lua: { stages: LUA_COURSE_STAGES } };


type PageProps = {
  params: Promise<{ stageId: string }>;
};

async function getStageParams(params: PageProps['params']) {
  return await params;
}


// Fungsi untuk mendapatkan data, sekarang memanggil notFound jika tidak ada

function getStageData(id: number) {
  const stage = COURSES.lua.stages.find((s) => s.id === id);
  if (!stage) {
    notFound();
  }
  return stage;
}

// Membuat halaman statis untuk setiap stage saat build untuk performa maksimal
export async function generateStaticParams() {
  return COURSES.lua.stages.map((stage) => ({
    stageId: String(stage.id),
  }));
}

// Membuat metadata dinamis untuk SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const resolved = await params;
  const stageId = Number(resolved.stageId);
  const stage = getStageData(stageId);


  return {
    title: `${stage.title} | Belajar Lua`,
    description: stage.learningObjective,
  };
}

function CodeExampleDisplay({ example }: { example: CodeExample }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      <div className="border-b border-slate-200 p-3">
        <h4 className="text-sm font-semibold text-slate-800">{example.title}</h4>
        <p className="mt-1 text-sm text-slate-600">{example.explanation}</p>
      </div>
      <pre className="whitespace-pre-wrap break-words bg-slate-950 p-4 text-sm text-white/90">
        {example.code}
      </pre>
    </div>
  );
}

// Halaman ini sekarang adalah Server Component
export default async function StagePage({ params }: PageProps) {
  const resolved = await params;
  const stageId = Number(resolved.stageId);
  const stage = getStageData(stageId);


  return (
    <div className="grid gap-8">
      {/* Breadcrumbs */}
      <div className="text-sm font-medium text-slate-500">
        <Link href="/learn/lua" className="hover:text-brand-600">
          Dashboard Lua
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-800">{stage.title}</span>
      </div>

      {/* Header */}
      <header className="max-w-3xl">
        <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
          {stage.category}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{stage.title}</h1>
        <p className="mt-4 text-base text-slate-600 sm:text-lg">{stage.learningObjective}</p>
      </header>

      {/* Materi Pembelajaran */}
      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <div className="grid gap-6">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">Konsep Utama</h2>
            <p className="mt-3 whitespace-pre-line text-base leading-7 text-slate-700">{stage.detailedConcept}</p>
          </section>

          <section>
            <h2 className="mb-4 text-xl font-semibold text-slate-900">Contoh Kode</h2>
            <div className="grid gap-4">
              {stage.codeExamples.map((ex, i) => (
                <CodeExampleDisplay key={i} example={ex} />
              ))}
            </div>
          </section>
        </div>

        {/* Workspace */}
        <aside className="sticky top-24 h-min rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">{stage.exercise.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{stage.exercise.description}</p>
          <div className="mt-4 rounded-lg bg-slate-50 p-3 text-xs text-slate-600">
            <span className="font-semibold">Petunjuk AI:</span> {stage.aiPromptHint}
          </div>
        </aside>
      </div>

      {/* Bagian interaktif dipindahkan ke Client Component */}
      <StageWorkspace stage={stage} />
    </div>
  );
}