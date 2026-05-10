import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for using OrganizeEmail.",
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
      <p className="text-sm text-zinc-500">Effective Date: January 10, 2026 — Last Updated: Dec 17, 2025</p>

      <p>
        Welcome to OrganizeEmail. These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use of the
        OrganizeEmail application, websites, and related services (collectively, the &ldquo;Service&rdquo;). By using the
        Service, you agree to be bound by these Terms and our Privacy Policy.
      </p>

      <h2 className="text-2xl font-semibold">1. Eligibility</h2>
      <p>You must be at least the age of legal majority in your jurisdiction (or have valid parental consent) to use the Service. The Service is not intended for children under 13.</p>

      <h2 className="text-2xl font-semibold">2. Description of Service</h2>
      <p>
        OrganizeEmail is an AI-powered email organization application built on the Gmail API using read-only access.
        Core features include smart categorization, email analysis, summaries, and productivity assistance without modifying user emails.
      </p>
      <p>
        OrganizeEmail does not store Gmail message bodies or attachments on its own servers. Data is processed securely
        and transiently as described in the Privacy Policy.
      </p>
      <p>
        From time to time we may offer features marked as Beta, or Preview. Such features are provided &ldquo;as is&rdquo;,
        may change or be discontinued at any time, and are not included in any SLA. Your feedback helps us improve them.
      </p>

      <h2 className="text-2xl font-semibold">3. Account Registration &amp; Security</h2>
      <ul className="list-disc pl-5">
        <li>You must authorize read-only access using a valid Google Account (OAuth 2.0).</li>
        <li>OrganizeEmail never sees or stores your Google password.</li>
        <li>You are responsible for activity under your account.</li>
      </ul>

      <h2 className="text-2xl font-semibold">4. Acceptable Use Policy</h2>
      <p>You agree not to:</p>
      <ul className="list-disc pl-5">
        <li>Send unsolicited or commercial spam, phishing content or malware using the Service.</li>
        <li>Abuse Google&apos;s or OrganizeEmail&apos;s rate limits, attempt to scrape, reverse‑engineer or probe our infrastructure.</li>
        <li>Use the Service in violation of applicable laws, export regulations, or privacy statutes.</li>
        <li>Upload or distribute content that is illegal, defamatory, or infringes the rights of others.</li>
      </ul>

      <h2 className="text-2xl font-semibold">5. Privacy &amp; Data Protection</h2>
      <p>Your use of the Service is governed by our Privacy Policy. We do not sell or rent user data. Email content is not permanently stored on our servers.</p>

      <h2 className="text-2xl font-semibold">6. Termination</h2>
      <p>We may suspend or terminate access if these Terms are violated, the Service is discontinued, or as required by law.</p>

      <h2 className="text-2xl font-semibold">7. Disclaimer of Warranties</h2>
      <p>The Service is provided &ldquo;as is&rdquo; without warranties of any kind. We do not guarantee uninterrupted or error-free operation.</p>

      <h2 className="text-2xl font-semibold">8. Limitation of Liability</h2>
      <p>To the maximum extent permitted by law, OrganizeEmail shall not be liable for indirect, incidental, or consequential damages.</p>

      <h2 className="text-2xl font-semibold">9. Governing Law</h2>
      <p>These Terms are governed by the laws of the applicable jurisdiction without regard to conflict-of-law principles.</p>

      <h2 className="text-2xl font-semibold">10. Contact</h2>
      <p>If you have questions about these Terms, contact us at: admin@sayne.design</p>

      <p className="text-sm text-zinc-500">© 2026 OrganizeEmail by Sayne Design</p>
    </main>
  );
}
