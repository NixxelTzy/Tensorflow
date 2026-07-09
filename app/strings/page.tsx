'use client';

import { useState } from 'react';
import { LoInfoNote } from '@/components/LoInfoNote';
import { StringsPicker } from '@/components/strings/StringsPicker';

export default function StringsPage() {
  const [previewCode, setPreviewCode] = useState<string>('');

  return (

    <div className="grid gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Library Strings</h1>
          <p className="mt-2 text-sm text-slate-700">Pilih string/pola code Lua yang sering dipakai di Roblox Studio.</p>
        </div>
        <LoInfoNote />
      </div>

      <StringsPicker
        onPick={() => {
          // On this page we only preview; actual insertion is done via learn page.
        }}
      />

      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <h3 className="text-sm font-semibold">Fungsi & contoh penggunaan</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          <li><b>Debug Print</b>: untuk menampilkan variabel ke Output.</li>
          <li><b>Task.wait</b>: untuk delay sebelum aksi berikutnya.</li>
          <li><b>Event Connect</b>: untuk menangani event input/klik.</li>
          <li><b>Local Variables</b>: untuk menyimpan state yang dipakai di scope itu.</li>
          <li><b>String Format</b>: gabungkan string dan angka dengan <b>..</b>.</li>
          <li><b>If Template</b>: untuk percabangan sederhana.</li>
        </ul>
      </div>
    </div>
  );
}

