import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F15A24]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-extrabold text-[#142747] sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 text-base text-[#667085]">
        The link may have moved, or the address may be incorrect. Explore MCS Engineering, MCS Ceylon Travels, or return home.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" variant="primary" size="md">
          Go to Homepage
        </Button>
        <Button href="/engineering" variant="outline" size="md">
          MCS Engineering
        </Button>
        <Button href="/travels" variant="teal" size="md">
          MCS Ceylon Travels
        </Button>
      </div>
    </section>
  );
}
