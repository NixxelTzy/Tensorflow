'use client';

import { useEffect, useState } from 'react';

function MiniDiagram({ outputVariables }: { outputVariables: Record<string, any> }) {
  const entries = Object.entries(outputVariables ?? {});
  if (!entries.length) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
        Belum ada output untuk divisualisasikan.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="text-sm font-semibold text-slate-900">Diagram Sederhana</div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {entries.slice(0, 10).map(([k, v]) => (
          <div key={k} className="rounded-xl bg-brand-500/5 p-3">
            <div className="text-xs font-semibold text-brand-800">{k}</div>
            <div className="mt-1 truncate text-sm text-slate-700">{typeof v === 'string' ? v : JSON.stringify(v)}</div>
          </div>
        ))}
      </div>
      {entries.length > 10 ? (
        <div className="mt-3 text-xs text-slate-500">Tampilan dibatasi 10 item pertama.</div>
      ) : null}
    </div>
  );
}

export default function VisualizePage() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const raw = localStorage.getItem('luai_last_result');
    if (raw) {
      try {
        setResult(JSON.parse(raw));
      } catch {
        setResult(null);
      }
    }
  }, []);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Visualisasi Output</h1>
        <p className="mt-2 text-sm text-slate-700">Ringkasan dari hasil validasi AI pada halaman Coding.</p>
      </div>

      {!result ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
          Belum ada data. Buka halaman <b>Belajar & Coding</b>, lalu Submit ke AI.
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-4">
            <MiniDiagram outputVariables={result?.outputVariables ?? {}} />

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Log (AI)</div>
              <pre className="mt-3 max-h-96 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-800">
                {JSON.stringify(result?.log ?? result, null, 2)}
              </pre>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Ringkas</div>
              <div className="mt-3 space-y-2 text-sm text-slate-700">
                <div>
                  <span className="font-semibold">Status:</span> {result?.status ?? '-'}
                </div>
                <div>
                  <span className="font-semibold">Score:</span> {result?.score ?? '-'}
                </div>
                <div>
                  <span className="font-semibold">Title:</span> {result?.title ?? '-'}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-semibold text-slate-900">Feedback</div>
              <div className="mt-3 text-sm text-slate-700">{result?.feedback ?? '-'}</div>
              {Array.isArray(result?.tips) && result.tips.length ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {result.tips.map((t: string, idx: number) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

