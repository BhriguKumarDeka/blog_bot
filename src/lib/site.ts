function resolveSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (configuredUrl) {
    return configuredUrl.replace(/\/$/, "");
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();

  if (vercelUrl) {
    const normalized = vercelUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
    return `https://${normalized}`;
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  name: "Organize Email",
  description:
    "Everything you need to stay on top of your inbox. Unsubscribe from 1000+ emails in seconds and organize with drag & pin.",
  url: resolveSiteUrl(),
  ogImage: "/screenshots/screen-1.svg",
  links: {
    twitter: "",
    linkedin: "https://www.linkedin.com/company/organize-email/",
    youtube: "https://www.youtube.com/@organizeemail",
  },
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
