"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-mustard-400 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-warmwhite/15 blur-3xl"
      />
      <div className="container-clinic relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-charcoal-700">Our Services</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-900 sm:text-4xl">
            What We Offer
          </h2>
          <p className="mt-4 text-base leading-relaxed text-charcoal-800/80 sm:text-lg">
            Six focused programs, one consistent standard of care — every
            treatment plan is built around your body, your goals, and your
            timeline.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-card bg-warmwhite shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-lift"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/40 via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-bold text-charcoal-800">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-600">
                  {service.description}
                </p>
                <a
                  href="#appointment"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal-800 transition-colors group-hover:text-mustard-600"
                >
                  Book this service
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
