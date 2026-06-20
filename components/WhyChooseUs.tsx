"use client";

import { motion } from "framer-motion";
import { GraduationCap, FlaskConical, Cpu, HeartHandshake } from "lucide-react";
import { whyChooseUs, type WhyChooseItem } from "@/lib/data";

const iconMap: Record<WhyChooseItem["icon"], React.ElementType> = {
  graduation: GraduationCap,
  flask: FlaskConical,
  cpu: Cpu,
  heart: HeartHandshake,
};

export default function WhyChooseUsSection() {
  return (
    <section className="bg-lightgray py-20 sm:py-28">
      <div className="container-clinic">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">The VitalCore Difference</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-800 sm:text-4xl">
            Why People Prefer Us
          </h2>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-card bg-warmwhite p-7 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mustard-400/20 text-mustard-600">
                  <Icon size={26} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-base font-bold text-charcoal-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
