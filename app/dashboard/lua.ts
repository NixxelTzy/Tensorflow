export type CodeExample = {
  title: string;
  code: string;
  explanation:string;
};

export type Stage = {
  id: number;
  title: string;
  category: string;
  description: string;
  learningObjective: string;
  aiPromptHint: string;
  aiRubric: {
    mustHaves: string[];
    shouldHaves: string[];
    commonPitfalls: string[];
  };
  // Bidang baru yang sangat detail untuk halaman materi
  detailedConcept: string;
  codeExamples: CodeExample[];
  exercise: {
    title: string;
    description: string;
    starterCode: string;
  };
};

export const LUA_COURSE_METADATA = {
  id: 'lua',
  title: 'Lua untuk Roblox',
  description: 'Pelajari dasar-dasar scripting Lua untuk membuat game di Roblox Studio, dari nol hingga mahir.',
};

export const LUA_COURSE_STAGES: Stage[] = [
  {
    id: 1,
    title: 'Stage 1: Hello, World!',
    category: 'Dasar',
    description: 'Debug Print: pastikan Output muncul.',
    learningObjective:
      'Memahami cara menampilkan teks atau nilai variabel ke konsol output, yang merupakan skill dasar untuk debugging.',
    aiPromptHint: 'Kirim kode yang menggunakan `print()` untuk menampilkan pesan apa pun. Contoh: `print("Hello, Lua!")`',
    detailedConcept:
      'Fungsi `print()` adalah alat paling fundamental dalam scripting. Fungsi ini memungkinkan Anda untuk mengirim pesan, nilai variabel, atau hasil dari sebuah ekspresi ke jendela "Output" di Roblox Studio. Ini sangat penting untuk "debugging", yaitu proses mencari dan memperbaiki kesalahan dalam kode Anda. Dengan melihat output, Anda bisa melacak alur eksekusi program dan memeriksa nilai-nilai variabel pada titik-titik tertentu.',
    aiRubric: {
      mustHaves: ['- Kode harus menggunakan fungsi `print()`.'],
      shouldHaves: [
        '- Mencetak lebih dari satu tipe data (misalnya, string dan number).',
        '- Menggunakan `print()` untuk menampilkan nilai dari sebuah variabel.',
      ],
      commonPitfalls: [
        '- Salah eja `print` menjadi `Print` (Lua bersifat case-sensitive).',
        '- Lupa tanda kurung, misalnya `print "hello"` (tidak valid di Luau).',
      ],
    },
    codeExamples: [
      {
        title: 'Mencetak Teks Sederhana',
        code: 'print("Halo dari skrip pertamaku!")',
        explanation: 'Baris ini akan menampilkan string "Halo dari skrip pertamaku!" di konsol Output.',
      },
      {
        title: 'Mencetak Angka',
        code: 'print(123)',
        explanation: 'Anda juga bisa mencetak tipe data lain seperti angka.',
      },
      {
        title: 'Mencetak Beberapa Nilai',
        code: 'print("Skor pemain:", 100, "Status:", true)',
        explanation:
          '`print` dapat menerima beberapa argumen. Secara default, Lua akan memisahkannya dengan spasi saat dicetak.',
      },
      {
        title: 'Mencetak Isi Variabel',
        code: 'local playerName = "Alex"\nprint("Nama pemain adalah:", playerName)',
        explanation: 'Sangat umum untuk mencetak variabel untuk memeriksa nilainya saat runtime.',
      },
    ],
    exercise: {
      title: 'Latihan: Perkenalan Diri',
      description: 'Tulis sebuah skrip yang menggunakan `print()` untuk menampilkan nama dan umur Anda di konsol Output.',
      starterCode: '-- Tulis kodemu di bawah ini\n',
    },
  },
  {
    id: 2,
    title: 'Stage 2: Menunggu Sesaat',
    category: 'Logika Dasar',
    description: 'Task.wait: membuat jeda dalam eksekusi.',
    learningObjective:
      'Belajar menggunakan `task.wait()` untuk menunda eksekusi baris kode selanjutnya, berguna untuk timing dalam game.',
    aiPromptHint: 'Buat kode yang mencetak pesan, menunggu 1 detik, lalu mencetak pesan lain. Gunakan `task.wait(1)`.',
    detailedConcept:
      '`task.wait(n)` adalah fungsi penting untuk mengontrol alur waktu dalam game. Fungsi ini akan menjeda eksekusi skrip selama `n` detik tanpa membekukan seluruh game (bersifat non-blocking). Ini sangat berguna untuk membuat delay, animasi sederhana, atau cooldown untuk kemampuan pemain. Argumen yang diberikan adalah jumlah detik. Jika tidak ada argumen yang diberikan, `task.wait()` akan menunggu selama waktu frame terpendek yang memungkinkan, yang efektif untuk menyerahkan kontrol kembali ke scheduler Roblox sejenak.',
    aiRubric: {
      mustHaves: [
        '- Kode harus menggunakan fungsi `task.wait(n)` dengan argumen angka.',
        '- Harus ada `print()` sebelum dan sesudah panggilan `task.wait()`.',
      ],
      shouldHaves: ['- Menggunakan `task.wait()` di dalam sebuah loop untuk membuat jeda berulang.'],
      commonPitfalls: [
        '- Menggunakan fungsi `wait()` yang sudah usang, bukan `task.wait()`.',
        '- Menempatkan `task.wait()` di akhir skrip di mana ia tidak memiliki efek yang dapat diamati.',
      ],
    },
    codeExamples: [
      {
        title: 'Jeda 3 Detik',
        code: 'print("Mulai menghitung...")\ntask.wait(3)\nprint("Selesai!")',
        explanation: 'Skrip akan mencetak "Mulai menghitung...", menunggu 3 detik, lalu mencetak "Selesai!".',
      },
      {
        title: 'Efek Berkedip Sederhana',
        code:
          'local part = workspace.Part\n\npart.Transparency = 0\ntask.wait(0.5)\npart.Transparency = 1\ntask.wait(0.5)\npart.Transparency = 0',
        explanation: 'Contoh ini membuat sebuah `Part` menghilang dan muncul kembali dengan jeda setengah detik.',
      },
      {
        title: 'Jeda dalam Loop',
        code: 'for i = 1, 5 do\n  print("Detik ke-" .. i)\n  task.wait(1)\nend',
        explanation: 'Menggunakan `task.wait()` di dalam loop adalah cara umum untuk membuat aksi berulang dengan interval waktu.',
      },
    ],
    exercise: {
      title: 'Latihan: Lampu Lalu Lintas',
      description:
        'Buat urutan pesan di Output yang mensimulasikan lampu lalu lintas. Cetak "Merah", tunggu 3 detik, cetak "Kuning", tunggu 1 detik, lalu cetak "Hijau".',
      starterCode:
        '-- Simulasi lampu lalu lintas\nprint("Merah")\n-- Tambahkan jeda dan print selanjutnya di sini\n',
    },
  },
  {
    id: 3,
    title: 'Stage 3: Simpan Datamu',
    category: 'Variabel',
    description: 'Local Variables: menyimpan informasi.',
    learningObjective: 'Mendeklarasikan variabel lokal untuk menyimpan data seperti angka, teks, atau status (boolean).',
    aiPromptHint: 'Deklarasikan variabel lokal `playerName` dengan nama kamu dan `score` dengan angka, lalu print keduanya.',
    detailedConcept:
      'Variabel adalah "wadah" untuk menyimpan data. Di Lua, praktik terbaik adalah selalu mendeklarasikan variabel dengan kata kunci `local`. Ini membatasi "ruang lingkup" (scope) variabel tersebut hanya pada blok kode di mana ia didefinisikan (misalnya, di dalam satu skrip atau satu fungsi). Menggunakan variabel lokal lebih efisien dan membantu menghindari bug di mana skrip yang berbeda secara tidak sengaja mengubah variabel yang sama. Anda bisa menyimpan berbagai jenis data: `string` (teks), `number` (angka), `boolean` (true/false), dan lainnya.',
    aiRubric: {
      mustHaves: [
        '- Harus mendeklarasikan variabel menggunakan kata kunci `local`.',
        '- Harus mendeklarasikan setidaknya satu variabel string dan satu variabel angka.',
      ],
      shouldHaves: ['- Mengubah nilai variabel setelah dideklarasikan.'],
      commonPitfalls: [
        '- Lupa kata kunci `local`, yang secara tidak sengaja membuat variabel global.',
        '- Menggunakan nama variabel yang diawali dengan angka.',
      ],
    },
    codeExamples: [
      {
        title: 'Deklarasi Variabel Dasar',
        code: 'local playerName = "Zenn"\nlocal health = 100\nlocal isAlive = true',
        explanation: 'Mendeklarasikan tiga variabel lokal dengan tipe data yang berbeda: string, number, dan boolean.',
      },
      {
        title: 'Menggunakan Variabel',
        code: 'local score = 0\nprint("Skor awal:", score)\n\nscore = score + 10\nprint("Skor baru:", score)',
        explanation: 'Nilai variabel dapat diubah (di-assign ulang) setelah dideklarasikan.',
      },
      {
        title: 'Menyimpan Objek Game (Instance)',
        code: 'local player = game.Players.LocalPlayer\nlocal character = player.Character',
        explanation:
          'Variabel sangat sering digunakan untuk menyimpan referensi ke objek-objek di dalam game agar lebih mudah diakses.',
      },
      {
        title: 'Pentingnya `local`',
        code:
          '-- Buruk: variabel global\nleakedVariable = "Bisa diakses dari skrip lain"\n\n-- Baik: variabel lokal\nlocal properVariable = "Hanya ada di skrip ini"',
        explanation:
          'Tanpa `local`, variabel menjadi global. Ini bisa menyebabkan konflik dan bug yang sulit dilacak. Selalu gunakan `local` kecuali Anda punya alasan yang sangat spesifik untuk tidak melakukannya.',
      },
    ],
    exercise: {
      title: 'Latihan: Statistik Karakter',
      description:
        'Buat tiga variabel lokal: `characterName` (string), `mana` (number), dan `canCastSpell` (boolean). Beri nilai awal untuk ketiganya, lalu cetak semua nilai variabel tersebut ke Output.',
      starterCode:
        '-- Deklarasikan variabel statistik karakter di sini\n\n\n-- Cetak nilai variabel di sini\n\n',
    },
  },
  {
    id: 4,
    title: 'Stage 4: Cek Kondisi',
    category: 'Logika Dasar',
    description: 'If-Then-Else: membuat keputusan.',
    learningObjective: 'Menggunakan struktur `if-then-else` untuk menjalankan kode yang berbeda berdasarkan kondisi tertentu.',
    aiPromptHint:
      'Buat variabel `health = 100`. Gunakan `if` untuk mengecek jika `health > 0` maka print "Hidup", jika tidak print "Mati".',
    detailedConcept:
      'Struktur `if-then-end` adalah cara program Anda membuat keputusan. Ia mengevaluasi sebuah kondisi. Jika kondisi tersebut `true` (atau nilai apa pun selain `false` dan `nil`), blok kode setelah `then` akan dieksekusi. Anda bisa menambahkan `else` untuk menjalankan blok kode alternatif jika kondisi awal adalah `false`. Untuk beberapa kondisi, Anda bisa menggunakan `elseif`. Setiap blok `if` harus diakhiri dengan kata kunci `end`.',
    aiRubric: {
      mustHaves: [
        '- Kode harus mengandung struktur `if-then-end`.',
        '- Kondisi di dalam `if` harus berupa perbandingan (misalnya, `health > 0`, `name == "John"`).',
      ],
      shouldHaves: ['- Menggunakan blok `elseif` untuk beberapa kondisi.', '- Menggunakan operator logika `and` atau `or`.'],
      commonPitfalls: [
        '- Menggunakan `=` (assignment) bukan `==` (perbandingan) di dalam kondisi `if`.',
        '- Lupa kata kunci `end` untuk menutup blok `if`.',
      ],
    },
    codeExamples: [
      {
        title: 'Pengecekan Sederhana',
        code: 'local temperature = 30\nif temperature > 25 then\n  print("Cuaca panas!")\nend',
        explanation: 'Pesan hanya akan dicetak jika nilai `temperature` lebih besar dari 25.',
      },
      {
        title: 'Menggunakan If-Else',
        code:
          'local hasKey = false\nif hasKey == true then\n  print("Pintu terbuka.")\nelse\n  print("Pintu terkunci.")\nend',
        explanation:
          'Satu dari dua pesan akan dicetak, tergantung pada nilai boolean dari `hasKey`. Perhatikan penggunaan `==` untuk perbandingan.',
      },
      {
        title: 'Menggunakan If-Elseif-Else',
        code:
          'local score = 85\nif score >= 90 then\n  print("Nilai: A")\nelseif score >= 80 then\n  print("Nilai: B")\nelse\n  print("Perlu belajar lagi.")\nend',
        explanation:
          'Struktur ini memungkinkan pengecekan beberapa kondisi secara berurutan. Hanya blok pertama yang kondisinya terpenuhi yang akan dieksekusi.',
      },
      {
        title: 'Operator Logika `and` dan `or`',
        code:
          'local level = 15\nlocal hasQuestItem = true\n\nif level >= 10 and hasQuestItem == true then\n  print("Anda bisa menyelesaikan quest!")\nend',
        explanation:
          'Operator `and` mengharuskan kedua kondisi benar. Operator `or` hanya memerlukan salah satu kondisi benar.',
      },
    ],
    exercise: {
      title: 'Latihan: Cek Amunisi',
      description:
        'Buat variabel `ammo` dengan nilai 5. Gunakan `if-then-else` untuk mengecek: jika `ammo` lebih besar dari 0, cetak "Bisa menembak!". Jika tidak, cetak "Amunisi habis!".',
      starterCode: 'local ammo = 5\n\n-- Tulis struktur if-then-else Anda di sini\n',
    },
  },
  {
    id: 5,
    title: 'Stage 5: Respon Terhadap Aksi',
    category: 'Events',
    description: 'Event Connect: menangani input pemain.',
    learningObjective: 'Menghubungkan fungsi ke sebuah event, seperti klik mouse, untuk membuat skrip yang interaktif.',
    aiPromptHint:
      'Tulis fungsi yang terhubung ke event `MouseButton1Click` pada sebuah `button`. Di dalam fungsi, print pesan "Tombol diklik!".',
    detailedConcept:
      'Game di Roblox bersifat event-driven. Artinya, banyak hal terjadi sebagai respons terhadap "event" atau kejadian, seperti pemain bergabung, tombol ditekan, atau sebuah part disentuh. Anda bisa membuat skrip Anda "mendengarkan" event-event ini. Caranya adalah dengan menggunakan metode `:Connect()` pada sebuah event dan memberikannya sebuah fungsi. Fungsi ini, yang sering disebut "event handler" atau "listener", akan otomatis dijalankan setiap kali event tersebut terjadi.',
    aiRubric: {
      mustHaves: [
        '- Kode harus menggunakan metode `:Connect()` pada sebuah event (misalnya, `Touched`, `MouseButton1Click`).',
        '- Argumen yang diberikan ke `:Connect()` harus berupa sebuah fungsi.',
      ],
      shouldHaves: [
        '- Menggunakan parameter yang diberikan oleh event (misalnya, `otherPart` dalam `Touched`, atau `player` dalam `PlayerAdded`).',
      ],
      commonPitfalls: ['- Lupa memanggil `:Connect`, misalnya `button.MouseButton1Click(myFunction)` (salah).'],
    },
    codeExamples: [
      {
        title: 'Event Klik pada Button (Fungsi Anonim)',
        code:
          'local button = script.Parent\n\nbutton.MouseButton1Click:Connect(function()\n  print("Tombol telah diklik!")\nend)',
        explanation:
          'Setiap kali `button` (yang diasumsikan sebagai GuiButton) diklik dengan mouse kiri, fungsi anonim di dalamnya akan berjalan dan mencetak pesan.',
      },
      {
        title: 'Event Part Disentuh (dengan Parameter)',
        code:
          'local killPart = workspace.KillPart\n\nkillPart.Touched:Connect(function(otherPart)\n  local character = otherPart.Parent\n  local humanoid = character:FindFirstChild("Humanoid")\n  if humanoid then\n    humanoid.Health = 0\n  end\nend)',
        explanation:
          'Event `Touched` memberikan argumen, yaitu `otherPart` (part yang menyentuh). Kode ini memeriksa apakah part yang menyentuh adalah bagian dari karakter pemain, dan jika ya, akan mengurangi health-nya menjadi 0.',
      },
      {
        title: 'Event dengan Fungsi Bernama',
        code:
          'local function onPlayerAdded(player)\n  print("Selamat datang, " .. player.Name .. "!")\nend\n\ngame.Players.PlayerAdded:Connect(onPlayerAdded)',
        explanation:
          'Menggunakan fungsi bernama membuat kode lebih terorganisir, terutama jika logikanya kompleks atau perlu dipanggil dari tempat lain.',
      },
    ],
    exercise: {
      title: 'Latihan: Tombol Teleport',
      description:
        'Asumsikan ada sebuah `Part` di `workspace` bernama "TeleportButton". Buat skrip yang mendengarkan event `Touched` pada part tersebut. Ketika disentuh, cetak pesan "Teleporting..." ke Output.',
      starterCode:
        '-- Asumsikan part ini ada di Workspace\nlocal teleportButton = workspace.TeleportButton\n\n-- Hubungkan event Touched ke sebuah fungsi di sini\n',
    },
  },
  {
    id: 6,
    title: 'Stage 6: Kumpulan Data',
    category: 'Struktur Data',
    description: 'Tables (Array): mengelola daftar item.',
    learningObjective: 'Menggunakan `table` sebagai array untuk menyimpan dan mengakses kumpulan data secara berurutan.',
    aiPromptHint: 'Buat sebuah table berisi nama-nama item (contoh: `{"pedang", "perisai", "ramuan"}`) dan print item kedua.',
    detailedConcept:
      'Table adalah satu-satunya struktur data serbaguna di Lua. Salah satu kegunaan utamanya adalah sebagai "array" atau "list", yaitu kumpulan nilai yang diindeks secara numerik, dimulai dari 1. Anda mendefinisikan array dengan menempatkan nilai-nilai di dalam kurung kurawal `{}` dan memisahkannya dengan koma. Untuk mengakses elemen, Anda menggunakan kurung siku `[]` dengan nomor indeks di dalamnya.',
    aiRubric: {
      mustHaves: [
        '- Harus membuat sebuah table dengan sintaks `{}` yang berisi beberapa elemen.',
        '- Harus mengakses setidaknya satu elemen dari table menggunakan indeks numerik (misalnya, `myTable[1]`).',
      ],
      shouldHaves: ['- Menggunakan operator `#` untuk mendapatkan panjang table.', '- Menggunakan `table.insert` atau `table.remove`.'],
      commonPitfalls: [
        '- Mencoba mengakses indeks `0`, yang selalu `nil` di Lua.',
        '- Bingung antara koma (`,`) dan titik koma (`;`) sebagai pemisah elemen.',
      ],
    },
    codeExamples: [
      {
        title: 'Membuat dan Mengakses Array',
        code: 'local inventory = {"Pedang", "Perisai", "Ramuan"}\n\nprint(inventory[1]) -- Output: Pedang\nprint(inventory[3]) -- Output: Ramuan',
        explanation: 'Indeks array di Lua dimulai dari 1, bukan 0 seperti di banyak bahasa lain.',
      },
      {
        title: 'Mengetahui Panjang Array',
        code: 'local items = {"Apel", "Pisang", "Ceri"}\nprint("Jumlah item:", #items) -- Output: Jumlah item: 3',
        explanation: 'Operator `#` (pagar) digunakan untuk mendapatkan jumlah elemen dalam sebuah array.',
      },
      {
        title: 'Menambah dan Menghapus Item',
        code:
          'local tasks = {"Cuci piring"}\ntable.insert(tasks, "Sapu lantai") -- Menambah di akhir\ntable.insert(tasks, 1, "Buang sampah") -- Menambah di awal\n\nprint(tasks[1]) -- Output: Buang sampah\n\ntable.remove(tasks, 2) -- Menghapus "Cuci piring"\nprint(#tasks) -- Output: 2',
        explanation: 'Fungsi `table.insert` dan `table.remove` sangat berguna untuk memanipulasi array secara dinamis.',
      },
    ],
    exercise: {
      title: 'Latihan: Daftar Tugas',
      description:
        'Buat sebuah table bernama `todoList` yang berisi tiga tugas (string) yang harus Anda lakukan. Kemudian, cetak tugas kedua dari daftar tersebut ke Output.',
      starterCode: '-- Buat table todoList Anda di sini\n\n\n-- Cetak elemen kedua dari table\n',
    },
  },
  {
    id: 7,
    title: 'Stage 7: Pengulangan Efisien',
    category: 'Logika Dasar',
    description: 'For Loops: melakukan iterasi.',
    learningObjective:
      'Menggunakan `for` loop untuk mengulang sebuah blok kode beberapa kali atau untuk setiap item dalam sebuah table.',
    aiPromptHint: 'Gunakan `for` loop untuk mencetak angka dari 1 sampai 5.',
    detailedConcept:
      'Loop atau perulangan digunakan untuk menjalankan blok kode yang sama berulang kali. Lua memiliki beberapa jenis loop, tetapi yang paling umum adalah `for` loop dan `while` loop.\n1. **Numeric For Loop**: `for i = start, end, step do ... end`. Loop ini mengulang dengan variabel kontrol `i` yang dimulai dari `start`, bertambah hingga mencapai `end`, dengan kenaikan sebesar `step` (jika `step` tidak ada, default-nya 1).\n2. **Generic For Loop (dengan `ipairs` atau `pairs`)**: `for index, value in ipairs(myTable) do ... end`. Loop ini digunakan untuk melakukan iterasi (menelusuri) setiap elemen dalam sebuah table.\n3. **While Loop**: `while [kondisi] do ... end`. Loop ini akan terus berjalan selama kondisi yang diberikan adalah `true`.',
    aiRubric: {
      mustHaves: ['- Kode harus menggunakan salah satu bentuk loop: `for` (numerik atau generik) atau `while`.'],
      shouldHaves: [
        '- Menggunakan `ipairs` untuk iterasi array.',
        '- Menggunakan `for` loop numerik dengan argumen `step` (misalnya, untuk menghitung mundur).',
      ],
      commonPitfalls: [
        '- Membuat `while` loop tak terbatas tanpa `task.wait()` di dalamnya, yang akan menyebabkan crash.',
        '- Lupa kata kunci `do` setelah deklarasi loop.',
      ],
    },
    codeExamples: [
      {
        title: 'Numeric For Loop',
        code: 'for i = 1, 5 do\n  print("Angka:", i)\nend',
        explanation: 'Kode ini akan mencetak "Angka: 1", "Angka: 2", dan seterusnya hingga 5.',
      },
      {
        title: 'Iterasi Array dengan `ipairs`',
        code:
          'local fruits = {"Apel", "Jeruk", "Mangga"}\nfor index, fruitName in ipairs(fruits) do\n  print("Item ke-" .. index .. " adalah " .. fruitName)\nend',
        explanation:
          '`ipairs` (index pairs) sangat ideal untuk iterasi array. Ia menjamin urutan dari 1, 2, 3, ... dan berhenti pada elemen `nil` pertama.',
      },
      {
        title: 'While Loop',
        code:
          'local countdown = 3\nwhile countdown > 0 do\n  print(countdown)\n  countdown = countdown - 1\n  task.wait(1)\nend\nprint("Mulai!")',
        explanation:
          'Loop `while` cocok digunakan ketika jumlah iterasi tidak diketahui, tetapi ada kondisi yang harus dipenuhi untuk berhenti.',
      },
    ],
    exercise: {
      title: 'Latihan: Cetak Inventaris',
      description:
        'Buat sebuah table `inventory` yang berisi beberapa nama item. Gunakan `for` loop dengan `ipairs` untuk mencetak setiap item dalam inventaris ke Output, dengan format "Item: [nama item]".',
      starterCode:
        'local inventory = {"Peta Harta Karun", "Kompas Ajaib", "Sekop"}\n\n-- Gunakan for loop untuk mencetak setiap item di sini\n',
    },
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
    detailedConcept:
      'Fungsi adalah blok kode yang dapat digunakan kembali yang hanya berjalan ketika dipanggil. Anda dapat "membungkus" logika yang kompleks atau berulang ke dalam sebuah fungsi, memberinya nama, dan kemudian memanggilnya kapan pun Anda butuhkan. Fungsi dapat menerima data input melalui "parameter" (atau argumen) dan dapat mengembalikan data output menggunakan kata kunci `return`. Mendefinisikan fungsi membantu mengorganisir kode Anda, membuatnya lebih mudah dibaca, dan mengurangi duplikasi.',
    aiRubric: {
      mustHaves: [
        '- Harus mendefinisikan sebuah fungsi menggunakan sintaks `local function namaFungsi() ... end`.',
        '- Fungsi yang didefinisikan harus dipanggil setidaknya satu kali.',
      ],
      shouldHaves: [
        '- Membuat fungsi yang menerima parameter.',
        '- Membuat fungsi yang mengembalikan nilai menggunakan `return`.',
      ],
      commonPitfalls: ['- Mendefinisikan fungsi tetapi tidak pernah memanggilnya.', '- Memanggil fungsi dengan jumlah argumen yang salah.'],
    },
    codeExamples: [
      {
        title: 'Fungsi Sederhana Tanpa Parameter',
        code: 'local function showMessage()\n  print("Fungsi ini dipanggil!")\nend\n\nshowMessage() -- Memanggil fungsi',
        explanation: 'Mendefinisikan fungsi `showMessage` dan kemudian memanggilnya.',
      },
      {
        title: 'Fungsi dengan Parameter',
        code:
          'local function add(num1, num2)\n  local result = num1 + num2\n  print(result)\nend\n\nadd(5, 3) -- Output: 8',
        explanation: 'Fungsi `add` menerima dua parameter, `num1` dan `num2`, dan menggunakan nilainya di dalam fungsi.',
      },
      {
        title: 'Fungsi yang Mengembalikan Nilai',
        code:
          'local function createFullName(firstName, lastName)\n  return firstName .. " " .. lastName\nend\n\nlocal fullName = createFullName("John", "Doe")\nprint(fullName) -- Output: John Doe',
        explanation:
          'Kata kunci `return` mengirimkan sebuah nilai kembali ke tempat fungsi itu dipanggil. Nilai ini kemudian dapat disimpan dalam variabel.',
      },
      {
        title: 'Mengembalikan Beberapa Nilai',
        code:
          'local function getPlayerStats()\n  return "Zenn", 100, true -- nama, health, isOnline\nend\n\nlocal name, health, isOnline = getPlayerStats()\nprint(name, health, isOnline)',
        explanation: 'Fungsi di Lua dapat mengembalikan lebih dari satu nilai, yang sangat berguna dan efisien.',
      },
    ],
    exercise: {
      title: 'Latihan: Kalkulator Damage',
      description:
        'Buat sebuah fungsi bernama `calculateDamage` yang menerima dua parameter: `attackPower` dan `defense`. Fungsi ini harus mengembalikan nilai `attackPower - defense`. Panggil fungsi tersebut dengan nilai 20 dan 5, lalu cetak hasilnya.',
      starterCode:
        '-- Definisikan fungsi calculateDamage di sini\n\n\n-- Panggil fungsi dan cetak hasilnya di sini\n',
    },
  },
  {
    id: 9,
    title: 'Stage 9: Data Berpasangan',
    category: 'Struktur Data',
    description: 'Tables (Dictionary): menyimpan data key-value.',
    learningObjective: 'Menggunakan `table` sebagai dictionary untuk menyimpan data dalam pasangan `key` dan `value`.',
    aiPromptHint: 'Buat table `player` dengan `name = "John"` dan `level = 10`. Print level dari player tersebut.',
    detailedConcept:
      'Selain sebagai array, `table` juga bisa berfungsi sebagai "dictionary" (atau hash map). Dalam mode ini, Anda menyimpan data dalam pasangan `key` dan `value`. `key` biasanya berupa string yang deskriptif, yang membuatnya lebih mudah dibaca daripada indeks numerik. Ini sangat cocok untuk merepresentasikan objek atau entitas yang memiliki beberapa properti, seperti statistik pemain, konfigurasi, atau data terstruktur lainnya.',
    aiRubric: {
      mustHaves: [
        '- Harus membuat sebuah table dengan pasangan key-value (misalnya, `{ name = "John" }`).',
        '- Harus mengakses setidaknya satu nilai menggunakan key-nya (misalnya, `player.name`).',
      ],
      shouldHaves: [
        '- Menggunakan `pairs` untuk melakukan iterasi pada dictionary.',
        '- Membuat table bersarang (nested table).',
      ],
      commonPitfalls: ['- Menggunakan `ipairs` pada dictionary, yang perilakunya tidak dapat diprediksi.'],
    },
    codeExamples: [
      {
        title: 'Membuat dan Mengakses Dictionary',
        code:
          'local player = {\n  name = "Knight",\n  health = 150,\n  isPoisoned = false\n}\n\nprint(player.name) -- Output: Knight\nprint(player["health"]) -- Output: 150',
        explanation:
          'Anda bisa mengakses nilai menggunakan notasi titik (`.`) jika key adalah string yang valid, atau notasi kurung siku (`[]`) untuk semua jenis key.',
      },
      {
        title: 'Iterasi Dictionary dengan `pairs`',
        code:
          'local config = {volume = 0.8, difficulty = "Hard"}\n\nfor key, value in pairs(config) do\n  print(key .. " = " .. tostring(value))\nend',
        explanation:
          '`pairs` digunakan untuk iterasi pada dictionary. Tidak seperti `ipairs`, urutan iterasinya tidak dijamin.',
      },
      {
        title: 'Nested Tables',
        code:
          'local player = {\n  name = "Mage",\n  stats = {\n    intelligence = 20,\n    strength = 5\n  }\n}\n\nprint(player.stats.intelligence) -- Output: 20',
        explanation: 'Anda bisa menempatkan table di dalam table untuk membuat struktur data yang kompleks dan terorganisir.',
      },
    ],
    exercise: {
      title: 'Latihan: Properti Senjata',
      description:
        'Buat sebuah table dictionary bernama `sword` yang memiliki properti: `name` (string, misal "Excalibur"), `damage` (number, misal 50), dan `rarity` (string, misal "Legendary"). Cetak nilai `damage` dari `sword` tersebut.',
      starterCode: '-- Buat table dictionary sword di sini\n\n\n-- Cetak properti damage dari sword\n',
    },
  },
  // ====================================================================================================
  // TINGKAT MENENGAH
  // ====================================================================================================
  {
    id: 10,
    title: 'Stage 10: ModuleScripts',
    category: 'Menengah',
    description: 'ModuleScripts: mengorganisir kode.',
    learningObjective:
      'Memahami cara menggunakan ModuleScript untuk membuat kode yang dapat digunakan kembali (reusable) dan terorganisir.',
    aiPromptHint:
      'Buat ModuleScript yang mengembalikan sebuah table dengan fungsi `add(a, b)`. Lalu, di skrip lain, `require` module tersebut dan panggil fungsinya.',
    detailedConcept:
      'ModuleScript adalah jenis skrip khusus yang tidak berjalan secara otomatis. Sebaliknya, ia dirancang untuk mengembalikan satu nilai (biasanya sebuah table berisi fungsi atau data) ketika dipanggil oleh skrip lain menggunakan fungsi `require()`. Ini adalah pilar utama untuk pengorganisasian kode dalam proyek Roblox yang besar. Dengan ModuleScript, Anda bisa menghindari duplikasi kode, membuat "pustaka" fungsi sendiri, dan mengelola status game secara terpusat.',
    aiRubric: {
      mustHaves: [
        '- Kode harus mensimulasikan ModuleScript yang mengembalikan sebuah table.',
        '- Kode harus mensimulasikan Script lain yang menggunakan `require()` untuk memuat module.',
        '- Script pemanggil harus menggunakan fungsi atau data dari module yang dimuat.',
      ],
      shouldHaves: ['- Module mengembalikan table yang berisi beberapa fungsi dan/atau data.'],
      commonPitfalls: [
        '- ModuleScript lupa untuk `return` table di akhir.',
        '- Path yang salah saat memanggil `require()`.',
      ],
    },
    codeExamples: [
      {
        title: 'ModuleScript Sederhana (MyModule)',
        code:
          'local MyModule = {}\n\nfunction MyModule.greet(name)\n  return "Halo, " .. name .. "!"\nend\n\nreturn MyModule',
        explanation:
          'Module ini mendefinisikan table `MyModule`, menambahkan fungsi `greet` ke dalamnya, dan mengembalikan table tersebut. File ini harus disimpan sebagai ModuleScript.',
      },
      {
        title: 'Menggunakan Module (Script atau LocalScript)',
        code:
          '-- Asumsikan MyModule berada di ReplicatedStorage\nlocal MyModule = require(game.ReplicatedStorage.MyModule)\n\nlocal message = MyModule.greet("Pemain")\nprint(message) -- Output: Halo, Pemain!',
        explanation:
          'Skrip ini memuat `MyModule` menggunakan `require()`. Nilai yang dikembalikan oleh module (yaitu table) disimpan dalam variabel `MyModule`, dan fungsinya dapat diakses.',
      },
      {
        title: 'Module untuk Konfigurasi',
        code:
          '-- Module bernama "GameConfig"\nlocal Config = {\n  STARTING_GOLD = 100,\n  MAX_LEVEL = 50,\n  GAME_VERSION = "1.2.0"\n}\n\nreturn Config',
        explanation:
          'ModuleScript sangat baik untuk menyimpan data konfigurasi terpusat. Jika Anda perlu mengubah nilai, Anda hanya perlu mengubahnya di satu tempat.',
      },
    ],
    exercise: {
      title: 'Latihan: Modul Kalkulator',
      description:
        'Buat sebuah ModuleScript bernama "Calculator" yang mengembalikan table dengan dua fungsi: `multiply(a, b)` dan `divide(a, b)`. Kemudian, buat Script biasa yang me-`require` modul tersebut dan menggunakan kedua fungsinya untuk mencetak hasil 5 * 10 dan 100 / 4.',
      starterCode:
        '-- Di dalam Script biasa\n-- Ganti path sesuai lokasi ModuleScript Anda\nlocal Calculator = require(game.ReplicatedStorage.Calculator)\n\n-- Panggil fungsi dari modul dan print hasilnya di sini\n',
    },
  },
  {
    id: 11,
    title: 'Stage 11: RemoteEvents',
    category: 'Menengah',
    description: 'Komunikasi Client ke Server.',
    learningObjective: 'Mengimplementasikan komunikasi satu arah dari client ke server dan server ke client menggunakan RemoteEvent.',
    aiPromptHint:
      'Buat RemoteEvent. Dari LocalScript, panggil `:FireServer()`. Di Script server, hubungkan event `.OnServerEvent` untuk menerima sinyal dan print pesan.',
    detailedConcept:
      'Roblox memiliki arsitektur Client-Server. Client (perangkat pemain) tidak dapat mengubah game secara langsung untuk semua orang. Perubahan besar harus dilakukan di Server. `RemoteEvent` adalah jembatan untuk komunikasi ini. \n- **Client ke Server**: `RemoteEvent:FireServer(...)`. Client mengirim sinyal ke server, misalnya "saya menekan tombol ini".\n- **Server ke Client**: `RemoteEvent:FireClient(player, ...)`. Server mengirim sinyal ke satu client spesifik.\n- **Server ke Semua Client**: `RemoteEvent:FireAllClients(...)`. Server mengirim sinyal ke semua client yang terhubung. \n**Penting:** Jangan pernah mempercayai data yang dikirim dari client. Selalu validasi di server!',
    aiRubric: {
      mustHaves: [
        '- Harus menunjukkan penggunaan `RemoteEvent:FireServer()` dari sisi client.',
        '- Harus menunjukkan penggunaan `RemoteEvent.OnServerEvent:Connect()` dari sisi server.',
      ],
      shouldHaves: [
        '- Mengirim argumen bersama dengan `:FireServer()`.',
        '- Server menggunakan argumen `player` yang secara otomatis diterima untuk mengidentifikasi pengirim.',
      ],
      commonPitfalls: ['- Mencoba mengubah Workspace dari LocalScript, yang tidak akan tereplikasi ke pemain lain.'],
    },
    codeExamples: [
      {
        title: 'Client Mengirim Sinyal (LocalScript)',
        code:
          'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal myEvent = ReplicatedStorage.MyEvent\n\nlocal button = script.Parent\n\nbutton.MouseButton1Click:Connect(function()\n  print("Mengirim sinyal ke server...")\n  myEvent:FireServer("Tombol Ditekan")\nend)',
        explanation: 'Ketika tombol UI diklik, LocalScript ini menembakkan `MyEvent` ke server dengan sebuah argumen string.',
      },
      {
        title: 'Server Menerima Sinyal (Script)',
        code:
          'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal myEvent = ReplicatedStorage.MyEvent\n\nmyEvent.OnServerEvent:Connect(function(player, message)\n  print("Menerima sinyal dari client:", player.Name)\n  print("Pesan:", message)\n\n  -- Contoh: Memberi pemain 10 gold\n  -- player.leaderstats.Gold.Value = player.leaderstats.Gold.Value + 10\nend)',
        explanation:
          'Script di server mendengarkan `OnServerEvent`. Argumen pertama selalu `player` yang mengirim sinyal, diikuti oleh argumen lain yang dikirim dari client.',
      },
      {
        title: 'Server Mengirim Sinyal ke Semua Client (Script)',
        code:
          'local myEvent = game.ReplicatedStorage.MyEvent\n\n-- Misalkan setelah 5 detik, ada pengumuman\ntask.wait(5)\nmyEvent:FireAllClients("Pengumuman penting dari server!")',
        explanation: 'Server menggunakan `:FireAllClients()` untuk mengirim pesan ke semua pemain.',
      },
    ],
    exercise: {
      title: 'Latihan: Part Berubah Warna',
      description:
        'Buat sebuah `Part` di Workspace dan sebuah `RemoteEvent` di ReplicatedStorage. Buat `LocalScript` yang menembakkan event ketika pemain mengklik part tersebut. Buat `Script` di server yang mendengarkan event itu dan mengubah warna part menjadi warna acak setiap kali event diterima.',
      starterCode:
        '-- Di dalam LocalScript (anak dari ClickDetector di dalam Part)\nlocal clickDetector = script.Parent\nlocal myEvent = game.ReplicatedStorage.MyEvent\n\nclickDetector.MouseClick:Connect(function(player)\n  -- Tembakkan event ke server di sini\nend)',
    },
  },
  {
    id: 12,
    title: 'Stage 12: RemoteFunctions',
    category: 'Menengah',
    description: 'Meminta data dari Server.',
    learningObjective:
      'Menggunakan RemoteFunction untuk meminta data dari server dan menerima hasilnya kembali di client.',
    aiPromptHint:
      'Buat RemoteFunction. Dari LocalScript, panggil `:InvokeServer()`. Di Script server, atur `.OnServerInvoke` untuk mengembalikan sebuah nilai (misal, sebuah string).',
    detailedConcept:
      'Serupa dengan RemoteEvent, `RemoteFunction` adalah jembatan komunikasi client-server. Perbedaan utamanya adalah `RemoteFunction` bersifat dua arah dan sinkron: client memanggil server dan **menunggu** hingga server mengembalikan sebuah nilai. Ini seperti bertanya dan menunggu jawaban.\n- **Client ke Server**: `local result = RemoteFunction:InvokeServer(...)`. Client memanggil server dan skripnya akan berhenti (yield) sampai menerima `return` dari server.\n- **Callback di Server**: `RemoteFunction.OnServerInvoke = function(player, ...) ... return result end`. Fungsi ini harus mengembalikan satu atau lebih nilai.\n**Peringatan:** Karena `InvokeServer` menjeda skrip client, jika server tidak pernah mengembalikan nilai, client akan macet selamanya. Gunakan dengan hati-hati, terutama untuk operasi yang mungkin memakan waktu lama.',
    aiRubric: {
      mustHaves: [
        '- Harus menunjukkan penggunaan `RemoteFunction:InvokeServer()` dari sisi client.',
        '- Harus menunjukkan pengaturan `RemoteFunction.OnServerInvoke` di sisi server.',
        '- Fungsi `.OnServerInvoke` di server harus memiliki pernyataan `return`.',
      ],
      shouldHaves: ['- Client menyimpan dan menggunakan nilai yang dikembalikan oleh server.'],
      commonPitfalls: [
        '- Fungsi `.OnServerInvoke` tidak mengembalikan nilai, menyebabkan client macet tanpa batas.',
        '- Menggunakan `InvokeServer` untuk tugas yang berjalan lama, yang dapat menyebabkan pengalaman pengguna yang buruk.',
      ],
    },
    codeExamples: [
      {
        title: 'Client Meminta Data (LocalScript)',
        code:
          'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal getDataFunc = ReplicatedStorage.GetDataFunc\n\nprint("Meminta data gold dari server...")\nlocal currentGold = getDataFunc:InvokeServer("GetGold")\n\nprint("Server merespon. Gold saya saat ini:", currentGold)',
        explanation: 'LocalScript memanggil `:InvokeServer()` dan menyimpan nilai yang dikembalikan ke dalam variabel `currentGold`.',
      },
      {
        title: 'Server Merespon Permintaan (Script)',
        code:
          'local ReplicatedStorage = game:GetService("ReplicatedStorage")\nlocal getDataFunc = ReplicatedStorage.GetDataFunc\n\nlocal function onServerInvoke(player, requestType)\n  if requestType == "GetGold" then\n    -- Logika untuk mendapatkan gold pemain, misalnya dari leaderstats\n    local gold = player.leaderstats.Gold.Value\n    return gold\n  elseif requestType == "GetServerTime" then\n    return os.time()\n  end\n  return nil -- Selalu kembalikan sesuatu\nend\n\ngetDataFunc.OnServerInvoke = onServerInvoke',
        explanation:
          'Server mendefinisikan fungsi callback untuk `.OnServerInvoke`. Fungsi ini memeriksa permintaan client dan mengembalikan data yang sesuai.',
      },
    ],
    exercise: {
      title: 'Latihan: Validasi Toko',
      description:
        'Buat sebuah `RemoteFunction`. Di `LocalScript`, ketika pemain mencoba "membeli" item seharga 100 gold, panggil `:InvokeServer()` dengan harga item. Di `Script` server, periksa apakah pemain memiliki cukup gold. Kembalikan `true` jika pembelian berhasil (dan kurangi goldnya), dan `false` jika tidak. Cetak hasilnya di client.',
      starterCode:
        '-- Di dalam LocalScript\nlocal itemPrice = 100\nlocal purchaseFunc = game.ReplicatedStorage.PurchaseFunc\n\nlocal success = purchaseFunc:InvokeServer(itemPrice)\n\nif success then\n  print("Pembelian berhasil!")\nelse\n  print("Pembelian gagal, gold tidak cukup.")\nend',
    },
  },
  {
    id: 13,
    title: 'Stage 13: UserInputService',
    category: 'Menengah',
    description: 'Mendeteksi input keyboard & mouse.',
    learningObjective:
      'Menggunakan UserInputService untuk mendeteksi penekanan tombol keyboard, klik mouse, dan input lainnya dari pengguna.',
    aiPromptHint:
      'Gunakan `UserInputService.InputBegan` untuk mendeteksi saat input dimulai. Di dalam event, periksa jika `input.KeyCode` sama dengan `Enum.KeyCode.E`. Jika ya, print pesan.',
    detailedConcept:
      '`UserInputService` adalah layanan terpusat untuk menangani semua jenis input dari pengguna, termasuk keyboard, mouse, sentuhan (touch), dan gamepad. Ini adalah cara modern dan lebih kuat dibandingkan dengan metode lama seperti `Mouse.KeyDown`. Event utamanya adalah `InputBegan` (saat tombol ditekan/klik dimulai) dan `InputEnded` (saat dilepas). Event ini memberikan objek `InputObject` yang berisi informasi detail tentang input, seperti `KeyCode` (untuk tombol keyboard) atau `UserInputType` (mouse, keyboard, dll).',
    aiRubric: {
      mustHaves: [
        '- Harus menggunakan `game:GetService("UserInputService")`.',
        '- Harus terhubung ke event `InputBegan` atau `InputEnded`.',
        '- Di dalam fungsi event, harus memeriksa `input.KeyCode` atau `input.UserInputType`.',
      ],
      shouldHaves: [
        '- Memeriksa argumen `gameProcessedEvent` untuk menghindari input saat mengetik di chat.',
        '- Menangani `InputBegan` dan `InputEnded` untuk aksi "tahan tombol".',
      ],
      commonPitfalls: ['- Tidak memeriksa `gameProcessedEvent`, menyebabkan aksi terpicu saat pemain sedang mengetik di chat.'],
    },
    codeExamples: [
      {
        title: 'Mendeteksi Tombol Keyboard',
        code:
          'local UserInputService = game:GetService("UserInputService")\n\nUserInputService.InputBegan:Connect(function(input, gameProcessedEvent)\n  -- gameProcessedEvent bernilai true jika input sudah digunakan oleh game (misal, mengetik di chat)\n  if gameProcessedEvent then return end\n\n  if input.KeyCode == Enum.KeyCode.F then\n    print("Tombol F ditekan!")\n  end\nend)',
        explanation:
          'Kode ini mendengarkan event `InputBegan`. Ia memeriksa apakah input berasal dari tombol F dan apakah input tersebut belum diproses oleh game (seperti chat).',
      },
      {
        title: 'Mendeteksi Klik Kanan Mouse',
        code:
          'local UserInputService = game:GetService("UserInputService")\n\nUserInputService.InputBegan:Connect(function(input, gameProcessedEvent)\n  if input.UserInputType == Enum.UserInputType.MouseButton2 then\n    print("Tombol kanan mouse diklik!")\n  end\nend)',
        explanation: 'Di sini kita memeriksa `UserInputType` untuk mengidentifikasi klik mouse kanan.',
      },
      {
        title: 'Mendapatkan Posisi Mouse',
        code:
          'local UserInputService = game:GetService("UserInputService")\n\nlocal mouseLocation = UserInputService:GetMouseLocation()\nprint("Posisi mouse di layar:", mouseLocation.X, mouseLocation.Y)',
        explanation: 'Selain event, UserInputService juga menyediakan fungsi untuk mendapatkan status input saat ini, seperti posisi mouse.',
      },
    ],
    exercise: {
      title: 'Latihan: Sprint',
      description:
        'Gunakan `UserInputService` untuk membuat sistem sprint sederhana. Ketika pemain menekan dan menahan tombol `LeftShift`, ubah `WalkSpeed` Humanoid karakter menjadi 32. Ketika tombol `LeftShift` dilepas (`InputEnded`), kembalikan `WalkSpeed` ke nilai normal (16).',
      starterCode:
        'local UserInputService = game:GetService("UserInputService")\nlocal player = game.Players.LocalPlayer\n\n-- Hubungkan ke event InputBegan di sini\n\n\n-- Hubungkan ke event InputEnded di sini\n\n',
    },
  },
  {
    id: 14,
    title: 'Stage 14: TweenService',
    category: 'Menengah',
    description: 'Membuat animasi properti yang halus.',
    learningObjective:
      'Menggunakan TweenService untuk membuat transisi properti (seperti posisi, ukuran, warna) secara mulus dan teranimasi.',
    aiPromptHint:
      'Buat `TweenInfo`. Buat `goal` (table properti tujuan). Gunakan `TweenService:Create()` dengan sebuah part, TweenInfo, dan goal. Terakhir, panggil `:Play()` pada tween yang dibuat.',
    detailedConcept:
      '`TweenService` adalah layanan untuk membuat "tweening", yaitu interpolasi properti dari nilai awal ke nilai akhir selama durasi tertentu. Ini memungkinkan Anda membuat animasi yang sangat halus untuk hampir semua properti yang dapat diinterpolasi (seperti CFrame, Vector3, Color3, number). Prosesnya melibatkan tiga langkah utama:\n1. **TweenInfo**: Mendefinisikan bagaimana animasi akan berjalan (durasi, gaya easing, pengulangan, dll).\n2. **Goal Table**: Sebuah table yang mendefinisikan properti apa yang ingin diubah dan nilai akhirnya.\n3. **Create & Play**: Menggunakan `TweenService:Create(instance, tweenInfo, goal)` untuk membuat objek Tween, lalu memanggil `:Play()` untuk menjalankannya.',
    aiRubric: {
      mustHaves: [
        '- Harus menggunakan `game:GetService("TweenService")`.',
        '- Harus membuat `TweenInfo.new()` untuk mendefinisikan parameter animasi.',
        '- Harus membuat "goal" table yang berisi properti tujuan (misalnya, `{ Position = ... }`).',
        '- Harus memanggil `TweenService:Create()` dan kemudian `:Play()` pada tween yang dihasilkan.',
      ],
      shouldHaves: ['- Menggunakan `tween.Completed:Wait()` untuk menunggu animasi selesai.'],
      commonPitfalls: ['- Mencoba men-tween properti yang tidak dapat diinterpolasi (seperti `Name`).'],
    },
    codeExamples: [
      {
        title: 'Menggerakkan Part dengan Mulus',
        code:
          'local TweenService = game:GetService("TweenService")\nlocal part = workspace.MyPart\n\nlocal tweenInfo = TweenInfo.new(2, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)\nlocal goal = { Position = part.Position + Vector3.new(0, 10, 0) }\n\nlocal moveTween = TweenService:Create(part, tweenInfo, goal)\nmoveTween:Play()',
        explanation: 'Kode ini membuat part bergerak ke atas sejauh 10 stud selama 2 detik dengan gaya animasi Quad.',
      },
      {
        title: 'Mengubah Warna dan Transparansi',
        code:
          'local TweenService = game:GetService("TweenService")\nlocal part = workspace.MyPart\n\nlocal tweenInfo = TweenInfo.new(1.5, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)\nlocal goal = {\n  Color = Color3.fromRGB(255, 0, 0),\n  Transparency = 0.5\n}\n\nlocal effectTween = TweenService:Create(part, tweenInfo, goal)\neffectTween:Play()',
        explanation:
          'Animasi ini mengubah warna part menjadi merah dan transparansinya menjadi 0.5. Animasi akan berulang selamanya (`-1`) dan bolak-balik (`true`).',
      },
      {
        title: 'Menunggu Tween Selesai',
        code:
          'local myTween = TweenService:Create(...)\nmyTween:Play()\n\nprint("Animasi dimulai...")\nmyTween.Completed:Wait()\nprint("Animasi selesai!")',
        explanation: 'Setiap objek Tween memiliki event `Completed` yang akan aktif setelah animasi selesai. Anda bisa menunggunya dengan `:Wait()`.',
      },
    ],
    exercise: {
      title: 'Latihan: Pintu Otomatis',
      description:
        'Buat sebuah part yang berfungsi sebagai pintu. Gunakan `TweenService` untuk membuat pintu tersebut "terbuka" (misalnya, bergerak ke samping atau menjadi transparan) ketika disentuh, dan "tertutup" kembali setelah beberapa detik.',
      starterCode:
        'local TweenService = game:GetService("TweenService")\nlocal door = workspace.Door\n\nlocal openGoal = { CFrame = door.CFrame * CFrame.new(5, 0, 0) }\nlocal closeGoal = { CFrame = door.CFrame }\nlocal tweenInfo = TweenInfo.new(1)\n\ndoor.Touched:Connect(function() \n  -- Buat dan mainkan tween untuk membuka pintu di sini\n  -- Tunggu beberapa detik\n  -- Buat dan mainkan tween untuk menutup pintu di sini\nend)',
    },
  },
  {
    id: 15,
    title: 'Stage 15: CFrame',
    category: 'Menengah',
    description: 'Mengontrol posisi dan orientasi.',
    learningObjective: 'Memahami dan memanipulasi CFrame untuk mengatur posisi dan rotasi objek secara presisi.',
    aiPromptHint:
      'Buat sebuah part. Ubah `part.CFrame` dengan mengalikannya dengan `CFrame.new(x, y, z)` untuk menggesernya atau `CFrame.Angles(rx, ry, rz)` untuk memutarnya.',
    detailedConcept:
      '`CFrame` (Coordinate Frame) adalah tipe data yang lebih kuat daripada `Vector3` (Position). CFrame tidak hanya menyimpan posisi (x, y, z) tetapi juga orientasi (rotasi) sebuah objek dalam ruang 3D. Manipulasi CFrame adalah kunci untuk scripting tingkat lanjut, seperti membuat sistem penempatan furnitur, mengarahkan turret, atau teleportasi presisi. CFrame bersifat relatif. Mengalikan CFrame (`CFrame1 * CFrame2`) berarti menerapkan transformasi `CFrame2` relatif terhadap `CFrame1`.',
    aiRubric: {
      mustHaves: [
        '- Harus memanipulasi properti `.CFrame` dari sebuah `BasePart`.',
        '- Harus menggunakan perkalian CFrame (misalnya, `part.CFrame * CFrame.new(...)`).',
      ],
      shouldHaves: [
        '- Menggunakan `CFrame.Angles` dengan `math.rad()` untuk rotasi.',
        '- Menggunakan `CFrame.new(pos, lookAt)` untuk mengarahkan objek.',
      ],
      commonPitfalls: ['- Bingung antara `Position` (Vector3) dan `CFrame`. Anda tidak bisa mengalikan CFrame dengan Vector3 secara langsung.'],
    },
    codeExamples: [
      {
        title: 'Menggerakkan Part Relatif',
        code:
          'local part = workspace.MyPart\n\n-- Menggerakkan part 5 stud ke depan relatif terhadap arah hadapnya\npart.CFrame = part.CFrame * CFrame.new(0, 0, -5)',
        explanation: 'Sumbu Z negatif pada CFrame adalah "depan". Mengalikan CFrame akan menggerakkan objek relatif ke orientasinya saat ini.',
      },
      {
        title: 'Memutar Part',
        code:
          'local part = workspace.MyPart\n\n-- Memutar part 45 derajat pada sumbu Y (yaw)\nlocal rotation = CFrame.Angles(0, math.rad(45), 0)\npart.CFrame = part.CFrame * rotation',
        explanation: '`CFrame.Angles` menerima sudut dalam radian. Gunakan `math.rad()` untuk mengonversi dari derajat.',
      },
      {
        title: 'Mengarahkan Part ke Titik Lain',
        code:
          'local part = workspace.MyPart\nlocal target = workspace.TargetPart\n\n-- Argumen pertama adalah posisi part, argumen kedua adalah titik yang ingin dihadapi\npart.CFrame = CFrame.new(part.Position, target.Position)',
        explanation: 'Konstruktor `CFrame.new(pos, lookAt)` adalah cara yang sangat mudah untuk membuat sebuah objek menghadap ke objek lain.',
      },
    ],
    exercise: {
      title: 'Latihan: Teleporter Presisi',
      description:
        'Buat dua part, "TeleporterA" dan "TeleporterB". Buat skrip yang ketika pemain menyentuh TeleporterA, CFrame karakter pemain diatur ke CFrame TeleporterB, ditambah sedikit ke atas agar tidak terjebak di lantai.',
      starterCode:
        'local teleporterA = workspace.TeleporterA\nlocal teleporterB = workspace.TeleporterB\n\nteleporterA.Touched:Connect(function(hit)\n  local humanoid = hit.Parent:FindFirstChild("Humanoid")\n  if humanoid then\n    local character = hit.Parent\n    -- Atur CFrame karakter ke CFrame TeleporterB di sini\n    -- Contoh: character.PrimaryPart.CFrame = teleporterB.CFrame * CFrame.new(0, 3, 0)\n  end\nend)',
    },
  },
  {
    id: 16,
    title: 'Stage 16: Raycasting',
    category: 'Menengah',
    description: 'Menembakkan "sinar" tak terlihat.',
    learningObjective: 'Menggunakan raycasting untuk mendeteksi objek di sepanjang garis lurus dari titik asal ke arah tertentu.',
    aiPromptHint:
      'Buat `RaycastParams`. Panggil `workspace:Raycast()` dengan titik asal, arah, dan params. Periksa apakah hasilnya tidak `nil` untuk mengetahui apakah ada yang terkena.',
    detailedConcept:
      'Raycasting adalah proses "menembakkan" sinar tak terlihat dari satu titik ke arah tertentu untuk melihat apakah sinar itu mengenai sesuatu. Ini adalah teknik yang sangat kuat dan efisien untuk berbagai keperluan, seperti:\n- Mendeteksi apakah ada halangan antara dua titik.\n- Membuat sistem senjata (mendeteksi target peluru).\n- Mengambil objek yang ditunjuk oleh mouse pemain di dunia 3D.\nFungsi utamanya adalah `workspace:Raycast(origin, direction, params)`. Ia mengembalikan objek `RaycastResult` jika mengenai sesuatu, atau `nil` jika tidak.',
    aiRubric: {
      mustHaves: [
        '- Harus memanggil `workspace:Raycast()`.',
        '- Panggilan harus menyertakan argumen `origin` (Vector3) dan `direction` (Vector3).',
        '- Hasil dari `workspace:Raycast()` harus diperiksa (misalnya, `if result then ...`).',
      ],
      shouldHaves: [
        '- Menggunakan `RaycastParams` untuk memfilter objek yang tidak diinginkan (misalnya, karakter pemain sendiri).',
      ],
      commonPitfalls: ['- Lupa bahwa `direction` adalah vektor arah DAN panjang. Jika terlalu pendek, raycast mungkin tidak mencapai target.'],
    },
    codeExamples: [
      {
        title: 'Raycast Sederhana ke Bawah',
        code:
          'local part = workspace.MyPart\nlocal origin = part.Position\nlocal direction = Vector3.new(0, -100, 0) -- Sinar ke bawah sejauh 100 stud\n\nlocal result = workspace:Raycast(origin, direction)\n\nif result then\n  print("Sinar mengenai:", result.Instance.Name)\n  print("Pada posisi:", result.Position)\nelse\n  print("Sinar tidak mengenai apa pun.")\nend',
        explanation: 'Kode ini menembakkan sinar dari posisi part lurus ke bawah dan melaporkan apa yang dikenainya.',
      },
      {
        title: 'Menggunakan RaycastParams (Filter)',
        code:
          'local part = workspace.MyPart\nlocal origin = part.Position\nlocal direction = Vector3.new(0, 0, -10)\n\nlocal params = RaycastParams.new()\nparams.FilterType = Enum.RaycastFilterType.Exclude\nparams.FilterDescendantsInstances = {part} -- Abaikan part itu sendiri\n\nlocal result = workspace:Raycast(origin, direction, params)\n\nif result then\n  print("Mendeteksi:", result.Instance.Name)\nend',
        explanation:
          '`RaycastParams` sangat penting untuk mengontrol raycast, misalnya untuk mengabaikan objek tertentu (seperti karakter pemain sendiri) agar tidak terdeteksi.',
      },
      {
        title: 'Raycast dari Kamera Mouse',
        code:
          'local camera = workspace.CurrentCamera\nlocal mousePos = UserInputService:GetMouseLocation()\n\n-- Mengonversi posisi mouse 2D di layar menjadi sinar 3D di dunia game\nlocal unitRay = camera:ScreenPointToRay(mousePos.X, mousePos.Y)\n\nlocal result = workspace:Raycast(unitRay.Origin, unitRay.Direction * 1000)\n\nif result then\n  print("Mouse menunjuk ke:", result.Instance.Name)\nend',
        explanation: 'Ini adalah pola umum untuk mendeteksi objek apa yang sedang ditunjuk oleh kursor mouse pemain.',
      },
    ],
    exercise: {
      title: 'Latihan: Senter',
      description:
        'Buat skrip yang secara terus-menerus (misalnya, setiap 0.1 detik dalam sebuah loop) melakukan raycast dari kepala karakter pemain ke arah depan. Jika raycast mengenai sebuah part, cetak nama part tersebut ke Output.',
      starterCode:
        'local player = game.Players.LocalPlayer\n\nwhile task.wait(0.1) do\n  local character = player.Character\n  if not character or not character:FindFirstChild("Head") then continue end\n\n  local head = character.Head\n  local origin = head.Position\n  local direction = head.CFrame.LookVector * 20 -- Sinar 20 stud ke depan\n\n  -- Lakukan raycast di sini dan cetak hasilnya jika ada\nend',
    },
  },
  // ====================================================================================================
  // TINGKAT LANJUTAN
  // ====================================================================================================
  {
    id: 17,
    title: 'Stage 17: Metatables',
    category: 'Lanjutan',
    description: 'Mengubah perilaku dasar table.',
    learningObjective: 'Memahami konsep metatable dan metamethod untuk menambahkan fungsionalitas kustom pada table.',
    aiPromptHint:
      'Buat dua table, `t1` dan `t2`. Buat metatable dengan metamethod `__add`. Gunakan `setmetatable(t1, mt)` dan coba `t1 + t2`.',
    detailedConcept:
      'Metatable adalah table biasa yang dapat Anda lampirkan ke table lain untuk mengubah perilakunya. "Kekuatan sihir" metatable berasal dari "metamethod", yaitu field khusus di dalam metatable (dengan nama seperti `__add`, `__index`, `__tostring`) yang akan dipanggil Lua ketika operasi tertentu dilakukan pada table asli. Contohnya, jika Anda mencoba menjumlahkan dua table (`t1 + t2`), Lua biasanya akan error. Tetapi jika `t1` memiliki metatable dengan metamethod `__add`, Lua akan memanggil fungsi `__add` tersebut untuk menentukan hasil penjumlahannya. Ini adalah dasar dari Object-Oriented Programming (OOP) di Lua.',
    aiRubric: {
      mustHaves: [
        '- Harus membuat sebuah table yang akan berfungsi sebagai metatable.',
        '- Metatable tersebut harus memiliki setidaknya satu metamethod (misalnya, `__index`, `__add`).',
        '- Harus menggunakan `setmetatable()` untuk melampirkan metatable ke table lain.',
      ],
      shouldHaves: ['- Menggunakan metamethod `__index` untuk meniru perilaku seperti kelas (OOP).'],
      commonPitfalls: [
        '- Salah eja nama metamethod (misalnya, `__Add` bukan `__add`).',
        '- Lupa mengatur metatable pada table yang benar.',
      ],
    },
    codeExamples: [
      {
        title: 'Metamethod `__add`',
        code:
          'local mt = {}\nfunction mt.__add(tableA, tableB)\n  local newTable = {}\n  for _, v in ipairs(tableA) do table.insert(newTable, v) end\n  for _, v in ipairs(tableB) do table.insert(newTable, v) end\n  return newTable\nend\n\nlocal set1 = {1, 2}\nlocal set2 = {3, 4}\nsetmetatable(set1, mt)\n\nlocal combined = set1 + set2 -- Ini sekarang valid!\n-- `combined` akan menjadi {1, 2, 3, 4}',
        explanation: 'Kita mendefinisikan ulang operator `+` untuk table agar berfungsi sebagai penggabungan (concatenation).',
      },
      {
        title: 'Metamethod `__index` (Dasar OOP)',
        code:
          'local Vector = {}\nVector.__index = Vector -- Arahkan __index ke table itu sendiri\n\nfunction Vector.new(x, y)\n  local newVec = {x = x, y = y}\n  setmetatable(newVec, Vector)\n  return newVec\nend\n\nfunction Vector:magnitude()\n  return math.sqrt(self.x^2 + self.y^2)\nend\n\nlocal v1 = Vector.new(3, 4)\nprint(v1:magnitude()) -- Output: 5',
        explanation:
          'Ketika kita memanggil `v1:magnitude()`, Lua tidak menemukan `magnitude` di dalam `v1`. Karena ada metatable, Lua memeriksa `__index`. `__index` menunjuk ke `Vector`, di mana fungsi `magnitude` ditemukan. Ini adalah cara untuk membuat "method" pada "objek" (table).',
      },
      {
        title: 'Metamethod `__tostring`',
        code:
          'local mt = {}\nfunction mt.__tostring(tbl)\n  return "Player: " .. tbl.name\nend\n\nlocal player = { name = "Zenn" }\nsetmetatable(player, mt)\n\nprint(player) -- Output: Player: Zenn (bukan alamat memori table)',
        explanation: '`__tostring` memungkinkan Anda mendefinisikan representasi string kustom untuk table Anda saat digunakan dengan `print()` atau `tostring()`.',
      },
    ],
    exercise: {
      title: 'Latihan: Set Kustom',
      description:
        'Buat sebuah metatable dengan metamethod `__len`. Fungsi ini harus mengembalikan jumlah key-value pair dalam sebuah table. Buat sebuah table dictionary, lampirkan metatable tersebut, dan coba gunakan operator `#` (panjang) padanya.',
      starterCode:
        'local mySet = { a = 1, b = 2, c = 3 }\n\nlocal mt = {}\nmt.__len = function(tbl)\n  local count = 0\n  for _ in pairs(tbl) do\n    count = count + 1\n  end\n  return count\nend\n\nsetmetatable(mySet, mt)\n\nprint(#mySet) -- Seharusnya mencetak 3\n',
    },
  },
  {
    id: 18,
    title: 'Stage 18: DataStoreService',
    category: 'Lanjutan',
    description: 'Menyimpan data pemain secara permanen.',
    learningObjective:
      'Menggunakan DataStoreService untuk menyimpan dan memuat data pemain antar sesi permainan.',
    aiPromptHint:
      'Gunakan `DataStoreService:GetDataStore()`. Untuk menyimpan, panggil `:SetAsync(key, value)`. Untuk memuat, panggil `:GetAsync(key)`. Selalu bungkus panggilan ini dalam `pcall`.',
    detailedConcept:
      '`DataStoreService` adalah layanan Roblox untuk menyimpan data secara persisten di server Roblox. Ini penting untuk menyimpan progres pemain, seperti level, gold, atau item inventaris. Data disimpan dalam format key-value, di mana `key` biasanya adalah ID unik pemain (`player.UserId`). Karena operasi DataStore melibatkan jaringan (menghubungi server Roblox), operasi ini bisa gagal. Oleh karena itu, **sangat penting** untuk selalu membungkus panggilan `:GetAsync`, `:SetAsync`, dan lainnya dalam `pcall` (Protected Call) untuk menangani kemungkinan error dengan aman.',
    aiRubric: {
      mustHaves: [
        '- Harus menggunakan `game:GetService("DataStoreService")`.',
        '- Harus menggunakan `:GetAsync()` atau `:SetAsync()`.',
        '- Semua panggilan ke DataStore harus dibungkus dalam `pcall()`.',
      ],
      shouldHaves: ['- Menggunakan `player.UserId` sebagai bagian dari kunci untuk memastikan data unik per pemain.'],
      commonPitfalls: [
        '- Tidak menggunakan `pcall`, yang dapat menyebabkan seluruh skrip server crash jika API Roblox gagal.',
        '- Mencoba mengakses DataStore dari LocalScript (hanya bisa diakses dari Script server).',
      ],
    },
    codeExamples: [
      {
        title: 'Menyimpan Data Saat Pemain Keluar',
        code:
          'local DataStoreService = game:GetService("DataStoreService")\nlocal myDataStore = DataStoreService:GetDataStore("MyPlayerData")\n\ngame.Players.PlayerRemoving:Connect(function(player)\n  local userId = player.UserId\n  local dataToSave = player.leaderstats.Gold.Value\n\n  local success, err = pcall(function()\n    myDataStore:SetAsync("player_" .. userId, dataToSave)\n  end)\n\n  if success then\n    print("Data berhasil disimpan untuk", player.Name)\n  else\n    warn("Gagal menyimpan data:", err)\n  end\nend)',
        explanation: 'Kode ini terhubung ke event `PlayerRemoving` dan mencoba menyimpan nilai Gold pemain menggunakan UserID mereka sebagai kunci.',
      },
      {
        title: 'Memuat Data Saat Pemain Bergabung',
        code:
          'local DataStoreService = game:GetService("DataStoreService")\nlocal myDataStore = DataStoreService:GetDataStore("MyPlayerData")\n\ngame.Players.PlayerAdded:Connect(function(player)\n  local userId = player.UserId\n  local savedData\n\n  local success, err = pcall(function()\n    savedData = myDataStore:GetAsync("player_" .. userId)\n  end)\n\n  if success then\n    if savedData then\n      player.leaderstats.Gold.Value = savedData\n      print("Data berhasil dimuat untuk", player.Name)\n    else\n      print("Pemain baru, tidak ada data.")\n    end\n  else\n    warn("Gagal memuat data:", err)\n  end\nend)',
        explanation: 'Saat pemain bergabung, skrip ini mencoba mengambil data mereka. Jika ada, nilai Gold diatur. Jika tidak, itu adalah pemain baru.',
      },
    ],
    exercise: {
      title: 'Latihan: Simpan Level',
      description:
        'Buat sistem `leaderstats` untuk "Level". Implementasikan fungsi untuk menyimpan nilai Level pemain ke DataStore saat mereka keluar, dan memuatnya kembali saat mereka bergabung. Pastikan untuk menggunakan `pcall`!',
      starterCode:
        '-- Gabungkan logika dari contoh menyimpan dan memuat data\n-- untuk bekerja dengan leaderstat "Level" Anda.\n-- Jangan lupa membuat folder leaderstats dan IntValue "Level" saat pemain bergabung.\n',
    },
  },
  {
    id: 19,
    title: 'Stage 19: Coroutines',
    category: 'Lanjutan',
    description: 'Menjalankan beberapa fungsi secara bersamaan.',
    learningObjective: 'Menggunakan coroutine untuk menjalankan beberapa blok kode secara bersamaan tanpa saling memblokir.',
    aiPromptHint:
      'Buat sebuah fungsi. Gunakan `coroutine.create()` untuk membungkus fungsi tersebut menjadi coroutine. Panggil `coroutine.resume()` untuk menjalankannya.',
    detailedConcept:
      'Coroutine adalah seperti "thread" ringan di Lua. Mereka memungkinkan Anda untuk memulai sebuah fungsi, menjedanya di tengah jalan, dan melanjutkannya nanti, sambil membiarkan sisa skrip Anda terus berjalan. Ini menciptakan ilusi multitasking. Di Roblox, `task.spawn()` adalah cara yang lebih modern dan seringkali lebih mudah untuk mencapai hal yang sama: ia akan menjalankan fungsi yang diberikan dalam thread baru yang terpisah. Coroutine sangat berguna untuk tugas-tugas yang berjalan lama atau loop tak terbatas yang tidak boleh menghentikan eksekusi skrip utama.',
    aiRubric: {
      mustHaves: [
        '- Harus menggunakan `coroutine.create()` atau `task.spawn()` untuk menjalankan fungsi secara asinkron.',
        '- Fungsi yang dijalankan harus berisi operasi yang menghasilkan (yield), seperti `task.wait()`.',
      ],
      shouldHaves: [
        '- Menunjukkan kode di luar coroutine yang berjalan tanpa menunggu coroutine selesai.',
        '- Menggunakan `task.spawn()` sebagai alternatif modern untuk `coroutine.create()` dan `coroutine.resume()`.'
      ],
      commonPitfalls: ['- Membuat loop tak terbatas di skrip utama tanpa menggunakan coroutine, yang akan membekukan skrip.'],
    },
    codeExamples: [
      {
        title: 'Dasar Coroutine',
        code:
          'local function myTask()\n  for i = 1, 5 do\n    print("Coroutine:", i)\n    task.wait(1)\n  end\nend\n\nlocal co = coroutine.create(myTask)\ncoroutine.resume(co)\n\nprint("Skrip utama terus berjalan!")',
        explanation:
          '`myTask` akan berjalan di latar belakang, mencetak setiap detik. Pesan "Skrip utama terus berjalan!" akan langsung dicetak tanpa menunggu `myTask` selesai.',
      },
      {
        title: 'Menggunakan `task.spawn()` (Cara Modern)',
        code:
          'local function backgroundLoop()\n  while true do\n    print("Loop latar belakang aktif...")\n    task.wait(2)\n  end\nend\n\ntask.spawn(backgroundLoop)\n\nprint("Fungsi utama selesai, tetapi loop tetap berjalan.")',
        explanation: '`task.spawn()` adalah cara yang lebih sederhana dan disukai untuk menjalankan fungsi secara asinkron di Roblox.',
      },
      {
        title: '`coroutine.yield()`',
        code:
          'local co\nco = coroutine.create(function()\n  print("Coroutine dimulai")\n  coroutine.yield() -- Jeda di sini\n  print("Coroutine dilanjutkan")\nend)\n\ncoroutine.resume(co) -- Mencetak "Coroutine dimulai"\nprint("Di antara resume")\ncoroutine.resume(co) -- Mencetak "Coroutine dilanjutkan"',
        explanation:
          '`coroutine.yield()` secara manual menjeda eksekusi coroutine dari dalam. Ia hanya bisa dilanjutkan dengan panggilan `coroutine.resume()` dari luar.',
      },
    ],
    exercise: {
      title: 'Latihan: Part yang Berubah Warna & Ukuran',
      description:
        'Buat dua fungsi. Fungsi pertama adalah loop tak terbatas yang mengubah warna part setiap detik. Fungsi kedua adalah loop tak terbatas yang mengubah ukuran part setiap 1.5 detik. Gunakan `task.spawn()` untuk menjalankan kedua fungsi tersebut secara bersamaan pada part yang sama.',
      starterCode:
        'local part = workspace.MyPart\n\nlocal function changeColor()\n  -- Loop untuk mengubah warna\nend\n\nlocal function changeSize()\n  -- Loop untuk mengubah ukuran\nend\n\n-- Gunakan task.spawn() untuk menjalankan keduanya\n',
    },
  },
  {
    id: 20,
    title: 'Stage 20: Penanganan Error (pcall)',
    category: 'Lanjutan',
    description: 'Menjalankan kode dengan aman.',
    learningObjective: 'Menggunakan `pcall` untuk menjalankan kode yang berpotensi error dan menangani kegagalan tersebut dengan baik.',
    aiPromptHint:
      'Buat fungsi yang mungkin error (misalnya, mengakses indeks `nil`). Panggil fungsi tersebut di dalam `pcall`. Periksa nilai boolean pertama yang dikembalikan `pcall` untuk melihat apakah berhasil.',
    detailedConcept:
      '`pcall` (Protected Call) adalah fungsi bawaan Lua yang sangat penting. Ia menerima sebuah fungsi untuk dijalankan. Jika fungsi tersebut berjalan tanpa error, `pcall` mengembalikan `true` diikuti oleh nilai apa pun yang dikembalikan oleh fungsi tersebut. Jika terjadi error di dalam fungsi, `pcall` akan **menangkap** error tersebut (mencegah skrip berhenti total) dan mengembalikan `false` diikuti oleh pesan error. Ini sangat krusial saat berinteraksi dengan sistem eksternal seperti DataStores atau saat menjalankan kode yang tidak dapat Anda percayai sepenuhnya.',
    aiRubric: {
      mustHaves: [
        '- Harus menggunakan fungsi `pcall()`.',
        '- Fungsi yang dijalankan di dalam `pcall` harus memiliki potensi untuk error.',
        '- Hasil dari `pcall` (boolean `success`) harus diperiksa untuk menangani kasus sukses dan gagal.',
      ],
      shouldHaves: ['- Menggunakan `warn()` untuk mencatat pesan error yang ditangkap oleh `pcall`.'],
      commonPitfalls: [
        '- Hanya memeriksa nilai `success` dan mengabaikan pesan error yang dikembalikan sebagai argumen kedua saat gagal.',
      ],
    },
    codeExamples: [
      {
        title: 'Menangkap Error Sederhana',
        code:
          'local function mightFail()\n  -- Ini akan error karena kita mencoba melakukan aritmatika pada nil\n  local a = 5 + nil \nend\n\nlocal success, errorMessage = pcall(mightFail)\n\nif not success then\n  warn("Terjadi error yang ditangkap:", errorMessage)\nend\n\nprint("Skrip tetap berjalan sampai akhir.")',
        explanation: 'Meskipun `mightFail()` error, skrip tidak crash. `pcall` menangkapnya dan kita bisa mencatat pesan errornya.',
      },
      {
        title: 'Penggunaan Umum: `require`',
        code:
          'local success, module = pcall(require, game.ReplicatedStorage.NonExistentModule)\n\nif success then\n  module.doSomething()\nelse\n  warn("Gagal memuat module:", module) -- `module` akan berisi pesan error\nend',
        explanation: 'Menggunakan `pcall` dengan `require` adalah cara aman untuk mencoba memuat ModuleScript yang mungkin tidak ada.',
      },
      {
        title: '`pcall` dengan `RemoteFunction`',
        code:
          'local func = game.ReplicatedStorage.MyRemoteFunction\n\nlocal success, result = pcall(function()\n  return func:InvokeServer()\nend)\n\nif success then\n  print("Hasil dari server:", result)\nelse\n  warn("Gagal memanggil server:", result)\nend',
        explanation:
          'Ini melindungi client dari error jika `InvokeServer` gagal, misalnya karena server terlalu lama merespon atau terjadi error di server.',
      },
    ],
    exercise: {
      title: 'Latihan: Pembagian Aman',
      description:
        'Buat sebuah fungsi `safeDivide(a, b)`. Di dalam fungsi ini, gunakan `pcall` untuk menjalankan operasi `a / b`. Jika berhasil, kembalikan hasilnya. Jika gagal (misalnya, `b` adalah 0), kembalikan `nil` dan pesan error. Uji fungsi Anda dengan pembagian yang valid dan pembagian dengan nol.',
      starterCode:
        'local function safeDivide(a, b)\n  local success, result = pcall(function()\n    if b == 0 then\n      error("Tidak bisa membagi dengan nol")\n    end\n    return a / b\n  end)\n\n  if success then\n    return result, nil\n  else\n    return nil, result -- result di sini adalah pesan error\n  end\nend\n\nlocal res1, err1 = safeDivide(10, 2)\nlocal res2, err2 = safeDivide(5, 0)\n\nprint(res1, err1)\nprint(res2, err2)',
    },
  },
];