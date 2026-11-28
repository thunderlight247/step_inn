"use client";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/data/products";
import DepartmentIcon from "./DepartmentIcon";

/** Product image with a neutral department-icon fallback, so no card ever shows a broken asset. */
export default function ProductImage({
  product,
  sizes,
  className = "",
}: {
  product: Product;
  sizes: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-neutral-100 text-neutral-400 ${className}`}
      >
        <DepartmentIcon id={product.department} sx={{ fontSize: 40 }} />
        <span className="px-3 text-center text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          {product.name}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full ${loaded ? "" : "animate-pulse bg-neutral-100"} ${className}`}>
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes={sizes}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`transition-[opacity,transform] duration-500 ease-out-expo ${
          loaded ? "opacity-100" : "opacity-0"
        } ${product.fit === "contain" ? "object-contain p-6 drop-shadow-sm" : "object-cover"}`}
      />
    </div>
  );
}
