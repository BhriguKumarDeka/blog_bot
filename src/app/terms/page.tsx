import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for using MailPilot services.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Terms and Conditions</h1>
      <p className="text-sm text-zinc-500">Last updated: May 10, 2026</p>
      <p>
        By using MailPilot, you agree to these terms. Please review them carefully before using the
        platform.
      </p>
      <h2 className="text-2xl font-semibold">Acceptable Use</h2>
      <p>
        You agree not to misuse the service, interfere with system operation, or violate applicable
        laws.
      </p>
      <h2 className="text-2xl font-semibold">Accounts and Security</h2>
      <p>
        You are responsible for safeguarding account credentials and all activity under your account.
      </p>
      <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
      <p>
        MailPilot is provided as-is. Liability is limited to the maximum extent permitted by law.
      </p>
    </main>
  );
}
