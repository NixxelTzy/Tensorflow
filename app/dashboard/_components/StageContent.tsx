'use client';

import { useEffect, useMemo, useState } from 'react';

export function StageContent({
  stageIndex,
  unlockedCount,
  children
}: {
  stageIndex: number;
  unlockedCount: number;
  children: React.ReactNode;
}) {
  const unlocked = unlockedCount >= stageIndex;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const overlay = useMemo(() => {
    if (unlocked) return null;
    return (
      <div className="absolute inset-0 rounded-3xl bg-white/70 backdrop-blur flex items-center justify-center">
        <div className="text-center">
          <div className="text-sm font-semibold text-brand-700">Stage terkunci</div>
          <div className="mt-1 text-xs text-slate-600">
            Selesaikan stage sebelumnya dulu dengan Submit ke AI.
          </div>
        </div>
      </div>
    );
  }, [unlocked]);


  return (
    <div className="relative">
      <div className={mounted ? '' : 'pointer-events-none opacity-60'}>{children}</div>
      {overlay}
    </div>
  );
}
