'use client';

import { useMemo } from 'react';

function JsonBlock({ value }: { value: any }) {
  return (
    <pre className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800">
      {JSON.stringify(value, null, 2)}
    </pre>
  );
}

export function ValidateResponsePanel({
  result,
  loading
}: {
  result: any;
  loading: boolean;
}) {
  const has = !!result;

  const summary = useMemo(() => {
    if (!result) return null;
    return {
      status: result?.status ?? 'unknown',
      score: result?.score,
      title: result?.title
    };
  }, [result]);

  return (
    <section className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">Log & Hasil</h2>
          <p className="mt-1 text-sm text-slate-600">Output dari AI: validasi, log, dan rekomendasi.</p>
        </div>

        {loading ? (
          <div className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">Loading...</div>
        ) : null}

        {!loading && has ? (
          <div className="rounded-full border border-brand-500/20 bg-brand-500/5 px-3 py-1 text-xs font-semibold text-brand-700">
            {summary?.status}
          </div>
        ) : null}
      </div>

      {!has ? (
        <div className="rounded-2xl bg-brand-500/5 p-4 text-sm text-slate-700">
          Kirim kode kamu ke AI untuk mendapatkan log & visualisasi.
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
          <div className="grid gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900">Feedback</div>
              <div className="mt-2 text-sm text-slate-700">
                {result?.feedback ?? 'Tidak ada feedback.'}
              </div>

              {Array.isArray(result?.tips) && result.tips.length ? (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                  {result.tips.map((t: string, idx: number) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div>
              <div className="text-sm font-semibold text-slate-900">Log (AI)</div>
              <div className="mt-2">
                <JsonBlock value={result?.log ?? result} />
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900">Ringkas</div>
              <div className="mt-2 space-y-2 text-sm text-slate-700">
                <div>
                  <span className="font-semibold">Title:</span> {result?.title ?? '-'}
                </div>
                <div>
                  <span className="font-semibold">Score:</span> {result?.score ?? '-'}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="text-sm font-semibold text-slate-900">Output Variables</div>
              <div className="mt-2">
                <JsonBlock value={result?.outputVariables ?? {}} />
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

