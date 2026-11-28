"use client";
import { AnimatePresence, motion } from "framer-motion";
import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { useAppContext } from "@/context/AppContext";

export default function AddToCartPopUp() {
  const { addedPopUp, addedItemName, closeAddedPopUp, setCartDrawerOn, cartDrawerOn } =
    useAppContext();

  return (
    <AnimatePresence>
      {addedPopUp && !cartDrawerOn && (
        <div key="added-popup" className="pointer-events-none fixed inset-x-0 bottom-6 z-[70] flex justify-center px-4">
        <motion.div
          role="status"
          aria-live="polite"
          className="pointer-events-auto flex w-full max-w-[26rem] items-center gap-3 rounded-2xl border border-neutral-200/60 bg-neutral-50/95 px-4 py-3 shadow-[0_12px_40px_-12px_rgb(23_23_23/0.25)] backdrop-blur"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <CheckCircleRounded className="shrink-0 text-brand-600" fontSize="small" />
          <p className="min-w-0 flex-1 truncate text-sm text-neutral-700">
            <span className="font-semibold text-neutral-900">{addedItemName}</span> added to cart
          </p>
          <button
            onClick={() => {
              closeAddedPopUp();
              setCartDrawerOn(true);
            }}
            className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-600 transition hover:bg-brand-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
          >
            View cart
          </button>
          <button
            onClick={closeAddedPopUp}
            aria-label="Dismiss"
            className="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-200/60 hover:text-neutral-700"
          >
            <CloseRounded fontSize="small" />
          </button>
        </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
