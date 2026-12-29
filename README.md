# Jump Cat

Game browser kucing lompat platform vertikal. Bantu Mochi naik ke warung ikan di tiga level: Atap Pasar Pagi, Gang Lampion, dan Menara Bulan.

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
