import Link from "next/link";

export default async function ProductDetail({ params }) {
  const { id } = await params;
  const response = await fetch(`	https://dummyjson.com/products/${id}`);
  const phone = await response.json();
  if (!response.ok) {
    return (
      <div className="text-center text-3xl text-white mt-40">
        aldaa garsan 😢
      </div>
    );
  } else {
    return (
      <main className="min-h-screen bg-slate-50 p-8 text-black">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/phone/phones"
            className="text-blue-600 underline text-sm"
          >
            ← Утаснууд руу буцах
          </Link>
          <div className="bg-white rounded-2xl p-8 mt-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="flex justify-center">
              <img
                src={phone.thumbnail}
                alt={phone.title}
                className="h-80 object-contain"
              />
            </div>
            <div>
              <div className="text-xs text-gray-400 uppercase">
                {phone.brand}
              </div>
              <h1 className="text-3xl font-bold mt-1">{phone.title}</h1>
              <div className="text-sm text-gray-600 mt-2">
                ⭐ {phone.rating}
              </div>
              <p className="text-gray-500 text-sm mt-4 leading-relaxed">
                {phone.description}
              </p>
              <div className="text-3xl font-bold mt-6">${phone.price}</div>
            </div>
          </div>
        </div>
      </main>
    );
  }
}
