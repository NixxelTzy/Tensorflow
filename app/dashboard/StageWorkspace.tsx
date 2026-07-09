'use client';

import { useState, useEffect } from 'react';
import { LuaEditorCard } from '@/components/LuaEditorCard';
import { ValidateResponsePanel } from '@/components/ValidateResponsePanel';
import type { Stage } from '@/app/_data/courses/lua';

type StageWorkspaceProps = {
  stage: Stage;
};

export function StageWorkspace({ stage }: StageWorkspaceProps) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    // Atur kode awal saat komponen dimuat atau stage berubah
    setCode(stage.exercise.starterCode);
  }, [stage.exercise.starterCode]);

  const handleSubmit = async () => {
    setBusy(true);
    setResult(null);
    try {
      const response = await fetch('/api/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          // Kirim konteks stage ke AI untuk validasi yang lebih baik
          context: {
            learningObjective: stage.learningObjective,
            exercise: stage.exercise.description,
            rubric: stage.aiRubric,
          },
        }),
      });
      const data = await response.json();
      setResult(data.result);

      // Cek jika AI memberikan status 'pass' atau 'warn' untuk unlock stage selanjutnya
      if (data.result?.status === 'pass' || data.result?.status === 'warn') {
        const raw = localStorage.getItem('luai_stage_unlocked_count');
        const currentUnlocked = raw ? Number(raw) : 1;
        if (stage.id >= currentUnlocked) {
          const next = stage.id + 1;
          localStorage.setItem('luai_stage_unlocked_count', String(next));
          window.dispatchEvent(new Event('luai-stage-unlock'));
        }
      }
    } catch (error) {
      console.error('Validation failed:', error);
      setResult({
        status: 'error',
        feedback: 'Gagal terhubung ke server validasi. Silakan coba lagi.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-6">
      <LuaEditorCard
        value={code}
        onChange={setCode}
        onSubmit={handleSubmit}
        busy={busy}
        title="Workspace Latihan"
        subtitle="Tulis solusi Anda untuk latihan di atas di sini."
      />
      <ValidateResponsePanel result={result} loading={busy} />
    </div>
  );
}