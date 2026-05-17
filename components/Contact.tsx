"use client";

import { useState } from "react";

export default function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    setSuccess(data.message);

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section className="py-32 px-6">

      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-16">

          <p className="uppercase tracking-[4px] text-purple-400 mb-4">
            Contact Us
          </p>

          <h2 className="text-5xl font-bold">
            Get In Touch
          </h2>

        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 p-10 rounded-3xl space-y-6"
        >

          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none"
            required
          />

          <textarea
            placeholder="Your Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
            className="w-full bg-black/40 border border-white/10 rounded-xl px-5 py-4 outline-none h-40"
            required
          />

          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 transition px-8 py-4 rounded-full"
          >
            Send Message
          </button>

          {success && (
            <p className="text-green-400">
              {success}
            </p>
          )}

        </form>

      </div>

    </section>
  );
}