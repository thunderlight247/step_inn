"use client";
import { AnimatePresence, motion } from "framer-motion";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import { useAppContext } from "@/context/AppContext";
import { formatCedi } from "@/lib/format";
import ProductImage from "../../shared/ProductImage";
import { useScrollToSection } from "../../shared/SmoothScroll";

export default function DrawerItems({ onBrowse }: { onBrowse: () => void }) {
  const { cartLines, setQuantity, removeFromCart } = useAppContext();
  const scrollTo = useScrollToSection();

  if (cartLines.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
          <ShoppingBagOutlined fontSize="large" />
        </span>
        <h3 className="mt-5 text-lg font-bold text-neutral-900">Your cart is empty</h3>
        <p className="mt-1 max-w-[16rem] text-sm leading-relaxed text-neutral-500">
          Browse fresh produce, baby care, electronics and more — then send your order on WhatsApp.
        </p>
        <button
          onClick={() => {
            onBrowse();
            window.setTimeout(() => scrollTo("catalog"), 60);
          }}
          className="mt-6 rounded-full bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800"
        >
          Start shopping
        </button>
      </div>
    );
  }

  return (
    <ul data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-2 xs:px-4">
      <AnimatePresence initial={false}>
        {cartLines.map(({ product, quantity }) => (
          <motion.li
            key={product.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
            className="flex gap-4 border-b border-neutral-200/60 py-4 last:border-b-0"
          >
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-neutral-200/60 bg-neutral-100">
              <ProductImage product={product} sizes="80px" />
            </div>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-neutral-900">{product.name}</p>
                  <p className="text-xs text-neutral-500">
                    {product.unit} · {formatCedi(product.price)}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  aria-label={`Remove ${product.name}`}
                  className="-mr-1 rounded-full p-1.5 text-neutral-400 transition hover:bg-brand-50 hover:text-brand-600"
                >
                  <DeleteOutlineRounded sx={{ fontSize: 18 }} />
                </button>
              </div>
              <div className="mt-auto flex items-center justify-between pt-2">
                <div className="flex items-center rounded-full border border-neutral-200/80">
                  <button
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    aria-label={`Decrease ${product.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 transition hover:bg-neutral-100 active:scale-90"
                  >
                    <RemoveRounded sx={{ fontSize: 16 }} />
                  </button>
                  <span className="w-7 text-center text-sm font-bold tabular-nums text-neutral-900" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    aria-label={`Increase ${product.name} quantity`}
                    disabled={quantity >= 99}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 transition hover:bg-neutral-100 active:scale-90 disabled:opacity-40"
                  >
                    <AddRounded sx={{ fontSize: 16 }} />
                  </button>
                </div>
                <span className="text-sm font-extrabold tabular-nums text-neutral-900">
                  {formatCedi(product.price * quantity)}
                </span>
              </div>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}
