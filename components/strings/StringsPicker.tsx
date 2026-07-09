'use client';

import { useMemo, useState } from 'react';
import { LoHint } from '@/components/LoHint';

export type LuaStringItem = {
  id: string;
  title: string;
  code: string;
  description: string;
  loHint: string;
};

const items: LuaStringItem[] = [
  {
    id: 'print',
    title: 'Debug Print',
    code: 'print("[LuaLab] ", message)',
    description: 'Untuk menampilkan informasi ke Output/console.',
    loHint: 'Kamu bisa ganti `message` jadi variabel/string kamu.'
  },
  {
    id: 'wait',
    title: 'Task.wait',
    code: 'task.wait(1)',
    description: 'Menunggu selama jumlah detik (bersifat non-blocking).',
    loHint: 'Cocok untuk delay sebelum menjalankan logika berikutnya.'
  },
  {
    id: 'connect',
    title: 'Event Connect',
    code: 'button.MouseButton1Click:Connect(function()\n  -- code here\nend)',
    description: 'Meng-handle event saat tombol diklik.',
    loHint: 'Pastikan `button` adalah Instance yang valid.'
  },
  {
    id: 'local-variables',
    title: 'Local Variables',
    code: 'local speed = 16\nlocal isEnabled = true',
    description: 'Contoh deklarasi variabel lokal.',
    loHint: 'Gunakan `local` kalau variabel hanya dipakai di scope itu.'
  },
  {
    id: 'strings-template',
    title: 'String Format (..)',
    code: 'local text = "HP: " .. tostring(hp)',
    description: 'Gabungkan string dengan operator `..`.',
    loHint: 'Butuh `tostring` untuk gabungkan angka ke string.'
  },
  {
    id: 'if-template',
    title: 'If Template',
    code: 'if hp > 0 then\n  print("Alive")\nelse\n  print("Dead")\nend',
    description: 'Template kondisi if-else sederhana.',
    loHint: 'Selalu pastikan kurung dan `end` benar.'
  }
];

export function StringsPicker({ onPick }: { onPick: (code: string) => void }) {
  const [selected, setSelected] = useState(items[0]);

  const preview = useMemo(() => selected.code, [selected]);

  return (
    <div className="grid gap-4">
      <div className="grid gap-2">
        <div className="text-sm font-semibold text-slate-800">Pilih string pelengkap</div>
        <select
          value={selected.id}
          onChange={(e) => {
            const next = items.find((i) => i.id === e.target.value);
            if (next) setSelected(next);
          }}
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20"
        >
          {items.map((i) => (
            <option key={i.id} value={i.id}>
              {i.title}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900">{selected.title}</div>
            <div className="mt-1 text-sm text-slate-600">{selected.description}</div>
          </div>
          <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700">Lua</span>
        </div>

        <div className="mt-4 overflow-hidden rounded-xl border border-slate-200">
          <div className="bg-slate-950 px-3 py-2 text-xs font-semibold text-white/90">Preview</div>
          <pre className="whitespace-pre-wrap break-words bg-slate-950 p-3 text-sm text-white/90">{preview}</pre>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <LoHint value={selected.loHint}>
            <button
              type="button"
              className="w-full rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 sm:w-auto"
              onClick={() => onPick(selected.code)}
            >
              Pakai di Editor
            </button>
          </LoHint>

          <button
            type="button"
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300 sm:w-auto"
            onClick={async () => {
              await navigator.clipboard.writeText(selected.code);
            }}
          >
            Copy
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-brand-500/5 p-4 text-sm text-slate-700">
        <b>Saran:</b> Setelah memasukkan ke editor, klik <b>Submit ke AI</b> untuk cek logika & style.
      </div>
    </div>
  );
}

