"use client";
import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import ArrowDownwardRounded from "@mui/icons-material/ArrowDownwardRounded";
import DirectionsOutlined from "@mui/icons-material/DirectionsOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import StarRounded from "@mui/icons-material/StarRounded";
import AccessTimeRounded from "@mui/icons-material/AccessTimeRounded";
import { business } from "@/data/business";
import BlurText from "../shared/BlurText";
import VantaBackground from "../shared/VantaBackground";
import { useScrollToSection } from "../shared/SmoothScroll";
import StoreStatus from "../navbar/StoreStatus";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const scope = useRef<HTMLElement>(null);
  const scrollTo = useScrollToSection();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-fade]", {
          y: 18,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.45,
        });
        gsap.from("[data-hero-tile]", {
          y: 36,
          opacity: 0,
          scale: 0.97,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.09,
          delay: 0.2,
        });
      });
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate w-full overflow-hidden border-b border-neutral-200/60"
    >
      <VantaBackground className="-z-10" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-12 items-center gap-10 px-8 py-20 xl:gap-8 xl:py-16 lg:grid-cols-1 lg:py-12 md:px-4 md:py-10">
        {/* Copy */}
        <div className="col-span-6 xl:col-span-6 lg:col-span-1">
          <p
            data-hero-fade
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200/60 bg-neutral-50/80 px-3 py-1.5 text-xs font-semibold text-neutral-600 backdrop-blur"
          >
            <PlaceOutlined sx={{ fontSize: 15 }} className="text-brand-600" />
            {business.address.landmark}, {business.address.locality}
          </p>

          <h1 id="hero-title" className="sr-only">
            Step Inn Shopping Center — Grocery &amp; Retail Store in Dormaa Ahenkro
          </h1>
          <BlurText
            as="p"
            text="Everything your family needs, under one roof."
            className="mt-6 max-w-[14ch] text-display-xl font-black text-neutral-900 xl:text-display-lg md:text-display-md"
          />
          <p data-hero-fade className="mt-6 max-w-[46ch] text-lg leading-relaxed text-neutral-600 md:text-base">
            {business.legalName} brings fresh produce, everyday groceries, baby care, cosmetics, fashion,
            phones and home goods to Dormaa Ahenkro — at prices that respect your budget.
          </p>

          <ul data-hero-fade className="mt-6 flex flex-wrap gap-2">
            {business.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-neutral-200/60 bg-neutral-50/80 px-3.5 py-1.5 text-sm font-semibold text-neutral-700 backdrop-blur"
              >
                {h}
              </li>
            ))}
          </ul>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <button
              onClick={() => scrollTo("catalog")}
              className="group inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-4 text-sm font-bold uppercase tracking-wider text-neutral-50 shadow-[0_10px_30px_-12px_rgb(23_23_23/0.5)] transition hover:bg-neutral-800 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Shop the catalog
              <ArrowDownwardRounded
                sx={{ fontSize: 18 }}
                className="transition-transform duration-300 ease-out-expo group-hover:translate-y-0.5"
              />
            </button>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-300/80 bg-neutral-50/80 px-6 py-4 text-sm font-bold uppercase tracking-wider text-neutral-800 backdrop-blur transition hover:border-neutral-400 hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <DirectionsOutlined sx={{ fontSize: 18 }} />
              Get Directions
            </a>
          </div>
        </div>

        {/* Bento */}
        <div className="col-span-6 grid auto-rows-[9.5rem] grid-cols-3 gap-3 xl:auto-rows-[8rem] lg:col-span-1 md:auto-rows-[7rem] xs:grid-cols-2">
          <figure
            data-hero-tile
            className="group relative col-span-2 row-span-2 overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-200"
          >
            <Image
              src="/images/store/storefront.jpg"
              alt="Step Inn storefront opposite Presby Park, Dormaa Ahenkro"
              fill
              priority
              sizes="(max-width: 1023px) 66vw, 33vw"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-3 bottom-3 rounded-2xl bg-neutral-50/90 px-4 py-2.5 text-xs font-semibold text-neutral-700 backdrop-blur">
              {business.address.floor}
            </figcaption>
          </figure>

          <div
            data-hero-tile
            className="flex flex-col justify-between rounded-3xl border border-neutral-200/60 bg-neutral-50/90 p-5 backdrop-blur xs:p-4"
          >
            <span className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-neutral-400">
              Google rating
            </span>
            <div>
              <p className="flex items-center gap-1 text-4xl font-black tracking-tight text-neutral-900 md:text-3xl">
                {business.rating.value}
                <StarRounded className="text-brand-600" />
              </p>
              <p className="text-xs text-neutral-500">{business.rating.count} reviews</p>
            </div>
          </div>

          <figure
            data-hero-tile
            className="group relative row-span-2 overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-200 xs:row-span-1"
          >
            <Image
              src="/images/store/interior.jpg"
              alt="Inside Step Inn — stocked grocery aisles"
              fill
              sizes="(max-width: 479px) 100vw, (max-width: 1023px) 33vw, 17vw"
              className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
            />
          </figure>

          <div
            data-hero-tile
            className="col-span-2 flex flex-col justify-between rounded-3xl border border-neutral-200/60 bg-neutral-50/90 p-5 backdrop-blur xs:p-4"
          >
            <span className="flex items-center gap-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-neutral-400">
              <AccessTimeRounded sx={{ fontSize: 14 }} /> Open 7 days
            </span>
            <StoreStatus tone="light" />
            <dl className="grid grid-cols-2 gap-x-4 text-xs text-neutral-600">
              {business.hours.map((h) => (
                <div key={h.days}>
                  <dt className="font-semibold text-neutral-900">{h.days}</dt>
                  <dd>{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
