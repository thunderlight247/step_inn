"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import { useAppContext } from "@/context/AppContext";
import { formatCedi } from "@/lib/format";
import { useLenis } from "../../shared/SmoothScroll";
import Portal from "../../shared/Portal";
import CartDrawer from "./CartDrawer";

/** Cart trigger with item-count badge + animated drawer (GrocerGo Cart pattern, no login gate). */
export default function Cart() {
  const { totalItems, subtotal, cartDrawerOn, setCartDrawerOn, hydrated } = useAppContext();
  const lenis = useLenis();

  // Lock page scroll while the drawer is open
  useEffect(() => {
    if (!cartDrawerOn) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [cartDrawerOn, lenis]);

  return (
    <>
      <button
        onClick={() => setCartDrawerOn(true)}
        aria-label={`Open cart, ${totalItems} item${totalItems === 1 ? "" : "s"}`}
        className="group flex h-11 items-center gap-3 rounded-full border border-neutral-200/60 bg-neutral-50 py-1 pl-3 pr-4 transition hover:border-neutral-300 hover:bg-neutral-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:pr-3"
      >
        <span className="relative flex h-6 w-6 items-center justify-center">
          <ShoppingCartOutlined className="text-neutral-800 transition group-hover:-rotate-6" fontSize="small" />
          <AnimatePresence>
            {hydrated && totalItems > 0 && (
              <motion.span
                key={totalItems}
                aria-hidden
                className="absolute -right-2.5 -top-2 flex min-w-[1.15rem] items-center justify-center rounded-full bg-brand-600 px-1 py-px text-[0.62rem] font-bold text-white"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
              >
                {totalItems > 99 ? "99+" : totalItems}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
        <span className="flex flex-col items-start leading-tight sm:hidden">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-neutral-400">
            Your cart
          </span>
          <span className="text-sm font-bold tabular-nums text-neutral-900">
            {hydrated ? formatCedi(subtotal) : formatCedi(0)}
          </span>
        </span>
      </button>

      <Portal>
      <AnimatePresence>
        {cartDrawerOn && (
          <motion.div
            key="cart-drawer-overlay"
            aria-hidden
            onClick={() => setCartDrawerOn(false)}
            className="fixed inset-0 z-[60] bg-neutral-900/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
        {cartDrawerOn && <CartDrawer key="cart-drawer" onClose={() => setCartDrawerOn(false)} />}
      </AnimatePresence>
      </Portal>
    </>
  );
}
