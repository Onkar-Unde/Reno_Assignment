import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide text-white cursor-pointer">
            📢 Notice Board
          </h1>
        </Link>

        {/* Add Button */}
        <Link href="/add">
          <button className="bg-white text-blue-700 font-semibold rounded-xl shadow transition-all duration-300 hover:scale-105 hover:bg-gray-100
            px-3 py-2 text-sm
            sm:px-4 sm:py-2 sm:text-base
            md:px-5 md:py-2.5">

            <span className="sm:hidden">➕</span>

            <span className="hidden sm:inline">
              ➕ Add Notice
            </span>

          </button>
        </Link>

      </div>
    </nav>
  );
}