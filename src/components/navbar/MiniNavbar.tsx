"use client";
import { motion, type Variants } from "framer-motion";
import DirectionsOutlined from "@mui/icons-material/DirectionsOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import Facebook from "@mui/icons-material/Facebook";
import { business } from "@/data/business";
import StoreStatus from "./StoreStatus";
import { useScrollToSection } from "../shared/SmoothScroll";

// Staggered entrance, same variant pattern as GrocerGo's MiniNavbar
const container: Variants = {
  hidden: { opacity: 1 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: -4 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
};

const linkClass =
  "flex h-full items-center gap-1.5 px-4 text-neutral-300 transition-colors duration-150 hover:bg-neutral-700/60 hover:text-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-neutral-300";

export default function MiniNavbar() {
  const scrollTo = useScrollToSection();

  return (
    <div className="w-full bg-neutral-800 text-[0.72rem]">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex h-9 max-w-[2560px] items-center justify-between px-8 md:px-4"
      >
        <motion.div variants={item} className="flex min-w-0 items-center">
          <StoreStatus tone="dark" />
        </motion.div>

        <div className="flex h-full items-center">
          <motion.button variants={item} onClick={() => scrollTo("location")} className={`${linkClass} lg:hidden`}>
            Hours &amp; Location
          </motion.button>
          <motion.a variants={item} href={`tel:${business.primaryPhone.tel}`} className={`${linkClass} md:hidden`}>
            <PhoneOutlined sx={{ fontSize: 14 }} />
            {business.primaryPhone.display}
          </motion.a>
          <motion.a
            variants={item}
            href={business.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Step Inn on Facebook"
            className={`${linkClass} sm:hidden`}
          >
            <Facebook sx={{ fontSize: 15 }} />
          </motion.a>
          <motion.a
            variants={item}
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 flex items-center gap-1.5 rounded-full bg-neutral-50 px-3 py-1 font-bold text-neutral-900 transition hover:bg-neutral-200 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-300"
          >
            <DirectionsOutlined sx={{ fontSize: 15 }} />
            <span className="xs:hidden">Get Directions</span>
            <span className="hidden xs:inline">Directions</span>
          </motion.a>
        </div>
      </motion.div>
    </div>
  );
}
