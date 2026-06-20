"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart } from "lucide-react";

export default function FloatingButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#appointment"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          transition={{ duration: 0.25 }}
          aria-label="Book an appointment"
          className="fixed bottom-6 right-5 z-40 flex items-center gap-2 rounded-pill bg-charcoal-800 px-5 py-3.5 text-sm font-semibold text-warmwhite shadow-lift transition-colors duration-300 hover:bg-mustard-400 hover:text-charcoal-900 sm:bottom-8 sm:right-8"
        >
          <CalendarHeart size={19} />
          <span className="hidden sm:inline">Book Appointment</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
