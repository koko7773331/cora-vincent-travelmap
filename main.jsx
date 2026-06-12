import React from 'react';
import { createRoot } from 'react-dom/client';
import { Compass, Heart, MapPin, Navigation, Sparkles } from 'lucide-react';
import './styles.css';

const beenPlaces = [
  {
    country: 'Australia',
    places: ['Brisbane', 'Gold Coast'],
    position: 'lg:col-start-3 lg:row-start-3',
  },
  {
    country: 'New Zealand',
    places: ['Queenstown', 'Christchurch', 'Wanaka', 'Lake Tekapo', 'Mount Cook'],
    position: 'lg:col-start-4 lg:row-start-4',
  },
  {
    country: 'China',
    places: ['Shanghai', 'Suzhou', 'Moganshan', 'Chongqing', 'Wenzhou'],
    position: 'lg:col-start-2 lg:row-start-2',
  },
];

const nextPlaces = [
  {
    country: 'United Kingdom',
    places: ['Manchester'],
  },
];

function HeroMap() {
  return (
    <div className="relative mx-auto aspect-[1.15] w-full max-w-[530px] overflow-hidden rounded-[28px] border border-white/70 bg-[#f8ead6]/80 shadow-soft backdrop-blur">
      <div className="absolute inset-0 map-paper" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 540 470" role="img" aria-label="Stylized travel route">
        <path
          d="M92 292 C164 192, 230 342, 284 226 S392 106, 444 184"
          fill="none"
          stroke="#d46a3a"
          strokeDasharray="8 12"
          strokeLinecap="round"
          strokeWidth="5"
        />
        <path
          d="M274 222 C316 186, 356 168, 444 184"
          fill="none"
          stroke="#7f5aa6"
          strokeDasharray="5 13"
          strokeLinecap="round"
          strokeWidth="4"
        />
      </svg>

      <Pin className="left-[15%] top-[60%]" label="Australia" tone="been" />
      <Pin className="left-[50%] top-[44%]" label="New Zealand" tone="been" />
      <Pin className="left-[32%] top-[27%]" label="China" tone="been" />
      <Pin className="left-[77%] top-[33%]" label="Manchester" tone="next" />

      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/68 px-4 py-3 text-sm text-rosewood shadow-sm backdrop-blur">
        <span className="flex items-center gap-2 font-semibold">
          <Heart className="h-4 w-4 fill-terracotta text-terracotta" />
          Our little world map
        </span>
        <Navigation className="h-4 w-4 text-lilac" />
      </div>
    </div>
  );
}

function Pin({ className, label, tone }) {
  const isNext = tone === 'next';

  return (
    <div className={`pin absolute ${className}`}>
      <div
        className={`grid h-11 w-11 place-items-center rounded-full shadow-lg ${
          isNext ? 'bg-lilac text-white' : 'bg-terracotta text-white'
        }`}
      >
        <MapPin className="h-6 w-6 fill-white/20" />
      </div>
      <span
        className={`mt-2 block rounded-full bg-white/78 px-3 py-1 text-xs font-bold shadow-sm backdrop-blur ${
          isNext ? 'text-lilac' : 'text-rosewood'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

function PlaceCard({ country, places, future = false }) {
  return (
    <article
      className={`group rounded-2xl border bg-white/72 p-5 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/90 ${
        future ? 'border-lilac/25' : 'border-terracotta/20'
      }`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h3 className="font-display text-2xl text-night">{country}</h3>
        <div
          className={`grid h-10 w-10 place-items-center rounded-full transition group-hover:scale-110 ${
            future ? 'bg-lilac/12 text-lilac' : 'bg-terracotta/12 text-terracotta'
          }`}
        >
          {future ? <Sparkles className="h-5 w-5" /> : <MapPin className="h-5 w-5" />}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {places.map((place) => (
          <span
            key={place}
            className={`rounded-full px-3 py-1.5 text-sm font-semibold ${
              future ? 'bg-lilac/10 text-lilac' : 'bg-[#f7d8bf] text-rosewood'
            }`}
          >
            {place}
          </span>
        ))}
      </div>
    </article>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-cream text-night">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(212,106,58,0.16),transparent_32%),radial-gradient(circle_at_82%_18%,rgba(127,90,166,0.13),transparent_30%),linear-gradient(135deg,#fbf2e4,#f6dfc2_55%,#fff7ed)]" />

      <section className="mx-auto grid min-h-[58vh] max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-[1fr_0.92fr] lg:py-14">
        <div className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-terracotta/20 bg-white/55 px-4 py-2 text-sm font-bold text-rosewood shadow-sm">
            <Compass className="h-4 w-4 text-terracotta" />
            Cora & Vincent
          </div>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.03] text-night sm:text-6xl lg:text-7xl">
            Cora & Vincent&apos;s Travel Map
          </h1>
          <p className="mt-5 max-w-xl text-xl leading-8 text-rosewood/86 sm:text-2xl">
            Places we&apos;ve been. Places we&apos;re dreaming of.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-bold">
            <span className="rounded-full bg-terracotta px-4 py-2 text-white shadow-sm">Been together</span>
            <span className="rounded-full bg-lilac px-4 py-2 text-white shadow-sm">Dreaming next</span>
          </div>
        </div>

        <HeroMap />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-12 sm:px-8 lg:pb-16">
        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-terracotta">Our route so far</p>
            <h2 className="font-display text-3xl text-night sm:text-4xl">Places We&apos;ve Been</h2>
          </div>
          <div className="rounded-full bg-white/60 px-4 py-2 text-sm font-semibold text-rosewood shadow-sm">
            14 memories across 3 countries
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {beenPlaces.map((item) => (
            <PlaceCard key={item.country} {...item} />
          ))}
        </div>

        <div className="mt-6 grid items-stretch gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          {nextPlaces.map((item) => (
            <PlaceCard key={item.country} {...item} future />
          ))}

          <div className="relative overflow-hidden rounded-2xl border border-lilac/20 bg-[#eef0ff]/70 p-5 shadow-soft">
            <div className="absolute inset-y-0 right-0 w-1/2 route-lines opacity-60" />
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lilac">Where We&apos;re Going Next</p>
            <h2 className="mt-1 font-display text-3xl text-night sm:text-4xl">Manchester, we&apos;re on our way.</h2>
            <p className="mt-3 max-w-xl text-base leading-7 text-[#51445f]">
              The next pin on the map, waiting for new streets, soft skies, and another chapter together.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
