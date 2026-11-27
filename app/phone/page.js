import Link from "next/link";
export default function Home() {
  const data = `https://dummyjson.com/products/category/smartphones`;
  return (
    <main className="bg-slate-200 flex flex-col items-center p-20 h-screen">
      <div className="text-3xl font-bold text-black">📱 Pine Phone Shop</div>
      <div className="text-gray-600 text-sm mb-5">shine utsaa endees songo</div>
      <Link href={`/phone/phones`} className={`bg-black py-2 px-4 rounded-xl`}>
        utasnuud uzeh →
      </Link>
    </main>
  );
}
