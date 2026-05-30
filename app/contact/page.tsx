"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";
import FutureCyclingWord from "@/components/FutureCyclingWord";

export default function ContactPage() {
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    title: "",
    phone: "",
    email: "",
    pincode: "",
    about: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.firstName && form.lastName && form.company && form.email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setForm({
          firstName: "",
          lastName: "",
          company: "",
          title: "",
          phone: "",
          email: "",
          pincode: "",
          about: "",
        });
      }, 2500);
    }
  };

  const inputClass =
    "w-full bg-transparent border-b border-white/20 focus:border-white/60 text-white text-xl md:text-2xl lg:text-3xl py-4 outline-none transition-colors placeholder:text-neutral-500 placeholder:font-bold placeholder:tracking-tight font-medium";

  const labelClass = "text-xl md:text-2xl lg:text-3xl text-neutral-400 font-bold tracking-tight";

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans">
      <CustomCursor mode="chat" />
      {/* Hide default cursor — custom cursor handled by page logic if needed */}
      <style>{`
        body { cursor: auto; }
      `}</style>

      {/* Back to Home link */}
      <div className="fixed top-0 left-0 w-full z-50 px-6 py-5 md:px-10">
        <button
          onClick={() => router.push("/")}
          className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2.5">
            <path d="M19.5 12h-15m0 0l6.75-6.75M4.5 12l6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Back
        </button>
      </div>

      {/* SECTION 1: FORM */}
      <section className="w-full px-6 md:px-10 lg:px-16 pt-28 pb-20 md:pt-36 md:pb-28">
        <div className="max-w-7xl mx-auto">
          {/* Headline + description row */}
          <div className="flex flex-col gap-6 md:gap-8 mb-16 md:mb-24">
            <h1 className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[96px] leading-[1.1] tracking-tight">
              Dive in deep with
              <br />
              stories. <span className="text-neutral-500">[insights / news / brags / shenanigans / ideas].</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-400 leading-relaxed max-w-3xl">
              No fluff, no gatekeeping. Just the real-world strategy, technology, and design thinking we use to propel brands forward.
            </p>
            <a
              href="#contact-form"
              className="inline-flex w-fit items-center text-sm font-black uppercase tracking-[0.18em] text-white transition-colors hover:text-neutral-300"
            >
              Let&apos;s work together &rarr; &rarr;
            </a>
          </div>

          {/* Form */}
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-start gap-4 py-12"
              >
                <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white">
                  <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current fill-none" strokeWidth="2.5">
                    <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="text-3xl font-black text-white">Message sent successfully!</h3>
                <p className="text-base text-neutral-400">We&apos;ll get back to you as soon as possible.</p>
              </motion.div>
            ) : (
              <motion.form
                id="contact-form"
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 md:gap-y-10"
              >
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="First name*"
                    aria-label="First name"
                    value={form.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Last name*"
                    aria-label="Last name"
                    value={form.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Company*"
                    aria-label="Company"
                    value={form.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Title"
                    aria-label="Title"
                    value={form.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="tel"
                    placeholder="Phone"
                    aria-label="Phone"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Email*"
                    aria-label="Email"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Pincode*"
                    aria-label="Pincode"
                    value={form.pincode}
                    onChange={(e) => handleChange("pincode", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="relative">
                  <select
                    value={form.about}
                    onChange={(e) => handleChange("about", e.target.value)}
                    aria-label="I'd like to chat about"
                    className={`${inputClass} appearance-none cursor-pointer pr-8 ${!form.about ? 'text-neutral-500 font-bold' : ''}`}
                  >
                    <option value="" disabled className="bg-[#0d0d0d] text-neutral-500 font-bold">
                      I&apos;d like to chat about
                    </option>
                    <option value="Brand Identity" className="bg-[#0d0d0d] text-white font-medium">
                      Brand Identity
                    </option>
                    <option value="Digital Experience" className="bg-[#0d0d0d] text-white font-medium">
                      Digital Experience
                    </option>
                    <option value="Marketing Strategy" className="bg-[#0d0d0d] text-white font-medium">
                      Marketing Strategy
                    </option>
                    <option value="Web Development" className="bg-[#0d0d0d] text-white font-medium">
                      Web Development
                    </option>
                    <option value="Other" className="bg-[#0d0d0d] text-white font-medium">
                      Other
                    </option>
                  </select>
                  <div className="absolute right-0 bottom-6 pointer-events-none text-neutral-500">
                    <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>

                {/* Submit button */}
                <div className="md:col-span-2 pt-4">
                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:border-white bg-transparent hover:bg-white text-white hover:text-black text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
                  >
                    Let&apos;s Chat
                    <svg
                      viewBox="0 0 24 24"
                      className="w-3.5 h-3.5 stroke-current fill-none transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth="2.5"
                    >
                      <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Divider */}
      <div className="w-full h-px bg-white/10" />

      {/* SECTION 2: GET IN TOUCH */}
      <section className="w-full px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Headline */}
            <h2 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
              Get in touch{" "}
              <span className="text-white">with our team</span>
            </h2>

            {/* Right: Contact details */}
            <div className="flex flex-col justify-end space-y-6 text-lg md:text-xl text-neutral-300">
              <p className="leading-relaxed">
                3rd Floor, Door, 24,
                <br />
                E Venkatasamy Rd, R.S. Puram,
                <br />
                Coimbatore, Tamil Nadu 641002
              </p>
              <p>
                <a href="mailto:hello@brandmonk.in" className="hover:text-white transition-colors">
                  hello@brandmonk.in
                </a>
              </p>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full px-6 md:px-10 lg:px-16 pb-8 pt-4 border-t border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <span className="text-xs tracking-widest uppercase text-neutral-500 font-semibold">
            &copy; {new Date().getFullYear()} Brandmonk Agency. All rights reserved.
          </span>
          <Link
            href="/"
            className="text-xs tracking-widest uppercase text-neutral-500 hover:text-white transition-colors font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </footer>
    </div>
  );
}
