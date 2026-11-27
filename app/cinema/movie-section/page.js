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
        <div className="w-full h-full pt-10 flex flex-col items-center bg-slate-100 rounded-xl">
          <div className="text-3xl text-black font-bold mb-3">MOVIES</div>
          <div className="flex gap-5 justify-center flex-wrap">
            <Link
              href={`/cinema/ticket`}
              className="bg-white p-4 w-[44%] rounded-xl"
            >
              <div className="text-4xl">🚀</div>
              <div className="font-bold text-black">sansriin aylal</div>
              <div className="text-gray-400">🕑 14:00</div>
            </Link>
            <Link
              href={`/cinema/ticket`}
              className="bg-white p-4 w-[44%] rounded-xl"
            >
              <div className="text-4xl">🌲</div>
              <div className="font-bold text-black">Oin nuuts</div>
              <div className="text-gray-400">🕑 16:30</div>
            </Link>
            <Link
              href={`/cinema/ticket`}
              className="bg-white p-4 w-[44%] rounded-xl"
            >
              <div className="text-4xl">🌊</div>
              <div className="font-bold text-black">dalain aylal</div>
              <div className="text-gray-400">🕑 18:00</div>
            </Link>
            <Link
              href={`/cinema/ticket`}
              className="bg-white p-4 w-[44%] rounded-xl"
            >
              <div className="text-4xl">🐉</div>
              <div className="font-bold text-black">luu bid hoyr</div>
              <div className="text-gray-400">🕑 20:30</div>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
