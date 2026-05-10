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
  name: "MailPilot",
  description:
    "MailPilot helps teams and founders organize email, reclaim focus, and move work forward with less inbox friction.",
  url: resolveSiteUrl(),
  ogImage: "/screenshots/screen-1.svg",
  links: {
    twitter: "",
    linkedin: "https://www.linkedin.com/company/saynedesign/",
    youtube: "https://www.youtube.com/@organizeemail",
    github: "https://github.com",
  },
};

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];
