export type Stage = {
  id: number;
  title: string;
  category: string;
  description: string;
  learningObjective: string;
  aiPromptHint: string;
};

export const LUA_STAGES: Stage[] = [
  {
    id: 1,
    title: 'Stage 1: Hello, World!',
    category: 'Dasar',
    description: 'Debug Print: pastikan Output muncul.',
    learningObjective:
      'Memahami cara menampilkan teks atau nilai variabel ke konsol output, yang merupakan skill dasar untuk debugging.',
    aiPromptHint: 'Kirim kode yang menggunakan `print()` untuk menampilkan pesan apa pun. Contoh: `print("Hello, Lua!")`',
  },
  {
    id: 2,
    title: 'Stage 2: Menunggu Sesaat',
    category: 'Logika Dasar',
    description: 'Task.wait: membuat jeda dalam eksekusi.',
    learningObjective:
      'Belajar menggunakan `task.wait()` untuk menunda eksekusi baris kode selanjutnya, berguna untuk timing dalam game.',
    aiPromptHint: 'Buat kode yang mencetak pesan, menunggu 1 detik, lalu mencetak pesan lain. Gunakan `task.wait(1)`.',
  },
  {
    id: 3,
    title: 'Stage 3: Simpan Datamu',
    category: 'Variabel',
    description: 'Local Variables: menyimpan informasi.',
    learningObjective: 'Mendeklarasikan variabel lokal untuk menyimpan data seperti angka, teks, atau status (boolean).',
    aiPromptHint: 'Deklarasikan variabel lokal `playerName` dengan nama kamu dan `score` dengan angka, lalu print keduanya.',
  },
  {
    id: 4,
    title: 'Stage 4: Cek Kondisi',
    category: 'Logika Dasar',
    description: 'If-Then-Else: membuat keputusan.',
    learningObjective: 'Menggunakan struktur `if-then-else` untuk menjalankan kode yang berbeda berdasarkan kondisi tertentu.',
    aiPromptHint:
      'Buat variabel `health = 100`. Gunakan `if` untuk mengecek jika `health > 0` maka print "Hidup", jika tidak print "Mati".',
  },
  {
    id: 5,
    title: 'Stage 5: Respon Terhadap Aksi',
    category: 'Events',
    description: 'Event Connect: menangani input pemain.',
    learningObjective: 'Menghubungkan fungsi ke sebuah event, seperti klik mouse, untuk membuat skrip yang interaktif.',
    aiPromptHint:
      'Tulis fungsi yang terhubung ke event `MouseButton1Click` pada sebuah `button`. Di dalam fungsi, print pesan "Tombol diklik!".',
  },
  {
    id: 6,
    title: 'Stage 6: Kumpulan Data',
    category: 'Struktur Data',
    description: 'Tables (Array): mengelola daftar item.',
    learningObjective: 'Menggunakan `table` sebagai array untuk menyimpan dan mengakses kumpulan data secara berurutan.',
    aiPromptHint: 'Buat sebuah table berisi nama-nama item (contoh: `{"pedang", "perisai", "ramuan"}`) dan print item kedua.',
  },
  {
    id: 7,
    title: 'Stage 7: Pengulangan Efisien',
    category: 'Logika Dasar',
    description: 'For Loops: melakukan iterasi.',
    learningObjective:
      'Menggunakan `for` loop untuk mengulang sebuah blok kode beberapa kali atau untuk setiap item dalam sebuah table.',
    aiPromptHint: 'Gunakan `for` loop untuk mencetak angka dari 1 sampai 5.',
  },
  {
    id: 8,
    title: 'Stage 8: Kode yang Bisa Dipakai Ulang',
    category: 'Fungsi',
    description: 'Functions: membungkus logika.',
    learningObjective:
      'Membuat fungsi sendiri untuk membungkus logika yang dapat dipanggil berulang kali dari bagian lain skrip.',
    aiPromptHint:
      'Buat fungsi bernama `sapa(nama)` yang menerima satu argumen nama dan mencetak "Halo, [nama]!". Panggil fungsi tersebut dengan namamu.',
  },
  {
    id: 9,
    title: 'Stage 9: Data Berpasangan',
    category: 'Struktur Data',
    description: 'Tables (Dictionary): menyimpan data key-value.',
    learningObjective: 'Menggunakan `table` sebagai dictionary untuk menyimpan data dalam pasangan `key` dan `value`.',
    aiPromptHint: 'Buat table `player` dengan `name = "John"` dan `level = 10`. Print level dari player tersebut.',
  },
];