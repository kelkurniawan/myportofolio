# Changelog

Semua perubahan penting pada project portfolio ini akan didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/),
dan project ini menggunakan [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed
- Brand logo di Navbar dan Footer diubah dari "Michael" menjadi "Kelkurniawan" (selaras dengan domain `kelkurniawan.com`).
- **Migrasi sistem animasi dari Framer Motion ke CSS + IntersectionObserver.** Framer Motion 12 tidak menjalankan animasi di stack Next.js 16 + React 19 + Turbopack (mount & scroll animation stuck di state awal, di dev maupun production). Diganti dengan: komponen `Reveal` (scroll-triggered via IntersectionObserver), CSS keyframes untuk entrance Hero/Navbar, CSS grid-rows untuk accordion, dan rAF untuk custom cursor. Hasil: bundle lebih kecil, animasi jalan deterministik di semua environment.
- Input form Contact memakai background `--card` agar kontras terhadap section (sebelumnya menyatu dengan background di dark mode).

### Removed
- Nomor WhatsApp/telepon disembunyikan dari Contact section dan dihapus dari `lib/data.ts`.
- Dependency `framer-motion` di-uninstall.

---

## [0.1.0] - 2026-06-13

### Added
- Setup awal portfolio website dengan Next.js 16, TypeScript, Tailwind CSS, dan Framer Motion.
- **Hero section** — animated typing roles, gradient name, social links, tombol View Projects & Download CV.
- **About section** — placeholder foto profil, floating tags (AI-Augmented, Available), stats counter.
- **Skills section** — 9 kategori tech stack dalam card grid dengan gradient icons.
- **Experience section** — timeline accordion expandable (PT Sucor Sekuritas, PT Sistema Datapilar, PT Vidio).
- **Projects section** — grid layout dengan expand details, GitHub links, dan placeholder "more coming soon".
- **Education section** — BINUS degree + Progate certification.
- **Contact section** — form EmailJS + info kontak langsung.
- **Footer** — social links + copyright.
- Dark/Light mode toggle (next-themes), default dark.
- Custom animated cursor (desktop only).
- CV PDF downloadable di `public/cv/Michael_CV_v2.pdf`.
- Custom SVG icons untuk GitHub & LinkedIn (`components/icons.tsx`).

### Notes / Pending Setup
- **EmailJS** belum dikonfigurasi — ganti `SERVICE_ID`, `TEMPLATE_ID`, `PUBLIC_KEY` di `components/Contact.tsx`.
- **Foto profil** belum ditambahkan — letakkan di `public/profile.jpg` lalu update `components/About.tsx`.
- **Deploy** ke Vercel belum dilakukan.
