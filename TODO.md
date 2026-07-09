# TODO - Web Next.js Belajar Lua Roblox Studio

## Rencana Implementasi
- [ ] 1) Buat project Next.js dari nol (App Router), termasuk package.json, tsconfig, next.config.
- [ ] 2) Tambahkan styling + UI rapi: Tailwind CSS, komponen layout, tema putih-biru.
- [ ] 3) Buat struktur halaman:
  - [ ] Home/Landing (pengantar singkat)
  - [ ] Library Strings (pemilihan string + tooltip overlay "lo" kecil transparan)
  - [ ] Simulator/Belajar Lua (editor coding dengan kotak, run via API)
  - [ ] Visualisasi hasil (hasil eksekusi/interpretasi + panel log)
  - [ ] Dokumentasi singkat cara penggunaan/fungsi tiap modul
- [ ] 4) Implement fitur "lo" tooltip untuk semua sistem (strings + input coding) dengan komponen UI.
- [ ] 5) Buat backend API route Next.js untuk memvalidasi coding menggunakan Groq.
  - [ ] Endpoint: /api/validate
  - [ ] Mengirim prompt yang menyertakan rubric validasi.
- [ ] 6) Tambahkan visualisasi:
  - [ ] Representasi output dalam bentuk log + diagram sederhana (mis. flow / AST-like atau output variables).
  - [ ] Untuk interpretasi: gunakan parsing sederhana dari output yang diminta AI (JSON).
- [ ] 7) Integrasi groq:
  - [ ] Tambahkan helper client Groq
  - [ ] Buat file .env.example
  - [ ] Buat file .env berdasarkan template.
- [ ] 8) Testing cepat: build + lint (jika ada), dan pastikan UI responsif (mobile/desktop).

