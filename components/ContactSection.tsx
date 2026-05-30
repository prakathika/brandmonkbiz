"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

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
        setShowForm(false);
      }, 3000);
    }
  };

  useEffect(() => {
    if (showForm && formRef.current) {
      gsap.fromTo(
        formRef.current,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.6, ease: "power2.out" }
      );
    }
  }, [showForm]);

  const inputClass =
    "w-full bg-transparent border-b border-white/20 focus:border-white/60 text-white text-base md:text-lg py-4 outline-none transition-colors placeholder:text-neutral-500 placeholder:font-medium font-medium";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative min-h-screen w-full bg-[#0d0d0d] overflow-hidden flex items-center border-t border-white/[0.05]"
    >
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 py-24 min-h-screen flex flex-col justify-center">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-500 block mb-4">
            Get in Touch
          </span>
          <h2 className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-[80px] leading-[1.05] tracking-tight text-white mb-6">
            We&apos;re all about
            <br />
            <span className="text-white">connecting</span>
          </h2>
          <p className="text-neutral-400 text-base md:text-lg max-w-2xl mx-auto">
            Whether you&apos;re looking to shake up your industry or finally build the digital experience your brand deserves, we&apos;re ready to jump in with both feet.
          </p>
        </div>

        {/* Let's Chat Button */}
        <AnimatePresence mode="wait">
          {!showForm && !submitted && (
            <motion.div
              key="cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex justify-center mb-8"
            >
              <button
                onClick={() => setShowForm(true)}
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-full border border-white/20 hover:border-[#F5A800] hover:bg-[#F5A800]/10 text-white text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
              >
                Let&apos;s Chat
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-current fill-none transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth="2.5"
                >
                  <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </motion.div>
          )}

          {submitted && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center gap-4 py-12 text-center"
            >
              <div className="w-14 h-14 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white">
                <svg viewBox="0 0 24 24" className="w-7 h-7 stroke-current fill-none" strokeWidth="2.5">
                  <path d="M4.5 12.75l6 6 9-13.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-3xl font-black text-white">Message sent successfully!</h3>
              <p className="text-base text-neutral-400">We&apos;ll get back to you as soon as possible.</p>
            </motion.div>
          )}

          {showForm && !submitted && (
            <motion.div
              key="form"
              ref={formRef}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden"
            >
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-8 max-w-5xl mx-auto">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="First name*"
                    value={form.firstName}
                    onChange={(e) => handleChange("firstName", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Last name*"
                    value={form.lastName}
                    onChange={(e) => handleChange("lastName", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Company*"
                    value={form.company}
                    onChange={(e) => handleChange("company", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Title"
                    value={form.title}
                    onChange={(e) => handleChange("title", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={form.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email*"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Pincode*"
                    value={form.pincode}
                    onChange={(e) => handleChange("pincode", e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="relative">
                  <select
                    value={form.about}
                    onChange={(e) => handleChange("about", e.target.value)}
                    className={`${inputClass} appearance-none cursor-pointer pr-8 ${!form.about ? "text-neutral-500" : ""}`}
                  >
                    <option value="" disabled className="bg-[#0d0d0d]">
                      I&apos;d like to chat about
                    </option>
                    <option value="Brand Identity" className="bg-[#0d0d0d] text-white">Brand Identity</option>
                    <option value="Digital Experience" className="bg-[#0d0d0d] text-white">Digital Experience</option>
                    <option value="Marketing Strategy" className="bg-[#0d0d0d] text-white">Marketing Strategy</option>
                    <option value="Web Development" className="bg-[#0d0d0d] text-white">Web Development</option>
                    <option value="Other" className="bg-[#0d0d0d] text-white">Other</option>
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
                <div className="md:col-span-2 pt-4 flex items-center justify-between">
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
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-white transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
