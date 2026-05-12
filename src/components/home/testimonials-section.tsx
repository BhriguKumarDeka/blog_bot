export function TestimonialsSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-3xl font-extrabold text-foreground sm:text-5xl text-center">What people are saying</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "Cut our inbox noise by half in one week.",
            "Our team alignment improved immediately.",
            "The triage flow feels like hiring an ops assistant."
          ].map((quote, i) => (
            <blockquote key={i} className="rounded-3xl bg-accent-light/50 p-10 text-lg font-bold text-foreground italic border border-accent-light shadow-xl shadow-accent/5">
              &quot;{quote}&quot;
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
