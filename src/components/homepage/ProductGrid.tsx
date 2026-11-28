"use client";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CloseRounded from "@mui/icons-material/CloseRounded";
import SearchOffRounded from "@mui/icons-material/SearchOffRounded";
import { departmentMap, departments, discountPercent, products, type Product } from "@/data/products";
import { useAppContext } from "@/context/AppContext";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";

type Sort = "featured" | "price-asc" | "price-desc" | "discount";

const sortLabels: Record<Sort, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
  discount: "Biggest savings",
};

function matches(product: Product, terms: string[]) {
  if (terms.length === 0) return true;
  const haystack = [product.name, product.unit, departmentMap[product.department].name, ...product.tags]
    .join(" ")
    .toLowerCase();
  // comma-separated terms (GrocerGo style): match any term
  return terms.some((term) => term.split(/\s+/).every((word) => haystack.includes(word)));
}

export default function ProductGrid() {
  const { activeDepartment, setActiveDepartment, searchTerm, setSearchTerm } = useAppContext();
  const [sort, setSort] = useState<Sort>("featured");

  const terms = useMemo(
    () =>
      searchTerm
        .toLowerCase()
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    [searchTerm],
  );

  const searched = useMemo(() => products.filter((p) => matches(p, terms)), [terms]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: searched.length };
    for (const d of departments) c[d.id] = searched.filter((p) => p.department === d.id).length;
    return c;
  }, [searched]);

  const visible = useMemo(() => {
    const list = activeDepartment === "all" ? searched : searched.filter((p) => p.department === activeDepartment);
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "discount") sorted.sort((a, b) => discountPercent(b) - discountPercent(a));
    return sorted;
  }, [searched, activeDepartment, sort]);

  // Layout height changes → keep GSAP ScrollTriggers below accurate
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 500);
    return () => window.clearTimeout(t);
  }, [visible.length]);

  const heading =
    activeDepartment === "all" ? "Everything in store" : departmentMap[activeDepartment].name;
  const description =
    activeDepartment === "all"
      ? "Sample prices in Ghana Cedis. Add to cart, then order on WhatsApp."
      : departmentMap[activeDepartment].description;

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-title"
      className="mx-auto w-full max-w-[1440px] scroll-mt-40 px-8 pb-24 pt-20 lg:pt-14 md:px-4 md:pb-16 md:pt-10"
    >
      <div className="flex items-end justify-between gap-6 md:flex-col md:items-start md:gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Catalog</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.h2
              key={heading}
              id="catalog-title"
              className="mt-2 text-display-sm font-extrabold text-neutral-900"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {heading}
            </motion.h2>
          </AnimatePresence>
          <p className="mt-1 text-sm text-neutral-500">{description}</p>
        </div>

        <label className="flex items-center gap-2 text-sm text-neutral-500">
          <span className="whitespace-nowrap">Sort by</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full border border-neutral-200/80 bg-neutral-50 px-4 py-2 text-sm font-semibold text-neutral-800 outline-none transition hover:border-neutral-300 focus:border-neutral-500"
          >
            {(Object.keys(sortLabels) as Sort[]).map((s) => (
              <option key={s} value={s}>
                {sortLabels[s]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-6">
        <CategoryFilter active={activeDepartment} onChange={setActiveDepartment} counts={counts} />
      </div>

      <div className="mt-4 flex min-h-[2rem] flex-wrap items-center gap-2 text-sm text-neutral-500" aria-live="polite">
        <span>
          <strong className="font-bold text-neutral-900">{visible.length}</strong> product{visible.length === 1 ? "" : "s"}
        </span>
        {searchTerm && (
          <button
            onClick={() => setSearchTerm("")}
            className="inline-flex items-center gap-1 rounded-full bg-neutral-200/70 px-3 py-1 text-xs font-semibold text-neutral-700 transition hover:bg-neutral-300/70"
          >
            “{searchTerm}”
            <CloseRounded sx={{ fontSize: 14 }} />
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <motion.ul layout className="mt-4 grid grid-cols-5 gap-4 xxl:grid-cols-4 lg:grid-cols-3 md:gap-3 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-neutral-300 px-6 py-16 text-center"
        >
          <SearchOffRounded className="text-neutral-400" fontSize="large" />
          <h3 className="mt-4 text-lg font-bold text-neutral-900">No products match</h3>
          <p className="mt-1 max-w-[36ch] text-sm text-neutral-500">
            Try another word, or ask us on WhatsApp — Step Inn stocks far more than we can list here.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setActiveDepartment("all");
            }}
            className="mt-6 rounded-full bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800"
          >
            Clear filters
          </button>
        </motion.div>
      )}
    </section>
  );
}
