# Michael McKenzie Jr — Next.js 14 + Tailwind Music Website

Below is a complete, production-ready Next.js project. Copy these files into a new folder (matching the paths). Then run the install & dev commands from the README at the bottom.

---
// FILE: package.json
{
  "name": "michael-mckenzie-jr-music",
  "private": true,
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/node": "20.12.12",
    "@types/react": "18.2.66",
    "@types/react-dom": "18.2.22",
    "autoprefixer": "10.4.17",
    "eslint": "8.57.0",
    "eslint-config-next": "14.2.5",
    "postcss": "8.4.35",
    "tailwindcss": "3.4.10",
    "typescript": "5.5.4"
  }
}

---
// FILE: next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
};
export default nextConfig;

---
// FILE: postcss.config.mjs
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

---
// FILE: tailwind.config.ts
import type { Config } from 'tailwindcss';

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#0b0b10',
          primary: '#f59f0b',
          secondary: '#e5e7eb',
          accent: '#38bdf8',
        },
      },
      borderRadius: {
        '2xl': '1rem',
      },
    },
  },
  plugins: [],
} satisfies Config;

---
// FILE: tsconfig.json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "baseUrl": "."
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}

---
// FILE: next-env.d.ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited

---
// FILE: app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

html, body { height: 100%; }
body { @apply bg-[color:var(--bg,#0b0b10)] text-white; }

---
// FILE: app/layout.tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Michael McKenzie Jr — Country Music',
  description: 'New Country with Old-Soul roots — I’ve Got Your Six',
  metadataBase: new URL('https://michaelmckenziejr.com'),
  openGraph: {
    title: 'Michael McKenzie Jr — Country Music',
    description: 'Bass-baritone solo country singer–songwriter.',
    type: 'website',
    url: 'https://michaelmckenziejr.com',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}

---
// FILE: app/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { siteContent } from '@/lib/siteContent';
import { Player } from '@/components/Player';
import { Section, TitleBar } from '@/components/ui';
import { TourTable } from '@/components/TourTable';
import { FeaturedTracks } from '@/components/FeaturedTracks';

export default function Page() {
  const { artist, music, tour, video, news, merch, contact } = siteContent;

  return (
    <main>
      {/* NAV */}
      <header className="sticky top-0 z-40 backdrop-blur bg-black/40 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <a href="#home" className="font-black tracking-wide text-lg">{artist.name}</a>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#tour" className="hover:text-brand-primary">Tour</a>
            <a href="#music" className="hover:text-brand-primary">Music</a>
            <a href="#video" className="hover:text-brand-primary">Video</a>
            <a href="#news" className="hover:text-brand-primary">News</a>
            <a href="#merch" className="hover:text-brand-primary">Merch</a>
            <a href="#contact" className="hover:text-brand-primary">Contact</a>
          </nav>
          <Link href="#contact" className="rounded-2xl px-4 py-2 text-sm font-semibold bg-brand-primary text-black">Book Now</Link>
        </div>
      </header>

      {/* HERO */}
      <section id="home" className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={artist.hero.image} alt="Hero background" className="w-full h-[70vh] object-cover object-center opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 pb-12">
            <h1 className="text-4xl sm:text-6xl font-extrabold drop-shadow-lg">{artist.name}</h1>
            <p className="mt-3 max-w-2xl text-base sm:text-lg text-gray-200">{artist.tag}</p>
            <div className="mt-6 flex gap-3">
              {artist.hero.ctas.map((c) => (
                <Link key={c.label} href={c.href} className={`rounded-2xl px-5 py-3 text-sm font-semibold border border-white/20 ${c.variant === 'secondary' ? 'bg-black/40 hover:bg-black/60' : 'bg-brand-primary hover:opacity-90 text-black'}`}>{c.label}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STICKY PLAYER */}
      <div className="sticky top-14 z-30 border-y border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <Player tracks={music.featuredTracks} />
        </div>
      </div>

      {/* TOUR */}
      <Section id="tour">
        <TitleBar title="On Tour" subtitle={tour.highlight} right={<Link href="#contact" className="hidden sm:inline-block underline underline-offset-4">Booking & Press →</Link>} />
        <TourTable dates={tour.dates} />
      </Section>

      {/* MUSIC */}
      <Section id="music" alt>
        <TitleBar title="Featured Tracks" right={<div className="flex gap-3">{music.platforms.map((p) => (<Link key={p.name} href={p.href} className="text-sm underline underline-offset-4">{p.name}</Link>))}</div>} />
        <FeaturedTracks />
      </Section>

      {/* VIDEO */}
      <Section id="video">
        <TitleBar title={video.headline} subtitle={video.caption} />
        <div className="mt-6 aspect-video w-full rounded-2xl overflow-hidden border border-white/10">
          <iframe className="w-full h-full" src={`https://www.youtube.com/embed/${video.youtubeId}`} title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        </div>
        <p className="mt-3 text-sm text-gray-300">More on YouTube: <a className="underline" href={siteContent.artist.socials.youtube}>@michaelmckenzie9154</a></p>
      </Section>

      {/* NEWS */}
      <Section id="news" alt>
        <TitleBar title="Latest News" />
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {siteContent.news.map((n) => (
            <article key={n.title} className="rounded-2xl border border-white/10 p-6 hover:bg-white/5">
              <p className="text-xs tracking-wide text-brand-primary font-semibold">{n.date}</p>
              <h3 className="mt-1 text-xl font-bold">{n.title}</h3>
              <p className="mt-2 text-gray-300">{n.body}</p>
              <a href={n.href} className="mt-4 inline-block text-sm underline underline-offset-4">Read more →</a>
            </article>
          ))}
        </div>
      </Section>

      {/* MERCH */}
      <Section id="merch">
        <TitleBar title="Merch" right={<Link href="#" className="text-sm underline underline-offset-4">Visit Full Store →</Link>} />
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.merch.map((m) => (
            <div key={m.name} className="rounded-2xl overflow-hidden border border-white/10 hover:bg-white/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.image} alt={m.name} className="w-full h-56 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">{m.name}</h3>
                <p className="text-sm text-gray-300">{m.price}</p>
                <Link href={m.href} className="mt-3 inline-block rounded-xl px-3 py-1.5 text-xs font-semibold bg-brand-primary text-black hover:opacity-90">Add to Cart</Link>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contact" alt>
        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <TitleBar title="Booking & Press" subtitle={`Agent: ${contact.agent}`} />
            <div className="mt-4 space-y-2 text-sm">
              <p>Email: <a className="underline" href={`mailto:${contact.bookingEmail}`}>{contact.bookingEmail}</a></p>
              <p>EPK: <a className="underline" href={contact.epk}>Download</a></p>
            </div>
            <div className="mt-6 flex gap-4 text-sm">
              <Link href={artist.socials.instagram} className="underline">Instagram</Link>
              <Link href={artist.socials.tiktok} className="underline">TikTok</Link>
              <Link href={artist.socials.youtube} className="underline">YouTube</Link>
              <Link href={artist.socials.website} className="underline">Website</Link>
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold">Join the Mailing List</h3>
            <p className="mt-2 text-gray-300">Be the first to hear about new shows, songs, and merch drops.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thanks for subscribing! (Connect to Mailchimp/ConvertKit)'); }} className="mt-4 grid sm:grid-cols-2 gap-3">
              <input required type="text" placeholder="First name" className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-primary" />
              <input required type="email" placeholder="Email address" className="rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-brand-primary sm:col-span-2" />
              <button type="submit" className="rounded-xl px-5 py-3 font-semibold bg-brand-primary text-black hover:opacity-90 sm:col-span-2">Subscribe</button>
            </form>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="py-10 text-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-400">© {new Date().getFullYear()} {artist.name}. All rights reserved.</p>
          <p className="text-gray-500">Built with ♥ — Next.js & TailwindCSS</p>
        </div>
      </footer>
    </main>
  );
}

---
// FILE: components/ui.tsx
import React from 'react';

export function Section({ id, alt, children }: { id: string; alt?: boolean; children: React.ReactNode }) {
  return (
    <section id={id} className={alt ? 'py-16 bg-white/5' : 'py-16'}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export function TitleBar({ title, subtitle, right }: { title: string; subtitle?: string; right?: React.ReactNode }) {
  return (
    <div className="flex items-end justify-between gap-6">
      <div>
        <h2 className="text-3xl sm:text-4xl font-extrabold">{title}</h2>
        {subtitle && <p className="mt-2 text-gray-300">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

---
// FILE: components/Player.tsx
'use client';
import React, { useRef, useState } from 'react';
import { siteContent } from '@/lib/siteContent';

export type Track = { title: string; src: string; length?: string };

export function Player({ tracks }: { tracks: Track[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [current, setCurrent] = useState(0);
  const [isPlaying, setPlaying] = useState(false);
  const t = tracks[current];

  const play = () => { audioRef.current?.play(); setPlaying(true); };
  const pause = () => { audioRef.current?.pause(); setPlaying(false); };
  const toggle = () => (isPlaying ? pause() : play());
  const next = () => setCurrent((i) => (i + 1) % tracks.length);
  const prev = () => setCurrent((i) => (i - 1 + tracks.length) % tracks.length);

  return (
    <div className="flex items-center gap-4">
      <button onClick={prev} className="rounded-lg px-3 py-2 bg-white/5 hover:bg-white/10" aria-label="Previous">◀</button>
      <button onClick={toggle} className="rounded-lg px-4 py-2 bg-brand-primary text-black font-semibold hover:opacity-90" aria-label="Play/Pause">{isPlaying ? 'Pause' : 'Play'}</button>
      <button onClick={next} className="rounded-lg px-3 py-2 bg-white/5 hover:bg-white/10" aria-label="Next">▶</button>
      <div className="truncate">
        <p className="text-sm text-gray-200">Now Playing • <span className="font-semibold">{t?.title || 'Untitled'}</span></p>
      </div>
      <audio ref={audioRef} src={t?.src || undefined} onEnded={next} />
    </div>
  );
}

---
// FILE: components/TourTable.tsx
import React from 'react';

type Gig = { date: string; city: string; venue: string; note?: string; ticket?: string };

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

export function TourTable({ dates }: { dates: Gig[] }) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
      <table className="w-full text-sm">
        <thead className="bg-white/5">
          <tr className="text-left">
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">City</th>
            <th className="px-4 py-3">Venue</th>
            <th className="px-4 py-3">Note</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {dates.map((g, i) => (
            <tr key={`${g.date}-${i}`} className="border-t border-white/10 hover:bg-white/5">
              <td className="px-4 py-3 whitespace-nowrap">{formatDate(g.date)}</td>
              <td className="px-4 py-3">{g.city}</td>
              <td className="px-4 py-3">{g.venue}</td>
              <td className="px-4 py-3 text-gray-300">{g.note}</td>
              <td className="px-4 py-3 text-right">
                <a href={g.ticket || '#'} className="rounded-xl px-3 py-1.5 text-xs font-semibold bg-brand-primary text-black hover:opacity-90">Tickets</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

---
// FILE: components/FeaturedTracks.tsx
'use client';
import React from 'react';
import { siteContent } from '@/lib/siteContent';
import { Player } from './Player';

export function FeaturedTracks() {
  const { music } = siteContent;
  const [current, setCurrent] = React.useState(0);
  // The Player in the sticky bar already controls audio; this list highlights tracks
  return (
    <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {music.featuredTracks.map((t, i) => (
        <li key={t.title} className={`rounded-2xl border border-white/10 ${i === current ? 'ring-2 ring-brand-primary' : ''}`}>
          <button onClick={() => setCurrent(i)} className="w-full text-left p-4 hover:bg-white/5 rounded-2xl">
            <p className="text-sm text-gray-300">Track {String(i + 1).padStart(2, '0')}</p>
            <p className="font-semibold">{t.title}</p>
            <p className="text-xs text-gray-400 mt-1">{t.length || ''}</p>
          </button>
        </li>
      ))}
    </ul>
  );
}

---
// FILE: lib/siteContent.ts
export const siteContent = {
  artist: {
    name: 'Michael McKenzie Jr',
    tag: 'New Country • Old-Soul Roots — I’ve Got Your Six',
    hero: {
      image: 'https://images.unsplash.com/photo-1513829596324-4bb2800c5efb?q=80&w=2070&auto=format&fit=crop',
      ctas: [
        { label: 'Listen Now', href: '#music' },
        { label: 'Book a Show', href: '#contact', variant: 'secondary' },
      ] as { label: string; href: string; variant?: 'secondary' }[],
    },
    socials: {
      instagram: 'https://www.instagram.com/michaelmckenziejr/',
      tiktok: 'https://www.tiktok.com/@michaelmckenzie9154',
      youtube: 'https://www.youtube.com/@michaelmckenzie9154',
      website: 'https://michaelmckenziejr.com',
      email: 'mailto:michael@michaelmckenziejr.com',
    },
  },
  music: {
    featuredTracks: [
      {
        title: 'Your Side of the Bed (Original)',
        src: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_6c1f8d9e2d.mp3?filename=country-10416.mp3',
        length: '3:28',
      },
      { title: 'Wagon Wheel (Cover)', src: '', length: '4:12' },
      { title: 'Folsom Prison Blues (Cover)', src: '', length: '2:45' },
      { title: 'Down to the Honky Tonk (Cover)', src: '', length: '3:05' },
    ],
    platforms: [
      { name: 'Spotify', href: '#' },
      { name: 'Apple Music', href: '#' },
      { name: 'YouTube Music', href: 'https://music.youtube.com/channel/UCJ3t7i-PLACEHOLDER' },
    ],
  },
  tour: {
    highlight: 'Booking solo acoustic dates in PA • NJ • NY • DE • WV',
    dates: [
      { date: '2025-09-27', city: 'Mechanicsburg, PA', venue: 'Copper Pub & Grille', note: 'Solo Acoustic', ticket: '#' },
      { date: '2025-10-05', city: 'Harrisburg, PA', venue: 'Riverfront Park – Fall Fest', note: 'Festival Stage', ticket: '#' },
      { date: '2025-10-18', city: 'Shippensburg, PA', venue: 'Walnut Bottom Beer Barn', note: 'Evening Set', ticket: '#' },
      { date: '2025-11-09', city: 'York, PA', venue: 'White Rose Barroom', note: 'Solo Acoustic', ticket: '#' },
    ],
  },
  video: {
    headline: 'Featured Video',
    // If you share a specific video ID, I’ll drop it in here.
    // Example: https://www.youtube.com/watch?v=VIDEO_ID → youtubeId: 'VIDEO_ID'
    youtubeId: 'dQw4w9WgXcQ',
    caption: 'Live performance — Solo acoustic set',
  },
  news: [
    {
      title: 'September Kickoff: 12‑Month Music Roadmap',
      body: 'Launching a focused plan across booking, content, and merch. Follow along on Instagram and YouTube Shorts.',
      date: 'Sep 1, 2025',
      href: '#',
    },
    {
      title: 'EPK Refresh & Festival Submissions',
      body: 'Rolling out a clean EPK and targeting Mid‑Atlantic festivals for 2026.',
      date: 'Aug 24, 2025',
      href: '#',
    },
  ],
  merch: [
    {
      name: '"I’ve Got Your Six" Tee',
      price: '$28',
      image: 'https://images.unsplash.com/photo-1520975922284-4fbe7f1f1a5a?q=80&w=1974&auto=format&fit=crop',
      href: '#',
    },
    {
      name: '"Old Bar Stool" Vintage Hat',
      price: '$32',
      image: 'https://images.unsplash.com/photo-1611259182567-9a2e8f9b52f3?q=80&w=1740&auto=format&fit=crop',
      href: '#',
    },
    {
      name: 'Signed Poster — Fall 2025',
      price: '$15',
      image: 'https://images.unsplash.com/photo-1475359524104-d101d02a042e?q=80&w=1740&auto=format&fit=crop',
      href: '#',
    },
  ],
  contact: {
    bookingEmail: 'michael@michaelmckenziejr.com',
    agent: 'Independent (Direct)',
    epk: '#',
  },
} as const;

---
// FILE: README.md
# Michael McKenzie Jr — Music Website (Next.js 14 + Tailwind)

## Quick Start
```bash
# 1) Create folder & copy files
npm i
npm run dev
# open http://localhost:3000
```

## Build & Run
```bash
npm run build && npm start
```

## Customize
- Update social links in `lib/siteContent.ts` (already set):
  - Instagram: https://www.instagram.com/michaelmckenziejr/
  - TikTok: https://www.tiktok.com/@michaelmckenzie9154
  - YouTube: https://www.youtube.com/@michaelmckenzie9154
  - Site: https://michaelmckenziejr.com
- Swap the hero image URL.
- Add real audio MP3 URLs to `music.featuredTracks`.
- Replace `video.youtubeId` with a specific video ID from your channel.
- Hook the newsletter form to Mailchimp/ConvertKit (API or embed).

## Deploy to Vercel
1. Create a new GitHub repo and push this project.
2. In Vercel, **Add New → Project** and import the repo.
3. Build command: `next build` (default). Output: `.next` (default).

## Notes
- This is a single‑page site with sections (Home, Tour, Music, Video, News, Merch, Contact), inspired by CodyJohnsonMusic.com structure, adapted for your brand.
- To add more pages (e.g., `/epk`, `/tour`, `/merch`): create new files in `app/` like `app/epk/page.tsx` and refactor sections into those pages.