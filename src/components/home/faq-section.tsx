const faqs = [
  {
    q: "How does the unsubscribe feature work?",
    a: "Organize Email identifies promotional lists and newsletters, allowing you to unsubscribe from them in a single tap through secure, official API integrations.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. We use industry-standard encryption and official OAuth protocols. Your data is never stored on our servers; we only provide the interface to manage your existing inbox.",
  },
  {
    q: "Does it work with Gmail and Outlook?",
    a: "Absolutely. Organize Email is designed to work seamlessly with major email providers while providing a unified, clean interface.",
  },
];

export function FAQSection() {
  return (
    <section className="py-24 bg-accent-light/20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-center text-3xl font-extrabold text-foreground sm:text-5xl">FAQ</h2>
        <div className="space-y-4">
          {faqs.map((item) => (
            <details key={item.q} className="group rounded-3xl border border-accent-light bg-white p-8 shadow-xl shadow-accent/5 transition-all open:shadow-2xl">
              <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-bold text-foreground">
                {item.q}
                <span className="transition-transform group-open:rotate-180 text-accent">↓</span>
              </summary>
              <p className="mt-4 text-base font-medium text-muted leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
