"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import CloseRounded from "@mui/icons-material/CloseRounded";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import { useAppContext } from "@/context/AppContext";
import { formatCedi } from "@/lib/format";
import DrawerItems from "./DrawerItems";
import Checkout from "./Checkout";

type View = "cart" | "checkout";

export default function CartDrawer({ onClose }: { onClose: () => void }) {
  const { cartLines, totalItems, subtotal, clearCart, showSnackbar } = useAppContext();
  const [view, setView] = useState<View>("cart");
  const drawerRef = useRef<HTMLElement>(null);

  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Focus moves into the drawer once on open
  useEffect(() => {
    drawerRef.current?.focus();
  }, []);

  // ESC closes; keyboard focus is trapped inside the drawer (GrocerGo pattern)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
    };
    const onFocus = (e: FocusEvent) => {
      if (e.target instanceof Node && drawerRef.current && !drawerRef.current.contains(e.target)) {
        drawerRef.current.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);

  // Back to the cart view if it empties during checkout
  useEffect(() => {
    if (cartLines.length === 0) setView("cart");
  }, [cartLines.length]);

  return (
    <motion.aside
      ref={drawerRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed right-0 top-0 z-[61] flex h-full w-[28rem] flex-col bg-neutral-50 shadow-[0_0_60px_-15px_rgb(23_23_23/0.35)] outline-none sm:w-full"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* header */}
      <header className="flex items-center gap-3 border-b border-neutral-200/60 px-6 py-5 xs:px-4">
        {view === "checkout" && (
          <button
            onClick={() => setView("cart")}
            aria-label="Back to cart"
            className="-ml-2 rounded-full p-2 text-neutral-500 transition hover:bg-neutral-200/60 hover:text-neutral-900"
          >
            <ArrowBackRounded fontSize="small" />
          </button>
        )}
        <div className="flex-1">
          <h2 id="cart-drawer-title" className="text-xl font-extrabold tracking-tight text-neutral-900">
            {view === "cart" ? "Your Cart" : "Checkout"}
            {view === "cart" && totalItems > 0 && (
              <span className="ml-2 text-base font-semibold text-neutral-400">({totalItems})</span>
            )}
          </h2>
          <p className="text-xs text-neutral-500">
            {view === "cart"
              ? "Saved on this device — order via WhatsApp or phone."
              : "Choose how you'd like to receive and pay."}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close cart"
          className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-200/60 hover:text-neutral-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600"
        >
          <CloseRounded />
        </button>
      </header>

      <AnimatePresence mode="wait" initial={false}>
        {view === "cart" ? (
          <motion.div
            key="cart-view"
            className="flex min-h-0 flex-1 flex-col"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <DrawerItems onBrowse={onClose} />

            {cartLines.length > 0 && (
              <footer className="border-t border-neutral-200/60 px-6 pb-6 pt-4 xs:px-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-neutral-500">
                    Subtotal (GHS)
                  </span>
                  <span className="text-2xl font-extrabold tabular-nums tracking-tight text-neutral-900">
                    {formatCedi(subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-neutral-500">
                  Delivery fees, if any, are confirmed with you on WhatsApp.
                </p>
                <button
                  onClick={() => setView("checkout")}
                  className="mt-4 w-full rounded-full bg-neutral-900 py-3.5 text-sm font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
                >
                  Proceed to Checkout
                </button>
                <button
                  onClick={() => {
                    clearCart();
                    showSnackbar("Cart cleared", "info");
                  }}
                  className="mt-2 w-full rounded-full py-2 text-xs font-semibold text-neutral-500 transition hover:text-neutral-900"
                >
                  Clear cart
                </button>
              </footer>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="checkout-view"
            className="flex min-h-0 flex-1 flex-col"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <Checkout onDone={onClose} onBack={() => setView("cart")} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
