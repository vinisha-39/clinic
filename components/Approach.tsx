"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Stethoscope, ClipboardList, TrendingUp } from "lucide-react";

const pillars = [
  {
    icon: Stethoscope,
    title: "Thorough assessment",
    description: "We start by understanding the full picture, not just the symptom.",
  },
  {
    icon: ClipboardList,
    title: "A plan built for you",
    description: "Every program is tailored to your body, goals, and timeline.",
  },
  {
    icon: TrendingUp,
    title: "Progress you can feel",
    description: "We track outcomes closely and adjust as you get stronger.",
  },
];

export default function Approach() {
  return (
    <section className="bg-charcoal-900 py-20 sm:py-28">
      <div className="container-clinic grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow text-mustard-400">Our Philosophy</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-warmwhite sm:text-4xl">
            What We Do Best
          </h2>
          <p className="mt-3 text-lg font-medium text-mustard-300">
            Our patient-centered approach to physical therapy.
          </p>
          <p className="mt-5 text-base leading-relaxed text-warmwhite/75 sm:text-lg">
            We believe recovery is a partnership. Our therapists spend real
            time with every patient — listening first, then building a
            treatment plan around your specific body, lifestyle, and
            recovery goals. No rigid templates, no rushed visits, just
            attentive, evidence-based care from your first session to your
            last.
          </p>

          <div className="mt-9 space-y-6">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-warmwhite/10 text-mustard-400">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-warmwhite">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-warmwhite/70">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-card shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1706353399656-210cca727a33?auto=format&fit=crop&w=1400&q=80"
              alt="A therapist working closely with a patient during a hands-on treatment session"
              width={900}
              height={1050}
              className="h-[440px] w-full object-cover sm:h-[560px]"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-mustard-400/25 sm:h-40 sm:w-40"
          />
        </motion.div>
      </div>
    </section>
  );
}
