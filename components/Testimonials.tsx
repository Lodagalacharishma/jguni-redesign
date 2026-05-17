"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Full Stack Developer",
    review:
      "JG University helped me build strong industry skills through practical learning and mentorship.",
  },
  {
    name: "Priya Patel",
    role: "UI/UX Designer",
    review:
      "The modern curriculum and innovation culture helped me become career-ready.",
  },
  {
    name: "Aman Verma",
    role: "AI Engineer",
    review:
      "Amazing faculty, hands-on projects, and real-world exposure made learning exciting.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">

          <p className="uppercase tracking-[4px] text-purple-400 mb-4">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold">
            What Students Say
          </h2>

        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:border-purple-500/40 transition"
            >

              <div className="flex items-center gap-4 mb-6">

                <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
                  {item.name.charAt(0)}
                </div>

                <div>

                  <h3 className="text-xl font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-400">
                    {item.role}
                  </p>

                </div>

              </div>

              <p className="text-gray-300 leading-relaxed">
                {item.review}
              </p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}