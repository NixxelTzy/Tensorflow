'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import type { Stage } from '@/app/dashboard/lua';

export function TreasureMap({ stages, unlockedCount }: { stages: Stage[]; unlockedCount: number }) {
  const totalStages = stages.length;

  const points: (Stage & { done: boolean })[] = useMemo(() => {
    return stages.map((stage) => ({
      ...stage,
      done: unlockedCount >= stage.id,
    }));
  }, [stages, unlockedCount]);

  return (
    <div className="rounded-3xl border border-brand-500/20 bg-gradient-to-b from-white to-brand-50 p-4 shadow-sm sm:p-6">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Peta Belajar Lua</h2>
          <div className="mt-1 text-sm text-slate-600">
            Stage dibuka otomatis saat AI memberi <b>pass</b> atau <b>warn</b>.
          </div>
        </div>
        <div className="shrink-0 rounded-full bg-brand-500/10 px-4 py-1.5 text-sm font-semibold text-brand-700">
          Unlocked: {Math.min(unlockedCount, totalStages)}/{totalStages}
        </div>
      </div>

      <div className="relative mt-8">
        {/* Dotted line background */}
        <div className="absolute inset-x-8 top-5 -z-0 h-0.5 bg-slate-200" />
        <div
          className="absolute inset-x-8 top-5 -z-0 h-0.5 bg-brand-500"
          style={{
            width: `calc(${Math.max(0, unlockedCount - 1)} / ${Math.max(1, totalStages - 1)} * (100% - 4rem))`,
          }}
        />

        {/* Stage points */}
        <div className="relative z-10 flex justify-between">
          {points.map((p) => (
            <Link href={`/dashboard/${p.id}`} key={p.id} className="group relative flex flex-col items-center text-center">
              <div className="relative">
                <div
                  className={[
                    'flex size-10 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300 group-hover:scale-110',
                    p.done ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300 bg-white text-slate-400',
                  ].join(' ')}
                >
                  {p.done ? '✔' : p.id}
                </div>
                {/* Tooltip */}
                <div className="pointer-events-none absolute -top-2 left-1/2 z-20 w-max max-w-xs -translate-x-1/2 -translate-y-full rounded-md bg-slate-800 px-3 py-2 text-center text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="font-bold">{p.title}</div>
                  <div className="mt-1 font-normal">{p.description}</div>
                </div>
              </div>
              <div
                className={[
                  'mt-2 w-20 truncate text-xs font-semibold transition-colors',
                  p.done ? 'text-brand-800' : 'text-slate-500',
                  'group-hover:text-brand-600',
                ].join(' ')}
              >
                {p.title.replace(/Stage \d+: /, '')}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
