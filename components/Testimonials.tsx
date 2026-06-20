"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";

const PAGE_SIZE_DESKTOP = 3;

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const pages = Math.ceil(testimonials.length / PAGE_SIZE_DESKTOP);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % pages);
  }, [pages]);

  const prev = () => setIndex((i) => (i - 1 + pages) % pages);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const visible = testimonials.slice(
    index * PAGE_SIZE_DESKTOP,
    index * PAGE_SIZE_DESKTOP + PAGE_SIZE_DESKTOP
  );

  return (
    <section id="testimonials" className="bg-warmwhite py-20 sm:py-28">
      <div className="container-clinic">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="max-w-xl text-center sm:text-left">
            <span className="eyebrow">Real Stories</span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-charcoal-800 sm:text-4xl">
              Feedback From Our Clients
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-700 transition-colors hover:bg-charcoal-800 hover:text-warmwhite"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-charcoal-200 text-charcoal-700 transition-colors hover:bg-charcoal-800 hover:text-warmwhite"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="wait">
            {visible.map((t, i) => (
              <motion.figure
                key={t.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex flex-col rounded-card bg-lightgray/70 p-7 shadow-soft"
              >
                <Quote className="text-mustard-400" size={28} strokeWidth={1.5} />
                <div
                  className="mt-3 flex gap-1"
                  aria-label={`${t.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      size={16}
                      className={
                        starIdx < t.rating
                          ? "fill-mustard-400 text-mustard-400"
                          : "fill-charcoal-100 text-charcoal-100"
                      }
                    />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-charcoal-700">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-charcoal-100 pt-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal-800 text-sm font-bold text-mustard-400">
                    {t.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-charcoal-800">
                      {t.name}
                    </span>
                    <span className="block text-xs text-charcoal-500">
                      {t.role}
                    </span>
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to testimonial set ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-pill transition-all duration-300 ${
                i === index ? "w-7 bg-mustard-400" : "w-2 bg-charcoal-200"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
