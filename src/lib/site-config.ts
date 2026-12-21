export const SITE_CONFIG = {
  brandName: "Harborline",
  tagline: "Software, mobile, and cloud engineering with the scope written down first.",
  shortDescription:
    "Product discovery, software engineering, APIs, mobile applications, cloud operations, and carefully scoped digital engineering.",
  legalOperator:
    "Harborline is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States.",
  addressLines: [
    "8 The Green",
    "STE A",
    "Dover, DE 19901",
    "United States",
  ],
  addressNote:
    "The company address below is a registered address. It is not described as a visitor office.",
  // Public domain is not yet confirmed; canonicals are only emitted when NEXT_PUBLIC_SITE_URL is explicitly configured.
  publicUrl: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "",
};

export interface NavItem {
  label: string;
  href: string;
}

export const SERVICE_NAV_ITEMS = [
  {
    label: "Services overview",
    href: "/services/",
    description: "All six engineering capabilities and scope boundaries.",
  },
  {
    label: "Product discovery and technical planning",
    href: "/services/product-discovery/",
    description: "Written scope, constraints, and first-release boundaries.",
  },
  {
    label: "Web application engineering",
    href: "/services/web-applications/",
    description: "Browser-based products and internal tools with retestable checks.",
  },
  {
    label: "APIs and integrations",
    href: "/services/apis-integrations/",
    description: "Explicit interface contracts, error handling, and data exchange.",
  },
  {
    label: "Mobile apps",
    href: "/services/mobile-apps/",
    description: "iOS and Android builds submitted under your own store account.",
  },
  {
    label: "Cloud, DevOps, and operations",
    href: "/services/cloud-operations/",
    description: "Environments, staged release paths, and named monitoring owners.",
  },
  {
    label: "Blockchain and Web3 engineering",
    href: "/services/blockchain-web3/",
    description: "Labeled specialist option for sites, docs hubs, or integration tooling.",
    badge: "Labeled option",
  },
];

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Industries & use cases", href: "/industries/" },
  { label: "Our approach", href: "/approach/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faqs/" },
];

export const FOOTER_NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "/services/" },
  { label: "Industries and use cases", href: "/industries/" },
  { label: "Our approach", href: "/approach/" },
  { label: "Work", href: "/work/" },
  { label: "Insights", href: "/insights/" },
  { label: "About", href: "/about/" },
  { label: "FAQs", href: "/faqs/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy and legal notice", href: "/privacy/" },
];
