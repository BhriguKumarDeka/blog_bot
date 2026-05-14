export function HowItWorks() {
  return (
    <section className="bg-foreground py-24 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-16 text-3xl font-extrabold sm:text-5xl">How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { step: 1, title: "Connect your inbox", text: "Link your Gmail or Outlook account to Organize Email." },
            { step: 2, title: "Done", text: "That's it! No complex setup or configuration required." },
            { step: 3, title: "Auto-categorizes emails", text: "The app automatically organizes and categorizes all incoming emails." },
          ].map((item) => (
            <div key={item.step} className="rounded-3xl bg-[#111] p-10 border border-white/5 hover:border-accent/30 transition-all group shadow-2xl shadow-black/50">
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-4">Step {item.step}</p>
              <h3 className="text-xl font-bold mb-4">{item.title}</h3>
              <p className="text-sm font-medium text-white/50 leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
