import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-ink px-5 text-center">
      <p className="kicker text-stellar">404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-metal">
        This district isn&apos;t built yet.
      </h1>
      <p className="mt-4 max-w-md text-mist">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-12 items-center rounded-full bg-cream px-8 text-sm font-semibold text-ink transition-all hover:bg-white"
      >
        Back to the city
      </Link>
    </main>
  );
}
