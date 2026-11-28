"use client";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import DirectionsOutlined from "@mui/icons-material/DirectionsOutlined";
import PlaceOutlined from "@mui/icons-material/PlaceOutlined";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import StarRounded from "@mui/icons-material/StarRounded";
import StarHalfRounded from "@mui/icons-material/StarHalfRounded";
import StarBorderRounded from "@mui/icons-material/StarBorderRounded";
import WhatsApp from "@mui/icons-material/WhatsApp";
import { business, WEEKDAY_NAMES } from "@/data/business";
import { formatMinutes } from "@/lib/storeHours";
import { useStoreStatus } from "@/hooks/useStoreStatus";
import StoreStatus from "../navbar/StoreStatus";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Stars({ value }: { value: number }) {
  return (
    <span className="flex text-brand-600" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const fill = value - i;
        if (fill >= 0.75) return <StarRounded key={i} fontSize="small" />;
        if (fill >= 0.25) return <StarHalfRounded key={i} fontSize="small" />;
        return <StarBorderRounded key={i} fontSize="small" />;
      })}
    </span>
  );
}

// Monday-first order for the hours table
const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default function LocationSection() {
  const scope = useRef<HTMLElement>(null);
  const status = useStoreStatus();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-loc-tile]", {
          y: 40,
          opacity: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: scope.current, start: "top 78%", once: true },
        });
      });
    },
    { scope },
  );

  const tile = "rounded-3xl border border-neutral-200/60 bg-neutral-50 p-6 md:p-5";

  return (
    <section
      ref={scope}
      id="location"
      aria-labelledby="location-title"
      className="w-full border-t border-neutral-200/60 bg-neutral-100/70"
    >
      <div className="mx-auto max-w-[1440px] px-8 pb-40 pt-20 lg:pt-14 md:px-4 md:pb-28 md:pt-10">
        <div className="flex items-end justify-between gap-6 md:flex-col md:items-start md:gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">Visit us</p>
            <h2 id="location-title" className="mt-2 text-display-sm font-extrabold text-neutral-900">
              Location &amp; hours
            </h2>
          </div>
          <StoreStatus tone="light" />
        </div>

        <div className="mt-8 grid auto-rows-[minmax(10rem,auto)] grid-cols-4 gap-3 lg:grid-cols-2 sm:grid-cols-1">
          {/* Map */}
          <div
            data-loc-tile
            className="relative col-span-2 row-span-2 min-h-[22rem] overflow-hidden rounded-3xl border border-neutral-200/60 bg-neutral-200 sm:col-span-1"
          >
            <iframe
              title="Map showing Step Inn Shopping Center, Dormaa Ahenkro"
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale-[35%] transition duration-500 hover:grayscale-0"
            />
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-neutral-50 shadow-lg transition hover:bg-neutral-800 active:translate-y-px focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              <DirectionsOutlined sx={{ fontSize: 16 }} />
              Open in Google Maps
            </a>
          </div>

          {/* Address */}
          <address data-loc-tile className={`${tile} col-span-2 flex flex-col not-italic lg:col-span-2 sm:col-span-1`}>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-neutral-100 text-neutral-700">
              <PlaceOutlined fontSize="small" />
            </span>
            <p className="mt-4 text-lg font-bold leading-snug text-neutral-900">
              {business.address.street}
              <br />
              {business.address.landmark}, {business.address.locality}
            </p>
            <p className="mt-1 text-sm text-neutral-500">{business.address.floor}</p>
            <p className="mt-4 border-t border-neutral-200/60 pt-4 text-sm text-neutral-600">
              <span className="font-semibold text-neutral-900">Branch: </span>
              {business.branchNote}
            </p>
          </address>

          {/* Hours */}
          <div data-loc-tile className={`${tile} row-span-2 lg:row-span-1`}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Opening hours</h3>
            <table className="mt-4 w-full text-sm">
              <caption className="sr-only">Step Inn opening hours</caption>
              <tbody>
                {ORDER.map((day) => {
                  const s = business.weeklySchedule[day];
                  const today = status?.today === day;
                  return (
                    <tr
                      key={day}
                      className={`border-b border-neutral-200/60 last:border-b-0 ${today ? "font-bold text-neutral-900" : "text-neutral-600"}`}
                    >
                      <th scope="row" className="py-2 text-left font-[inherit]">
                        {WEEKDAY_NAMES[day]}
                        {today && (
                          <span className="ml-2 rounded-full bg-neutral-900 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-neutral-50">
                            Today
                          </span>
                        )}
                      </th>
                      <td className="py-2 text-right tabular-nums">
                        {formatMinutes(s.open)} – {formatMinutes(s.close)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Rating */}
          <div data-loc-tile className={`${tile} row-span-2 flex flex-col justify-between lg:row-span-1`}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">On Google</h3>
            <div>
              <p className="text-5xl font-black tracking-tight text-neutral-900">
                {business.rating.value}
                <span className="ml-1 text-lg font-bold text-neutral-400">/ 5</span>
              </p>
              <div className="mt-1 flex items-center gap-2">
                <Stars value={business.rating.value} />
                <span className="text-sm text-neutral-500">
                  {business.rating.value} ★ based on {business.rating.count} reviews
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-neutral-500">
              Known for {business.knownFor.map((k) => k.toLowerCase()).join(", ")}.
            </p>
          </div>

          {/* Contact */}
          <div data-loc-tile className={`${tile} col-span-2 flex flex-col gap-4 lg:col-span-2 sm:col-span-1`}>
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-neutral-400">Call or WhatsApp</h3>
            <ul className="grid grid-cols-3 gap-2 md:grid-cols-1">
              {business.phones.map((p) => (
                <li key={p.tel}>
                  <a
                    href={`tel:${p.tel}`}
                    className="flex items-center gap-2 rounded-2xl border border-neutral-200/60 px-4 py-3 text-sm font-semibold tabular-nums text-neutral-800 transition hover:border-neutral-300 hover:bg-neutral-100"
                  >
                    <PhoneIphoneOutlined sx={{ fontSize: 16 }} className="text-neutral-400" />
                    {p.display}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`https://wa.me/${business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-neutral-900 underline-offset-4 hover:underline"
            >
              <WhatsApp sx={{ fontSize: 18 }} /> Chat with us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
