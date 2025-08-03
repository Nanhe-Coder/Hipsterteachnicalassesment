export default function Theme3Page() {
  return (
    <div className="p-6 font-pacifico bg-pink-100 min-h-screen">
      <h1 className="text-4xl text-center text-pink-700 mb-8">Playful Colorful Theme</h1>
      <div className="grid gap-6 md:grid-cols-3 sm:grid-cols-2">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="bg-white p-6 rounded shadow hover:scale-105 transition transform">
            <h2 className="text-xl text-blue-600">Card {n}</h2>
            <p>Colorful and fun layout using Pacifico font.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
