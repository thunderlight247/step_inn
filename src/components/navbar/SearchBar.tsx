"use client";
import { useEffect, useState, type FormEvent } from "react";
import SearchRounded from "@mui/icons-material/SearchRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import { useAppContext } from "@/context/AppContext";
import { useScrollToSection } from "../shared/SmoothScroll";

/** Search filters the catalog live. Comma-separated terms work, like GrocerGo (e.g. "rice, oil"). */
export default function SearchBar({ className = "" }: { className?: string }) {
  const { searchTerm, setSearchTerm } = useAppContext();
  const [value, setValue] = useState(searchTerm);
  const scrollTo = useScrollToSection();

  // keep in sync when the catalog clears the search
  useEffect(() => setValue(searchTerm), [searchTerm]);

  // debounce live filtering
  useEffect(() => {
    const t = window.setTimeout(() => setSearchTerm(value), 180);
    return () => window.clearTimeout(t);
  }, [value, setSearchTerm]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSearchTerm(value);
    scrollTo("catalog");
  };

  return (
    <form role="search" onSubmit={submit} className={`group relative flex w-full ${className}`}>
      <label htmlFor="site-search" className="sr-only">
        Search products
      </label>
      <SearchRounded
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors group-focus-within:text-neutral-700"
        fontSize="small"
      />
      <input
        id="site-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        spellCheck={false}
        autoComplete="off"
        placeholder="Search rice, diapers, phones… (use commas for several)"
        className="h-11 w-full rounded-l-full border border-neutral-200/80 bg-neutral-50 pl-10 pr-9 text-sm text-neutral-800 outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:bg-white/70 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setValue("");
            setSearchTerm("");
          }}
          className="absolute right-[5.5rem] top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-400 transition hover:bg-neutral-200/70 hover:text-neutral-700 sm:right-14"
        >
          <CloseRounded sx={{ fontSize: 16 }} />
        </button>
      )}
      <button
        type="submit"
        aria-label="Search the catalog"
        className="flex h-11 items-center gap-2 rounded-r-full bg-neutral-800 px-5 text-[0.7rem] font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-700 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:px-4"
      >
        <span className="sm:hidden">Search</span>
        <SearchRounded className="hidden sm:block" fontSize="small" />
      </button>
    </form>
  );
}
