export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "Clarity at the speed of your business.";
export const APP_DESCRIPTION =
  "Real-time SaaS analytics that turn raw data into revenue-driving decisions.";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "#features" },
  { label: "Metrics", href: "#metrics" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const navCTA = {
  label: "Get Started Free",
  href: "#contact",
};

export interface KpiCard {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  prefix?: string;
  suffix?: string;
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export const pricingTiers: PricingTier[] = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 5 team members",
      "10 dashboards",
      "30-day data retention",
      "Email reports",
      "Basic KPI cards",
    ],
    highlighted: false,
    cta: "Start Free Trial",
  },
  {
    name: "Growth",
    price: "$89",
    period: "/month",
    description: "For scaling teams that need deeper insights and automation.",
    features: [
      "Up to 25 team members",
      "Unlimited dashboards",
      "1-year data retention",
      "Slack & email alerts",
      "Advanced charts & funnels",
      "Custom segments",
    ],
    highlighted: true,
    cta: "Start Free Trial",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "Tailored analytics infrastructure for large organizations.",
    features: [
      "Unlimited team members",
      "Unlimited dashboards",
      "Unlimited data retention",
      "Dedicated support",
      "SSO & SAML",
      "Custom integrations",
      "SLA guarantee",
    ],
    highlighted: false,
    cta: "Contact Sales",
  },
];

export const features = [
  {
    icon: "Activity",
    title: "Real-Time KPI Tracking",
    description:
      "Monitor revenue, MRR, churn, and active users the moment data changes — no manual refreshes.",
  },
  {
    icon: "Layout",
    title: "Customizable Dashboards",
    description:
      "Drag-and-drop widgets, saved views, and shareable links so every team sees what matters most.",
  },
  {
    icon: "GitBranch",
    title: "Funnel & Cohort Analysis",
    description:
      "Understand exactly where users drop off and which cohorts drive lifetime value.",
  },
  {
    icon: "Bell",
    title: "Smart Alerts",
    description:
      "Set threshold-based alerts delivered via Slack, email, or webhook — catch anomalies before they hurt.",
  },
  {
    icon: "FileText",
    title: "Automated Reports",
    description:
      "Schedule weekly or monthly PDF/CSV reports for stakeholders without lifting a finger.",
  },
  {
    icon: "Lock",
    title: "Enterprise-Grade Security",
    description:
      "SOC 2 Type II, SSO, role-based access, and end-to-end encryption keep your data safe.",
  },
];