import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-green-600 hover:text-green-500 transition">
          Rick & Morty
        </Link>
        <nav className="space-x-6">
          <Link href="/" className="text-gray-700 hover:text-green-600 font-medium transition">
            Home
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-green-600 font-medium transition">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}