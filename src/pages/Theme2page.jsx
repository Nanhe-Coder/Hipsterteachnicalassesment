export default function Theme2Page() {
  return (
    <div className="flex min-h-screen font-serif bg-gray-900 text-white">
      <aside className="w-64 bg-gray-800 p-6">
        <nav>
          <h2 className="text-xl font-bold mb-4">Sidebar</h2>
          <ul>
            <li className="mb-2">Dashboard</li>
            <li className="mb-2">Profile</li>
            <li>Settings</li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-4">Dark Theme</h1>
        <p className="mb-4">Bold and elegant with serif fonts and sidebar navigation.</p>
        <button className="px-4 py-2 bg-purple-600 rounded hover:bg-purple-700 transition">
          Explore
        </button>
      </main>
    </div>
  );
}
