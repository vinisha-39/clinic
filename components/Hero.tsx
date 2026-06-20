"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-charcoal-900 pt-28 pb-20 sm:pt-32"
    >
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1649751361457-01d3a696c7e6?auto=format&fit=crop&w=2400&q=80"
          alt="A physical therapist carefully guiding a patient through a leg mobility exercise in a bright clinic"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/95 via-charcoal-900/75 to-charcoal-900/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
      </div>

      {/* Signature mustard accent shape */}
      <div
        aria-hidden="true"
        className="absolute -right-24 top-1/2 hidden h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-mustard-400/20 blur-3xl sm:block"
      />

      <div className="container-clinic relative z-10">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow rounded-full bg-warmwhite/10 px-4 py-1.5 text-mustard-300 ring-1 ring-mustard-300/30"
          >
            Trusted Rehabilitation Care
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-warmwhite sm:text-5xl md:text-6xl"
          >
            Your Path to{" "}
            <span className="relative text-mustard-400">Better Health</span>{" "}
            Starts Here
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-lg text-base leading-relaxed text-warmwhite/85 sm:text-lg"
          >
            Expert care, personalized treatment plans, and compassionate
            rehabilitation services — guiding you from your first visit to a
            full, confident recovery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#appointment" className="btn-mustard">
              Book Consultation
              <ArrowRight size={18} />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 rounded-pill border-2 border-warmwhite/40 px-7 py-3.5 text-sm font-semibold text-warmwhite transition-all duration-300 hover:border-warmwhite hover:bg-warmwhite/10 sm:text-base"
            >
              <PlayCircle size={18} />
              Learn More
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
