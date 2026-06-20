"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryImages } from "@/lib/data";

// Varying heights create a masonry feel within a CSS column layout.
const heightClasses = [
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
  "h-72",
  "h-64",
  "h-80",
];

export default function Gallery() {
  return (
    <section className="bg-charcoal-900 py-20 sm:py-28">
      <div className="container-clinic">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-mustard-400">Inside VitalCore</span>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-warmwhite sm:text-4xl">
            A Look Inside Our Clinic
          </h2>
          <p className="mt-4 text-base leading-relaxed text-warmwhite/70 sm:text-lg">
            Therapy sessions, rehabilitation exercises, and the spaces where
            recovery happens every day.
          </p>
        </div>

        <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-4">
          {galleryImages.map((img, i) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (i % 4) * 0.07 }}
              className={`group relative mb-5 overflow-hidden rounded-card ${heightClasses[i % heightClasses.length]}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              />
              <div className="absolute inset-0 bg-charcoal-900/0 transition-colors duration-300 group-hover:bg-charcoal-900/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
