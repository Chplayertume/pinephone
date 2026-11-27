"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#eef2f6] px-4 py-10 text-slate-900 flex flex-col items-center">
      <Link href="/pokemon">PokemonPage</Link>
      <Link href="/cinema">Cinema</Link>
      <Link href={"/phone"}>Phone</Link>
    </main>
  );
}
