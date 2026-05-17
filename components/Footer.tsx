export default function Footer() {
    return (
      <footer className="border-t border-white/10 py-10 bg-black text-white">
  
        <div className="max-w-7xl mx-auto px-6 text-center">
  
          <h2 className="text-3xl font-bold text-purple-500">
            JGUNI
          </h2>
  
          <p className="text-gray-400 mt-4">
            Future-ready education platform built using Next.js & Tailwind CSS.
          </p>
  
          <div className="flex justify-center gap-6 mt-6 text-gray-400">
            <a href="#">Programs</a>
            <a href="#">Campus</a>
            <a href="#">Placements</a>
            <a href="#">Contact</a>
          </div>
  
          <p className="text-gray-500 mt-6 text-sm">
            © 2025 JG University. All rights reserved.
          </p>
  
        </div>
  
      </footer>
    );
  }