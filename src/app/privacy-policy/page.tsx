import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for MailPilot.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-zinc-500">Last updated: May 10, 2026</p>
      <p>
        MailPilot is committed to protecting your privacy. This page explains what data we collect,
        how we use it, and your rights regarding your information.
      </p>
      <h2 className="text-2xl font-semibold">Information We Collect</h2>
      <p>
        We collect account details, usage analytics, and support requests to provide and improve the
        service.
      </p>
      <h2 className="text-2xl font-semibold">How We Use Data</h2>
      <p>
        Data is used to operate the product, personalize features, and maintain security and support.
      </p>
      <h2 className="text-2xl font-semibold">Your Rights</h2>
      <p>
        You can request access, correction, or deletion of your data by contacting our support team.
      </p>
    </main>
  );
}
