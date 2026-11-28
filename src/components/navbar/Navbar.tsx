"use client";
import MiniNavbar from "./MiniNavbar";
import SearchBar from "./SearchBar";
import Links from "./Links";
import MobileDrawer from "./MobileDrawer";
import Cart from "./Cart/Cart";
import { useScrollToSection } from "../shared/SmoothScroll";

export default function Navbar() {
  const scrollTo = useScrollToSection();

  return (
    <header
      id="site-header"
      className="sticky top-0 z-50 w-full border-b border-neutral-200/60 bg-neutral-50/90 backdrop-blur-md supports-[backdrop-filter]:bg-neutral-50/75"
    >
      <MiniNavbar />
      <nav aria-label="Main" className="mx-auto flex max-w-[2560px] flex-col px-8 md:px-4">
        <div className="flex h-[4.25rem] items-center gap-8 xl:gap-5 lg:h-auto lg:flex-wrap lg:gap-x-2 lg:gap-y-3 lg:py-3">
          <MobileDrawer />

          {/* LOGO */}
          <button
            type="button"
            onClick={() => scrollTo("top")}
            aria-label="Step Inn Shopping Center — back to top"
            className="flex shrink-0 flex-col items-start text-left leading-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
          >
            <span className="text-[1.6rem] font-black tracking-[-0.04em] text-neutral-900 md:text-2xl">
              STEP <span className="text-brand-600">INN</span>
            </span>
            <span className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.28em] text-neutral-400">
              Shopping Center
            </span>
          </button>

          <SearchBar className="max-w-3xl flex-1 lg:order-last lg:max-w-none lg:basis-full" />

          <div className="ml-auto flex items-center">
            <Cart />
          </div>
        </div>

        <div className="flex h-12 items-center border-t border-neutral-200/60 lg:hidden">
          <Links />
        </div>
      </nav>
    </header>
  );
}
