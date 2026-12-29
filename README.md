# Jump Cat

Game browser kucing lompat platform vertikal. Bantu Mochi naik ke warung ikan di empat level: Atap Pasar Pagi, Gang Lampion, Menara Bulan, dan Menara Kembang Api.

Main live: https://zmsg.my.id/jump-cat/

## Cara main

- Keyboard: `←` `→` atau `A`/`D` bergerak, `Spasi`/`↑`/`W` lompat, tekan lagi di udara untuk lompat kedua.
- HP: tombol kiri, kanan, LOMPAT, dan **JUMP 2x** (lompat dua kali langsung; keyboard `X`). Bisa juga geser di layar untuk arah dan ketuk untuk lompat.
- Koin bernilai 50, ikan 150. Platform biru bergerak, platform cokelat rapuh, duri dan jatuh mengurangi nyawa.
- Selesaikan level untuk membuka level berikutnya. Skor terbaik dan level terbuka tersimpan di browser.

## Jalankan lokal

```bash
npm run dev
```

Buka http://127.0.0.1:5178

## Struktur

- `src/game.js` loop, fisika, kamera, tabrakan, render dunia
- `src/cat.js` gambar kucing dan ikan original di canvas
- `src/levels.js` tiga level dan generator platform
- `src/audio.js` efek suara WebAudio, termasuk meow sintetis
- `src/main.js` input keyboard/sentuh dan UI

Dibangun dengan bantuan gamedev agent skills: router, game-loop, platformer, game-feel, input-systems, level-design, audio-design, dan web-game-playtest dari https://github.com/gamedev-skills/awesome-gamedev-agent-skills (Apache-2.0).

## Tema Tahun Baru 2027 (v1.1.0)

Default aktif: langit malam, kembang api, confetti, banner 2027, lampu warna di platform, dan topi pesta untuk Mochi. Tombol 🎆 di kanan atas berganti ke tema klasik; pilihan tersimpan di browser.

## Fitur v1.2.0 (gas semua 1-8)

1. Skin kucing Tahun Baru: Pesta, Emas, Biru Es, Malam (tersimpan).
2. Power-up 🚀 roket (terbang naik) & 🧲 magnet koin 8 detik.
3. Musuh anjing penjaga patroli di platform; injak dari atas untuk pingsan +100, kena samping mengurangi nyawa.
4. Level 4 Menara Kembang Api.
5. Mode Endless tanpa garis finis.
6. Leaderboard skor top 10 di perangkat ini (localStorage, bukan global).
7. Misi harian 3 misi berganti tiap hari, hadiah ikan masuk tabungan ikan.
8. Balapan 2 pemain satu perangkat: P1 A/D+W (X = JUMP 2x), P2 panah (↓ = JUMP 2x), tombol sentuh P1/P2 di HP. Bukan online.
