export default function Theme1Page() {
  return (
    <div className="p-8 max-w-3xl mx-auto my-8 font-sans bg-white text-gray-900">
      <h1 className="text-3xl font-bold mb-4">Minimalist Theme</h1>
      <p className="mb-4">Clean, simple, and focused on content.</p>
      <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
        Click Me
      </button>
      <ul className="mt-6 list-disc pl-5">
        <li>Simple List</li>
        <li>Neat Layout</li>
        <li>Sans-serif font</li>
      </ul>
    </div>
  );
}
