"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Counter from "./Counter";
import { stats } from "@/lib/data";

const highlights = [
  "Licensed, specialty-trained physical therapists",
  "One-on-one sessions, never rushed or shared",
  "Treatment plans built around your goals",
];

export default function About() {
  return (
    <section id="about" className="bg-warmwhite py-20 sm:py-28">
      <div className="container-clinic grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-card shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1630226040750-d934f017f0e4?auto=format&fit=crop&w=1400&q=80"
              alt="A bright, modern treatment room inside the VitalCore clinic"
              width={900}
              height={1000}
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -bottom-6 -left-6 -z-10 hidden h-40 w-40 rounded-full bg-mustard-400/30 sm:block"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">About Our Clinic</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-800 sm:text-4xl">
            Feeling Better Starts with{" "}
            <span className="heading-underline">Moving Better</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal-600 sm:text-lg">
            For over 18 years, VitalCore Physical Therapy has helped patients
            of every age move with less pain and more confidence. We combine
            hands-on manual therapy, modern rehabilitation equipment, and
            genuine one-on-one attention — because real recovery happens when
            you feel heard, not hurried.
          </p>

          <ul className="mt-7 space-y-3">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2
                  size={22}
                  className="mt-0.5 flex-shrink-0 text-mustard-500"
                />
                <span className="text-charcoal-700">{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9">
            <a href="#services" className="btn-primary">
              Learn More
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-charcoal-100 pt-8">
            {stats.map((stat) => (
              <div key={stat.id}>
                <p className="font-display text-2xl font-bold text-charcoal-800 sm:text-3xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium text-charcoal-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
