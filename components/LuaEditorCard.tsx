'use client';

import { LoHint } from '@/components/LoHint';
import { useState } from 'react';
import Editor from '@monaco-editor/react';

export function LuaEditorCard({
  value,
  onChange,
  onSubmit,
  busy,
  title,
  subtitle,
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  busy: boolean;
  title?: string;
  subtitle?: string;
}) {
  const [copyText, setCopyText] = useState('Copy');

  function handleEditorDidMount(editor: any, monaco: any) {
    // Menambahkan shortcut Ctrl/Cmd + Enter untuk submit
    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.Enter, () => {
      if (!busy) onSubmit();
    });
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-slate-900">{title ?? 'Editor Kode Lua'}</h2>
          <p className="mt-1 text-sm text-slate-600">
            {subtitle ?? 'Kotak editor untuk belajar mandiri. Kirim ke AI untuk validasi.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <LoHint value="Sistem akan memvalidasi struktur & memberi feedback logika serta output yang diharapkan.">
            <button
              type="button"
              disabled={busy}
              onClick={onSubmit}
              className="rounded-xl bg-brand-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {busy ? 'Memvalidasi...' : 'Submit ke AI'}
            </button>
          </LoHint>
          <button
            type="button"
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-slate-300"
            onClick={() => {
              navigator.clipboard.writeText(value);
              setCopyText('Copied!');
              setTimeout(() => setCopyText('Copy'), 2000);
            }}
          >
            {copyText}
          </button>
        </div>
      </div>

      <div className="mt-4 h-[400px] overflow-hidden rounded-2xl border border-slate-200">
        <Editor
          height="100%"
          language="lua"
          theme="vs-dark"
          value={value}
          onChange={(v) => onChange(v || '')}
          onMount={handleEditorDidMount}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            contextmenu: false,
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            readOnly: busy,
          }}
        />
      </div>

      <div className="mt-3 text-xs text-slate-500">
        Catatan: AI akan mencoba membaca maksud kode dan menghasilkan format JSON berisi log & output yang diharapkan.
      </div>
    </section>
  );
}
