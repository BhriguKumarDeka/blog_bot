import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy and data handling practices for OrganizeEmail.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-16 sm:px-6">
      <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-zinc-500">Effective Date: January 10, 2026 — Last Updated: Aug 25, 2025</p>

      <p>
        OrganizeEmail (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy
        Policy explains how we collect, use, and safeguard your information when you use our services. By using
        OrganizeEmail, you agree to the practices described in this policy.
      </p>

      <h2 className="text-2xl font-semibold">1. Information We Collect</h2>
      <p>We collect only the information required to deliver and improve OrganizeEmail.</p>

      <h3 className="text-lg font-semibold">1.1 Email Metadata</h3>
      <ul className="list-disc pl-5">
        <li>Sender, recipient, timestamp, and subject line</li>
        <li>We do not store the body of your emails</li>
      </ul>

      <h3 className="text-lg font-semibold">1.2 Usage Data</h3>
      <p>Anonymous information such as feature usage, settings, and crash data used strictly to improve reliability and performance.</p>

      <h2 className="text-2xl font-semibold">2. How We Use Your Information</h2>
      <ul className="list-disc pl-5">
        <li>AI assistance for summarization, categorization, and priority alerts</li>
        <li>Customer support and issue resolution</li>
      </ul>
      <p>We never sell personal information and never use your data to train AI models.</p>

      <h2 className="text-2xl font-semibold">3. Data Security</h2>
      <ul className="list-disc pl-5">
        <li>Isolated production environments and hardened pipelines</li>
        <li>Yearly penetration tests and continuous vulnerability scanning</li>
      </ul>
      <p>
        If a security incident affects personal data, we will notify affected users without undue delay and
        regulators within 72 hours where required.
      </p>

      <h2 className="text-2xl font-semibold">4. Data Sharing</h2>
      <p>We do not sell or share data except:</p>
      <ul className="list-disc pl-5">
        <li>Trusted service providers under strict confidentiality</li>
        <li>Legal or regulatory requirements</li>
        <li>Business transfers (merger, acquisition, or asset sale)</li>
      </ul>

      <h2 className="text-2xl font-semibold">5. Data Lifecycle &amp; Retention</h2>
      <ul className="list-disc pl-5">
        <li>Email messages &amp; attachments: accessed in read-only mode and not stored or modified</li>
        <li>Application logs</li>
        <li>OAuth tokens: encrypted and revoked on account deletion</li>
      </ul>

      <h2 className="text-2xl font-semibold">6. Third-Party Sub-processors</h2>
      <p>We are not using any third party processors as of now. If used, will be notified.</p>

      <h2 className="text-2xl font-semibold">7. AI Data Handling</h2>
      <ul className="list-disc pl-5">
        <li>Requests encrypted in transit</li>
        <li>No plaintext written to disk</li>
        <li>No AI training on your data</li>
        <li>Zero-retention endpoints where supported</li>
      </ul>

      <h2 className="text-2xl font-semibold">8. Your Privacy Rights</h2>
      <p>Under GDPR and similar laws, you may request access, correction, export, or deletion of your data at any time.</p>
      <p>Contact: admin@sayne.design — We respond within 30 days.</p>

      <h2 className="text-2xl font-semibold">9. OAuth Scope Transparency</h2>
      <p>
        OrganizeEmail uses Google OAuth 2.0 for secure authentication and requests the following Gmail API scope:
      </p>
      <pre className="rounded bg-zinc-100 p-3 text-sm dark:bg-zinc-800">https://www.googleapis.com/auth/gmail.readonly</pre>
      <ul className="list-disc pl-5">
        <li>This scope allows read-only access to email metadata and message content.</li>
        <li>The application cannot send, delete, modify, or move emails.</li>
        <li>No changes are made to the user&apos;s Gmail account.</li>
      </ul>
      <p>Users may revoke OrganizeEmail&apos;s access at any time from their Google Account security settings.</p>

      <h2 className="text-2xl font-semibold">10. Cookies &amp; Tracking</h2>
      <p>We use essential cookies and consent-based analytics only. No advertising or cross-site tracking cookies are used.</p>

      <h2 className="text-2xl font-semibold">11. Children&apos;s Privacy</h2>
      <p>OrganizeEmail is not intended for children under 13 and does not knowingly collect data from children.</p>

      <h2 className="text-2xl font-semibold">12. Changes to This Policy</h2>
      <p>We may update this policy from time to time. Continued use of the service indicates acceptance of the updated policy.</p>

      <h2 className="text-2xl font-semibold">13. International Transfers</h2>
      <p>Data is processed in India, with strong technical and organizational safeguards.</p>

      <p className="text-sm text-zinc-500">© 2026 OrganizeEmail by Sayne Design</p>
    </main>
  );
}
