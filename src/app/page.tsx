// app/pinterest/page.tsx
"use client";

import React from "react";

export const SITE_CONFIG = {
  siteKey: "pinterest",
  title: "Pinterest — Hassan",
  heroTitle: "Find new ideas with Hassan",
  heroSubtitle:
    "Discover recipes, style inspiration, projects, and more — all by Hassan.",
  pins: [
    {
      title: "Modern Interior",
      img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Food Art",
      img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Travel Goals",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Fashion Design",
      img: "https://images.unsplash.com/photo-1520975922071-a0b88f1c1c3a?auto=format&fit=crop&w=600&q=80"
    },
    {
      title: "Creative Workspace",
      img: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

const Header: React.FC = () => (
  <header className="bg-white border-b sticky top-0 z-50">
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-red-600">Pinterest Hassan</h1>
      <input
        type="text"
        placeholder="Search Hassan's ideas"
        className="px-4 py-2 border rounded-full w-1/2"
      />
      <div className="flex gap-4 text-sm">
        <a href="#">Home</a>
        <a href="#">Explore</a>
        <a href="#">Profile</a>
      </div>
    </div>
  </header>
);

const Hero: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="bg-red-50 text-center">
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-red-600">{config.heroTitle}</h2>
      <p className="mt-3 text-lg text-gray-700">{config.heroSubtitle}</p>
    </div>
  </section>
);

const PinCard: React.FC<{ title: string; img: string }> = ({ title, img }) => (
  <div className="break-inside-avoid mb-6">
    <img
      src={img}
      alt={title}
      className="w-full rounded-lg shadow-md hover:opacity-90 transition"
    />
    <p className="mt-2 text-sm text-gray-600">by Hassan — {title}</p>
  </div>
);

const Pins: React.FC<{ config: typeof SITE_CONFIG }> = ({ config }) => (
  <section className="px-6 py-10 bg-gray-50">
    <div className="max-w-7xl mx-auto columns-2 md:columns-4 gap-4">
      {config.pins.map((p, i) => (
        <PinCard key={i} {...p} />
      ))}
    </div>
  </section>
);

const Footer: React.FC = () => (
  <footer className="bg-white border-t">
    <div className="max-w-7xl mx-auto px-6 py-10 text-sm text-gray-600 flex flex-col md:flex-row justify-between">
      <p>© {new Date().getFullYear()} Hassan on Pinterest Clone</p>
      <div className="flex gap-4">
        <a href="#">About</a>
        <a href="#">Business</a>
        <a href="#">Privacy</a>
      </div>
    </div>
  </footer>
);

export default function Page() {
  const config = SITE_CONFIG;
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header />
      <Hero config={config} />
      <Pins config={config} />
      <Footer />
    </div>
  );
}
