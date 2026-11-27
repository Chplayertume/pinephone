"use client";

import Link from "next/link";

const API = `https://pokeapi.co/api/v2/pokemon/`;

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-100 px-3 py-12 text-white">
      <div className="w-120 h-110 flex flex-col p-5 bg-slate-900 rounded-xl">
        <div className="w-full flex gap-10 rounded-xl mb-3">
          <Link href={`/cinema`}>🎬 PineCinema</Link>
          <Link href={`/cinema/movie-section`}>movies</Link>
          <Link href={`/cinema/about-us`}>about us</Link>
        </div>
        <div className="w-full h-full pt-10 flex flex-col bg-slate-100 rounded-xl p-4">
          <div className="text-black text-2xl mb-2 font-bold">About Us</div>
          <div className="text-black text-sm">
            Location: Sukhbaatar district
          </div>
          <div className="text-black text-sm">
            Schedule: everyday 10:00 - 22:00
          </div>
          <div className="text-black text-sm mb-5">Number: 7700-0000</div>
          <Link href={`/cinema/movie-section`} className="text-blue-500">
            ← back to movies
          </Link>
        </div>
      </div>
    </main>
  );
}
