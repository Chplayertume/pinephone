"use client";

const API = `https://pokeapi.co/api/v2/pokemon/`;

export default function PokemonPage() {
  // const pickRandom = () => {
  //   const id = Math.floor(Math.random() * 20) + 1;
  //   const API = `https://pokeapi.co/api/v2/pokemon/${id}/`;
  // };
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-900 px-6 py-12 text-white">
      <h1 className="text-3xl font-bold">⚡ Покемон карт</h1>

      <div className="flex h-[440px] w-80 flex-col items-center justify-center rounded-3xl bg-white p-6 text-slate-900 shadow-xl"></div>

      <button
        onClick={pickRandom}
        className="rounded-xl bg-yellow-400 px-8 py-3 text-lg font-bold text-slate-900 hover:bg-yellow-300 disabled:opacity-50"
      >
        🎲 Санамсаргүй
      </button>
    </main>
  );
}
