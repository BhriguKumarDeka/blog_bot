import type { Metadata } from "next";
import { Mail, MessageSquareText } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get support, ask sales questions, or contact the MailPilot team.",
};

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6">
      <section className="mb-10 space-y-4">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Contact and Support</h1>
        <p className="max-w-2xl text-zinc-600 dark:text-zinc-300">
          Need help, partnership details, or enterprise support? Reach us through the channels below.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <Mail className="mb-4 size-5" />
          <h2 className="text-xl font-semibold">Email Support</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            For product and account issues.
          </p>
          <a className="mt-4 block text-sm font-semibold hover:underline" href="mailto:support@mailpilot.app">
            support@mailpilot.app
          </a>
        </article>

        <article className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <MessageSquareText className="mb-4 size-5" />
          <h2 className="text-xl font-semibold">Sales and Partnerships</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">
            For team plans, pricing, and integrations.
          </p>
          <a className="mt-4 block text-sm font-semibold hover:underline" href="mailto:hello@mailpilot.app">
            hello@mailpilot.app
          </a>
        </article>
      </section>
    </main>
  );
}
