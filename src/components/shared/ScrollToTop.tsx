"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import KeyboardArrowUpRounded from "@mui/icons-material/KeyboardArrowUpRounded";
import { useScrollToSection } from "./SmoothScroll";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const scrollTo = useScrollToSection();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          aria-label="Back to top"
          onClick={() => scrollTo("top")}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200/60 bg-neutral-50/90 text-neutral-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 md:bottom-20"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <KeyboardArrowUpRounded />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
