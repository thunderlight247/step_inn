"use client";
import { forwardRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import { departmentMap, discountPercent, type Product } from "@/data/products";
import { useAppContext } from "@/context/AppContext";
import { formatCedi } from "@/lib/format";
import ProductImage from "../shared/ProductImage";

const ProductCard = forwardRef<HTMLLIElement, { product: Product }>(function ProductCard({ product }, ref) {
  const { addToCart, setQuantity, getQuantity, hydrated } = useAppContext();
  const quantity = hydrated ? getQuantity(product.id) : 0;
  const discount = discountPercent(product);

  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-50 transition-shadow duration-300 hover:shadow-[0_20px_50px_-28px_rgb(23_23_23/0.4)]"
    >
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <div className="h-full w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
          <ProductImage product={product} sizes="(max-width: 479px) 50vw, (max-width: 1023px) 33vw, 20vw" />
        </div>
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-brand-600 px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wider text-white">
            −{discount}%
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-neutral-50/90 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-neutral-500 backdrop-blur xs:hidden">
          {departmentMap[product.department].short}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 xs:p-3">
        <h3 className="text-[0.95rem] font-bold leading-snug text-neutral-900 xs:text-sm">{product.name}</h3>
        <p className="mt-0.5 text-xs text-neutral-500">{product.unit}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4 xs:flex-col xs:items-stretch">
          <div className="flex flex-col">
            {product.oldPrice && (
              <span className="text-xs tabular-nums text-neutral-400 line-through">{formatCedi(product.oldPrice)}</span>
            )}
            <span
              className={`text-lg font-extrabold tabular-nums tracking-tight xs:text-base ${
                discount > 0 ? "text-brand-600" : "text-neutral-900"
              }`}
            >
              {formatCedi(product.price)}
            </span>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            {quantity === 0 ? (
              <motion.button
                key="add"
                onClick={() => addToCart(product.id)}
                aria-label={`Add ${product.name} to cart`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="flex h-10 items-center justify-center gap-1 rounded-full bg-neutral-900 px-4 text-xs font-bold uppercase tracking-wider text-neutral-50 transition-colors hover:bg-neutral-800 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
              >
                <AddRounded sx={{ fontSize: 16 }} />
                Add
              </motion.button>
            ) : (
              <motion.div
                key="qty"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.15 }}
                className="flex h-10 items-center justify-between rounded-full border border-neutral-900 bg-neutral-900 text-neutral-50"
              >
                <button
                  onClick={() => setQuantity(product.id, quantity - 1)}
                  aria-label={`Decrease ${product.name} quantity`}
                  className="flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-neutral-800 active:scale-90"
                >
                  <RemoveRounded sx={{ fontSize: 16 }} />
                </button>
                <span className="w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">
                  {quantity}
                </span>
                <button
                  onClick={() => addToCart(product.id)}
                  aria-label={`Increase ${product.name} quantity`}
                  className="flex h-10 w-9 items-center justify-center rounded-full transition hover:bg-neutral-800 active:scale-90"
                >
                  <AddRounded sx={{ fontSize: 16 }} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.li>
  );
});

export default ProductCard;
