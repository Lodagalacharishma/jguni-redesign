"use client";

import { motion } from "framer-motion";
import { Code, Shield, Brain, Briefcase, Database, Palette } from "lucide-react";

const programs = [
  {
    title: "AI & Data Science",
    icon: Brain,
  },
  {
    title: "Cyber Security",
    icon: Shield,
  },
  {
    title: "Business Management",
    icon: Briefcase,
  },
  {
    title: "Full Stack Development",
    icon: Code,
  },
  {
    title: "Cloud Computing",
    icon: Database,
  },
  {
    title: "UI/UX Design",
    icon: Palette,
  },
];

export default function Programs() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-[4px] mb-4">
            Academic Programs
          </p>

          <h2 className="text-5xl font-bold">
            Explore Our Programs
          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl hover:border-purple-500/50 transition"
              >

                <div className="w-16 h-16 rounded-2xl bg-purple-600/20 flex items-center justify-center mb-6">
                  <Icon className="text-purple-400" size={32} />
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {program.title}
                </h3>

                <p className="text-gray-400">
                  Industry-focused curriculum designed for future-ready careers.
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}