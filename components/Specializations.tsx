"use client";

import { motion } from "framer-motion";
import { Hand, Bone, Activity, Target, ArrowRight } from "lucide-react";
import { specializations, type Specialization } from "@/lib/data";

const iconMap: Record<Specialization["icon"], React.ElementType> = {
  hand: Hand,
  bone: Bone,
  activity: Activity,
  target: Target,
};

export default function Specializations() {
  return (
    <section id="specializations" className="bg-warmwhite py-20 sm:py-28">
      <div className="container-clinic">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Areas of Focus</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-800 sm:text-4xl">
            What We Specialize In
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-600 sm:text-lg">
            Advanced techniques layered into every treatment plan, chosen for
            what your body actually needs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specializations.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-card border border-charcoal-100 bg-lightgray/60 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-mustard-300 hover:bg-warmwhite hover:shadow-soft"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-charcoal-800 text-mustard-400 transition-colors duration-300 group-hover:bg-mustard-400 group-hover:text-charcoal-900">
                  <Icon size={26} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-charcoal-800">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                  {item.description}
                </p>
                <a
                  href="#appointment"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-mustard-600 transition-colors hover:text-charcoal-800"
                >
                  Learn More
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
