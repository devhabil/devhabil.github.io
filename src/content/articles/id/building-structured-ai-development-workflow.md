---
title: "Membangun AI Development Workflow yang Terstruktur: Arsitektur dan Batas Verifikasi"
excerpt: "Mengapa prompting ad-hoc gagal pada repositori nyata, dan bagaimana saya merancang framework alur kerja tiga lapis berbasis human-in-the-loop dengan batas keamanan dan runtime yang jujur."
pubDate: 2026-11-30
lang: "id"
translationKey: "ai-development-workflow-architecture"
draft: false
category: "Rekayasa"
series: "AI Development Workflow"
seriesOrder: 1
tags: ["AI Workflow", "Arsitektur Perangkat Lunak", "Tata Kelola", "Developer Tools"]
---

## Mengapa "Vibe Coding" Tanpa Struktur Gagal di Repositori Nyata

Menggunakan agen koding AI untuk prototipe sekali pakai memang terasa cepat. Anda menulis dua kalimat instruksi, menerima seluruh file yang dihasilkan, lalu lanjut ke hal berikutnya. Namun saat saya menerapkan cara yang sama pada repositori yang benar-benar harus saya pelihara, masalahnya muncul dengan cepat.

Empat pola kegagalan terus berulang lintas sesi:

1. **Pergeseran konteks (*context drift*):** Setelah percakapan memanjang, agen perlahan melupakan keputusan arsitektur awal atau menambahkan fitur di luar ruang lingkup yang disepakati.
2. **Asumsi tanpa verifikasi:** Deskripsi maupun refaktor yang dihasilkan terkadang mengklaim kemampuan yang sebenarnya tidak ada di kode sumber, atau melewatkan pemeriksaan apakah build dan pengujian masih lulus.
3. **Paparan rahasia dan privasi secara tidak sengaja:** Tanpa batas yang tegas, agen yang sedang menelusuri kesalahan konfigurasi bisa langsung membaca file `.env`, penyimpanan kredensial lokal, atau mencetak variabel lingkungan ke log terminal.
4. **Perubahan luas tanpa batas dan titik balik (*rollback*):** Ketika agen mengubah belasan file sekaligus tanpa inventaris rencana yang disetujui atau checkpoint, peninjauan diff berubah menjadi tebak-tebakan dan pemulihan perubahan yang salah justru lebih lama daripada menulis kode secara manual.

Masalah-masalah ini tidak selesai hanya dengan menulis prompt yang lebih panjang. Ini adalah masalah proses rekayasa perangkat lunak, sehingga saya memutuskan menanganinya dengan pendekatan arsitektur. Dari situlah saya membangun [`devhabil/ai-development-workflow`](https://github.com/devhabil/ai-development-workflow)—sebuah repositori modular yang saat ini mencakup Fase 1 sampai Fase 8 di branch `main` (belum ada GitHub Release maupun Git tag yang diterbitkan; `v0.9.0-rc.1` masih berupa target kesiapan pra-rilis).

---

## Gambaran Arsitektur Tiga Lapis

Di awal perancangan, saya menemukan jebakan pemeliharaan yang umum: setiap alat koding AI memakai format folder dan aturan sendiri (`.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`). Menyalin aturan ke banyak direktori hampir pasti membuat isinya saling bertentangan dalam hitungan minggu.

Agar sumber kebenaran tetap tunggal tanpa bergantung pada symlink Windows yang membutuhkan hak administrator, saya membagi framework ini ke dalam tiga lapisan tegas.

### 1. Lapisan Tata Kelola & Konteks (`core/`, `AGENTS.md`, dan Aturan Modular)

Layer 1 (`core/`) berisi enam dokumen spesifikasi Markdown murni yang mengatur keamanan dan pertahanan *prompt injection*, standar rekayasa, kontinuitas konteks, mode operasi, serta preferensi aman—tanpa sintaks spesifik vendor mana pun.

Dua batasan menjaga lapisan ini tetap praktis:

- **Anggaran ukuran ketat:** Setiap file inti dibatasi maksimal `6 KB`, dan total direktori `core/` dijaga di bawah `24 KB` agar tidak membebani konteks secara permanen.
- **Hierarki prioritas 6 tingkat:** Kontrol platform/OS berada di Tingkat 1, aturan keamanan wajib dan persetujuan manusia di Tingkat 2, arahan tugas aktif di Tingkat 3, standar rekayasa di Tingkat 4, mode operasi di Tingkat 5, dan preferensi gaya di Tingkat 6. Prompt biasa atau preferensi tidak pernah bisa melangkahi batas keamanan.

Pada repositori yang mengadopsi framework ini, `AGENTS.md` dan aturan adapter tipis mengikat alat koding ke fondasi inti tersebut sambil memisahkan batas permanen proyek dari instruksi tugas harian. Aturan kondisional hanya dimuat saat relevan.

### 2. Skill yang Dapat Digunakan Ulang & Orkestrasi Subagent Terbatas

Layer 2 menyimpan alur kerja SDLC portabel, template keluaran, delapan paket `SKILL.md`, dan tujuh cetak biru peran agen.

Alih-alih meminta satu sesi serba bisa merencanakan, menulis kode, meninjau diff-nya sendiri, sekaligus mengaudit keamanan, tanggung jawab dibagi secara jelas:

- **Skill dimuat sesuai kebutuhan:** `requirement-refinement` memperjelas cakupan dan memverifikasi fakta repositori sebelum perencanaan; `implementation-planning` menyusun daftar file eksak, kriteria penerimaan, dan rencana rollback di balik gerbang persetujuan manusia; `software-testing`, `code-review`, `security-review`, dan `pull-request-preparation` menata verifikasi hingga kesiapan rilis.
- **Reviewer independen *read-only*:** `code-reviewer` dan `security-reviewer` dibatasi hanya pada alat baca file tanpa izin tulis maupun eksekusi shell. Saat saya memakai mekanisme ini untuk membangun ulang situs portofolio saya, `code-reviewer` menemukan tumpang tindih label konektor SVG, teks node yang melewati batas kotak, dan kontras warna tema terang yang belum memenuhi WCAG AA; sementara `security-reviewer` menemukan celah escaping `<script>` pada JSON-LD, potensi ReDoS pada parser HTML, serta izin workflow GitHub Actions yang terlalu luas.
- **Batas delegasi non-rekursif (`depth <= 1`):** Peran `orchestrator` dibatasi hanya untuk agen utama (`subagent: false`) sehingga tidak membentuk rantai subagent bertingkat. Tugas sederhana tetap dikerjakan *single-agent first*, dan delegasi hanya dipakai ketika pemisahan peran benar-benar memberi nilai tambah.

### 3. Pengaman Deterministik (*PreToolUse Hook* & Pemindai Teredaksi)

Aturan tertulis saja bukan kontrol teknis. Di Windows 10—lingkungan kerja utama saya—isolasi sandbox terminal tingkat OS tidak tersedia pada CLI runtime yang dipakai, sehingga setiap perintah shell yang disetujui berjalan langsung pada sistem host.

Untuk menambahkan lapisan deterministik sebelum eksekusi, Layer 3 memadukan manifes runtime tipis (`.agents/*.json`) dengan dua skrip PowerShell:

- **`PreToolUse` secret guard bersifat *fail-closed* (`agy-secret-guard.ps1`):** Mencegat pemanggilan tool baca/tulis file dan perintah shell sebelum dijalankan. Skrip ini menolak akses ke file `.env*` (hanya mengizinkan `.env.example`/`.template`/`.sample`), kunci privat, dump basis data, direktori global `.ssh`/`.aws`/`.gemini`, serta perintah yang mencetak variabel lingkungan atau mengekstrak token CLI. Jika payload JSON kosong atau rusak, skrip langsung mengembalikan `deny`, dan tidak pernah melemahkan persetujuan manual untuk perintah yang diizinkan.
- **Wrapper pemindaian rahasia teredaksi (`scan-secrets.ps1`):** Membungkus Gitleaks untuk mode `dir`, `path`, `staged`, dan `history`. Skrip selalu memakai `--redact`, menyaring nilai rahasia mentah dari keluaran terminal, serta mengembalikan kode keluar tegas (`0` lulus, `1` temuan, `2` diblokir bila pemindai atau konfigurasi tidak ditemukan). Menjalankan `-Mode staged` sebelum setiap commit menjadikan kebersihan rahasia sebagai gerbang baku, bukan sekadar ingatan manual.

---

## Batas Verifikasi yang Jujur

Satu prinsip yang saya pegang sejak awal adalah memisahkan *perilaku yang terverifikasi pada runtime nyata* dari *validasi statis* maupun *rencana masa depan*. Melebih-lebihkan kompatibilitas sama berbahayanya dengan melebih-lebihkan keamanan.

Pada matriks kompatibilitas repositori (`docs/COMPATIBILITY.md`), status verifikasi dipisahkan secara eksplisit:

- **Antigravity CLI (`v1.5.20`, Windows 10) — Terverifikasi Runtime Nyata:** Saya menguji penemuan `.agents/*.json`, ekspansi aturan inti, pemuatan skill *zero-copy*, registrasi ketujuh agen, pemblokiran baca `PreToolUse` secara langsung, instalasi adopsi melalui `install-framework.ps1` (*dry-run by default* dengan verifikasi SHA-256), serta pemeriksaan *drift* pada `--resume`.
- **OpenAI Codex CLI & Claude Code — Terverifikasi Dokumentasi & Konfigurasi Statis Saja:** Struktur adapter tipis telah disusun dan divalidasi secara statis terhadap dokumentasi resmi, tetapi **belum** dijalankan pada pengujian runtime langsung.
- **Batas keamanan disampaikan apa adanya:** Instruksi Markdown, pola `.gitignore`, dan filter pola perintah merupakan lapisan *defense-in-depth*. Semuanya bukan pengganti sandbox tingkat OS, pemindai rahasia khusus, izin CI berprinsip *least privilege*, ataupun peninjauan diff oleh manusia.

---

## Pelajaran Praktis

Jika Anda ingin agen koding AI bekerja secara konsisten di repositori nyata tanpa membuat proses review berubah menjadi kerja bersih-bersih, lima kebiasaan berikut memberi dampak paling besar bagi saya:

1. **Pisahkan aturan permanen dari prompt tugas.** Simpan tata kelola dalam ukuran ringkas, terkontrol versi, dan terpisah dari fitur yang sedang dikerjakan hari ini.
2. **Wajibkan ruang lingkup file yang disetujui sebelum pengeditan.** Berhenti di gerbang rencana implementasi mencegah salah paham sebelum puluhan file berubah.
3. **Jangan biarkan penulis menilai pekerjaannya sendiri.** Menjalankan review kode dan keamanan terpisah dalam mode *read-only* menangkap celah nyata—mulai dari kliping SVG hingga cakupan izin CI—yang mudah terlewat saat implementasi.
4. **Terapkan sikap *fail-closed* terhadap rahasia dan jauhkan kredensial nyata.** Padukan pengaman pre-tool dengan pemindai teredaksi (`gitleaks --redact`) pada perubahan *staged* sebelum setiap commit.
5. **Laporkan status verifikasi secara jujur.** Bedakan apa yang benar-benar dijalankan di runtime atau peramban nyata dari apa yang baru diperiksa secara statis, dan jangan menyembunyikan celah di balik klaim lulus yang generik.
