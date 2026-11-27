import Link from "next/link";
export default async function Home() {
  const response = await fetch(
    `https://dummyjson.com/products/category/smartphones`,
  );
  const data = await response.json();
  const phoneList = data.products;
  console.log(data.products);

  return (
    <main className="bg-slate-300 flex flex-col items-center p-10 h-screen">
      <div>
        <div className="text-xl font-bold text-black w-full">📱 Utasnuud</div>
        <div className="text-sm text-gray-500 w-full mb-3">16 utas</div>
        <div className="grid grid-cols-4 gap-4">
          {phoneList.map((phone, index) => {
            return (
              <Link
                href={`/phone/phones/${phone.id}`}
                key={index}
                className="text-black bg-slate-200 rounded-xl p-2 border-solid border-2 border-slate-400"
              >
                <img
                  src={phone.thumbnail || phone.images[0]}
                  alt={phone.title}
                  className="w-full h-40 object-contain mb-2"
                />
                <div>{phone.title}</div>
                <div>{phone.price}$</div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
