"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-white">
          JGUNI
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">

          <a href="#">Programs</a>
          <a href="#">Campus</a>
          <a href="#">Innovation</a>
          <a href="#">Placements</a>
          <a href="#">Contact</a>

        </div>

        <button className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-full">
          Apply Now
        </button>

      </div>

    </nav>
  );
}