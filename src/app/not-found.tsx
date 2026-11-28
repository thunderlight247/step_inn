import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 pb-40 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-neutral-400">404</p>
      <h1 className="mt-3 text-display-sm font-extrabold text-neutral-900">This aisle doesn&apos;t exist</h1>
      <p className="mt-2 text-neutral-500">The page you&apos;re looking for isn&apos;t here — but the shop is.</p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-neutral-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-50 transition hover:bg-neutral-800"
      >
        Back to Step Inn
      </Link>
    </main>
  );
}
