'use client';

import { useMemo, useState } from 'react';
import { LoInfoNote } from '@/components/LoInfoNote';
import { StringsPicker } from '@/components/strings/StringsPicker';
import { validateLuaWithAI } from '@/lib/validateLua';
import { LuaEditorCard } from '@/components/LuaEditorCard';
import { ValidateResponsePanel } from '@/components/ValidateResponsePanel';

export default function LearnPage() {
  const starterCode = useMemo(
    () =>
      `-- Roblox Lua Lab\n-- Coba ubah kode ini dan submit ke AI.\n\nlocal hp = 100\n\nif hp > 0 then\n  print("Alive")\nelse\n  print("Dead")\nend\n`,
    []
  );

  const [code, setCode] = useState(starterCode);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Belajar & Coding</h1>
          <p className="mt-2 text-sm text-slate-700">Tulis kode Lua, masukkan pola string, lalu kirim ke AI untuk validasi & log.</p>
        </div>
        <LoInfoNote />
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <StringsPicker
            onPick={(picked) => {
              setCode((prev) => {
                const trimmed = prev.trimEnd();
                const next = trimmed + '\n\n' + picked + '\n';
                return next;
              });
            }}
          />
        </div>

        <div className="grid gap-6">
          <LuaEditorCard
            value={code}
            onChange={setCode}
            busy={busy}
            onSubmit={async () => {
              setBusy(true);
              setError(null);
              try {
                const res = await validateLuaWithAI({ code });
                setResult(res);
                // store latest result for visualize page
                localStorage.setItem('luai_last_result', JSON.stringify(res));
              } catch (e: any) {
                setError(e?.message ?? 'Terjadi kesalahan');
              } finally {
                setBusy(false);
              }
            }}
          />

          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
              {error}
            </div>
          ) : null}

          <ValidateResponsePanel result={result} loading={busy} />
        </div>
      </div>
    </div>
  );
}

