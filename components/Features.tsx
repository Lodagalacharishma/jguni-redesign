"use client";

import { motion } from "framer-motion";
import { Sparkles, GraduationCap, Globe, Briefcase } from "lucide-react";

const features = [
  {
    title: "Industry Driven Learning",
    description:
      "Learn through real-world projects and modern technologies used in the industry.",
    icon: Briefcase,
  },
  {
    title: "Global Exposure",
    description:
      "Collaborations with international institutions and industry leaders.",
    icon: Globe,
  },
  {
    title: "Expert Mentors",
    description:
      "Get guided by highly experienced faculty and industry professionals.",
    icon: GraduationCap,
  },
  {
    title: "Innovation Culture",
    description:
      "Encouraging creativity, startups, research, and innovation across domains.",
    icon: Sparkles,
  },
];

export default function Features() {
  return (
    <section className="py-32 px-6 bg-gradient-to-b from-black to-zinc-950">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-purple-400 mb-4">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold">
            Future Ready University
          </h2>

        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-10 rounded-3xl hover:border-purple-500/40 transition"
              >

                <div className="w-16 h-16 rounded-2xl bg-purple-600/20 flex items-center justify-center mb-6">
                  <Icon className="text-purple-400" size={32} />
                </div>

                <h3 className="text-3xl font-semibold mb-4">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">
                  {feature.description}
                </p>

              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
}