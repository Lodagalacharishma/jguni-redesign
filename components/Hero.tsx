"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-pink-900/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="uppercase tracking-[5px] text-purple-400 mb-4">
            Future Ready Education
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Build The Future With Modern Learning
          </h1>

          <p className="text-gray-400 mt-6 text-lg">
            Industry-driven programs, immersive learning, and innovative experiences designed for tomorrow’s leaders.
          </p>

          <div className="flex gap-4 mt-8">

            <button className="bg-purple-600 hover:bg-purple-700 transition px-6 py-3 rounded-full">
              Explore Programs
            </button>

            <button className="border border-white/20 hover:bg-white/10 transition px-6 py-3 rounded-full">
              Campus Tour
            </button>

          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 gap-6"
        >

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl">
            <h2 className="text-4xl font-bold">
              20K+
            </h2>
            <p className="text-gray-400 mt-2">
              Students
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl mt-12">
            <h2 className="text-4xl font-bold">
              95%
            </h2>
            <p className="text-gray-400 mt-2">
              Placements
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl">
            <h2 className="text-4xl font-bold">
              120+
            </h2>
            <p className="text-gray-400 mt-2">
              Mentors
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl mt-12">
            <h2 className="text-4xl font-bold">
              50+
            </h2>
            <p className="text-gray-400 mt-2">
              Industry Partners
            </p>
          </div>

        </motion.div>

      </div>

    </section>
  );
}