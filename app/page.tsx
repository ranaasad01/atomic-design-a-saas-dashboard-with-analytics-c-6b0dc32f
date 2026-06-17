"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { Activity, ArrowRight, Check, Star, Users, TrendingUp, Zap, Shield, BarChart2, Bell, Layout, GitBranch, FileText, Lock, ChevronDown, Mail, Sparkles } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION, pricingTiers, features } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";

// ─── Inline mock data ────────────────────────────────────────────────────────

const revenueData = [
  { month: "Jan", mrr: 42000, arr: 504000 },
  { month: "Feb", mrr: 47500, arr: 570000 },
  { month: "Mar", mrr: 51200, arr: 614400 },
  { month: "Apr", mrr: 55800, arr: 669600 },
  { month: "May", mrr: 61400, arr: 736800 },
  { month: "Jun", mrr: 68900, arr: 826800 },
  { month: "Jul", mrr: 74200, arr: 890400 },
  { month: "Aug", mrr: 81600, arr: 979200 },
  { month: "Sep", mrr: 89300, arr: 1071600 },
  { month: "Oct", mrr: 96700, arr: 1160400 },
  { month: "Nov", mrr: 104200, arr: 1250400 },
  { month: "Dec", mrr: 112800, arr: 1353600 },
];

const userGrowthData = [
  { month: "Jan", active: 1200, churned: 80 },
  { month: "Feb", active: 1450, churned: 95 },
  { month: "Mar", active: 1680, churned: 72 },
  { month: "Apr", active: 1920, churned: 110 },
  { month: "May", active: 2240, churned: 88 },
  { month: "Jun", active: 2580, churned: 102 },
  { month: "Jul", active: 2910, churned: 91 },
  { month: "Aug", active: 3350, churned: 115 },
  { month: "Sep", active: 3780, churned: 98 },
  { month: "Oct", active: 4210, churned: 130 },
  { month: "Nov", active: 4690, churned: 112 },
  { month: "Dec", active: 5200, churned: 125 },
];

const channelData = [
  { name: "Organic", value: 38, color: "#6366f1" },
  { name: "Paid Search", value: 24, color: "#8b5cf6" },
  { name: "Referral", value: 19, color: "#a78bfa" },
  { name: "Social", value: 12, color: "#c4b5fd" },
  { name: "Direct", value: 7, color: "#ddd6fe" },
];

const conversionData = [
  { stage: "Visitors", count: 48200 },
  { stage: "Sign-ups", count: 12400 },
  { stage: "Activated", count: 7800 },
  { stage: "Converted", count: 3200 },
  { stage: "Retained", count: 2100 },
];

const kpiCards = [
  { label: "Monthly Recurring Revenue", value: "$112,800", change: "+16.4%", positive: true, icon: TrendingUp, color: "indigo" },
  { label: "Active Users", value: "5,200", change: "+10.8%", positive: true, icon: Users, color: "violet" },
  { label: "Churn Rate", value: "2.4%", change: "-0.6%", positive: true, icon: Activity, color: "emerald" },
  { label: "Avg. Revenue / User", value: "$21.69", change: "+5.1%", positive: true, icon: BarChart2, color: "sky" },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Growth",
    company: "Vercel",
    avatar: "/images/sarah-chen-head-of-growth.jpg",
    quote: "Pulse Analytics cut our reporting time by 80%. We went from weekly spreadsheets to real-time dashboards our entire team actually uses.",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    role: "CTO",
    company: "Linear",
    avatar: "/images/marcus-webb-cto-linear.jpg",
    quote: "The funnel analysis alone paid for itself in the first month. We identified a massive drop-off in onboarding and fixed it within a week.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "VP of Product",
    company: "Notion",
    avatar: "/images/priya-nair-vp-product-notion.jpg",
    quote: "Finally, an analytics tool that doesn't require a data engineer to set up. Our PMs are self-sufficient and shipping faster than ever.",
    stars: 5,
  },
];

const integrations = [
  { name: "Stripe", logo: "💳", desc: "Revenue & billing" },
  { name: "Segment", logo: "⚡", desc: "Event tracking" },
  { name: "Slack", logo: "💬", desc: "Alert delivery" },
  { name: "HubSpot", logo: "🔶", desc: "CRM sync" },
  { name: "Salesforce", logo: "☁️", desc: "Enterprise CRM" },
  { name: "Mixpanel", logo: "📊", desc: "Product analytics" },
  { name: "Intercom", logo: "💬", desc: "Customer success" },
  { name: "Zapier", logo: "⚙️", desc: "Automation" },
];

const iconMap: Record<string, React.ElementType> = {
  Activity,
  Layout,
  GitBranch,
  Bell,
  FileText,
  Lock,
};

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-slate-900 border border-slate-700/60 rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-slate-400 text-xs mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name === "mrr" || entry.name === "arr"
            ? `$${(entry.value ?? 0).toLocaleString()}`
            : (entry.value ?? 0).toLocaleString()}
          <span className="text-slate-400 font-normal ml-1 text-xs">{entry.name.toUpperCase()}</span>
        </p>
      ))}
    </div>
  );
}

// ─── Section: Hero ────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-4">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/8 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-sky-600/8 rounded-full blur-[100px]" />
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-sm font-medium mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          Now with AI-powered anomaly detection
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeInUp}
          className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] mb-6"
        >
          Analytics that{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
            drive revenue
          </span>
          , not just reports.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeInUp}
          className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {APP_DESCRIPTION} Connect your stack in minutes, and watch your KPIs come alive in real time.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow duration-200"
          >
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </motion.a>
          <motion.a
            href="#features"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-slate-800/60 border border-slate-700/60 text-slate-300 font-semibold text-base hover:text-white hover:border-slate-600 transition-colors duration-200"
          >
            See how it works
            <ChevronDown className="w-4 h-4" />
          </motion.a>
        </motion.div>

        {/* Social proof bar */}
        <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 mb-16">
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> No credit card required</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> 14-day free trial</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> Cancel anytime</span>
          <span className="flex items-center gap-1.5"><Check className="w-4 h-4 text-emerald-500" /> SOC 2 Type II certified</span>
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          variants={scaleIn}
          className="relative mx-auto max-w-5xl rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl shadow-black/50 bg-slate-900/80 backdrop-blur-sm"
        >
          {/* Fake browser chrome */}
          <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
            <div className="flex-1 mx-4 h-6 rounded-md bg-slate-700/60 flex items-center px-3">
              <span className="text-slate-500 text-xs">app.pulseanalytics.io/dashboard</span>
            </div>
          </div>

          {/* Mini dashboard */}
          <div className="p-6 grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {kpiCards.map((kpi) => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="bg-slate-800/60 rounded-xl p-4 border border-slate-700/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400 text-xs font-medium truncate pr-2">{kpi.label}</span>
                    <Icon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                  </div>
                  <p className="text-white text-xl font-bold">{kpi.value}</p>
                  <p className={`text-xs mt-1 font-medium ${kpi.positive ? "text-emerald-400" : "text-red-400"}`}>{kpi.change} vs last month</p>
                </div>
              );
            })}
          </div>

          <div className="px-6 pb-6">
            <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
              <p className="text-slate-400 text-xs font-medium mb-3">MRR Growth — Last 12 Months</p>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heroMrrGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} />
                  <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2} fill="url(#heroMrrGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ─── Section: Metrics ─────────────────────────────────────────────────────────

function MetricsSection() {
  const [activeChart, setActiveChart] = useState<"revenue" | "users">("revenue");

  return (
    <section id="metrics" className="py-24 px-4 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Live Analytics
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Every metric that matters,{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">in one place</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 text-lg max-w-2xl mx-auto">
            From MRR to churn, from activation to retention — Pulse surfaces the numbers your team needs to make confident decisions.
          </motion.p>
        </motion.div>

        {/* Chart toggle */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex bg-slate-800/60 border border-slate-700/50 rounded-xl p-1 gap-1">
            {(["revenue", "users"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveChart(tab)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  activeChart === tab
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {tab === "revenue" ? "Revenue Growth" : "User Growth"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Main chart */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 mb-8 shadow-xl"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-white font-bold text-lg">
                {activeChart === "revenue" ? "Monthly Recurring Revenue" : "Active Users"}
              </h3>
              <p className="text-slate-400 text-sm">Jan – Dec 2024</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/25">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 text-sm font-semibold">
                {activeChart === "revenue" ? "+168% YoY" : "+333% YoY"}
              </span>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={300}>
            {activeChart === "revenue" ? (
              <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="mrrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="mrr" stroke="#6366f1" strokeWidth={2.5} fill="url(#mrrGrad)" />
              </AreaChart>
            ) : (
              <AreaChart data={userGrowthData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.5} />
                <XAxis dataKey="month" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => v.toLocaleString()} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="active" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#usersGrad)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </motion.div>

        {/* Secondary charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Acquisition channels */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-white font-bold text-base mb-1">Acquisition Channels</h3>
            <p className="text-slate-400 text-sm mb-6">Where your users come from</p>
            <div className="flex items-center gap-6">
              <ResponsiveContainer width={160} height={160}>
                <PieChart>
                  <Pie data={channelData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} paddingAngle={3} dataKey="value">
                    {channelData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {channelData.map((ch) => (
                  <div key={ch.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: ch.color }} />
                      <span className="text-slate-300 text-sm">{ch.name}</span>
                    </div>
                    <span className="text-white text-sm font-semibold">{ch.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Conversion funnel */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 shadow-xl"
          >
            <h3 className="text-white font-bold text-base mb-1">Conversion Funnel</h3>
            <p className="text-slate-400 text-sm mb-6">Visitor → Retained customer</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={conversionData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" strokeOpacity={0.4} horizontal={false} />
                <XAxis type="number" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => v.toLocaleString()} />
                <YAxis type="category" dataKey="stage" tick={{ fill: "#94a3b8", fontSize: 12 }} axisLine={false} tickLine={false} width={72} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#6366f1" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Section: Features ────────────────────────────────────────────────────────

function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-4 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Platform Features
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Built for teams that{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">move fast</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 text-lg max-w-2xl mx-auto">
            Everything you need to understand your product, your users, and your revenue — without a data team.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => {
            const Icon = iconMap[feature.icon] ?? Activity;
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="group bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 hover:border-indigo-500/40 hover:bg-slate-900/80 transition-all duration-300 shadow-lg"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/25 flex items-center justify-center mb-4 group-hover:from-indigo-500/30 group-hover:to-violet-500/30 transition-all duration-300">
                  <Icon className="w-5 h-5 text-indigo-400" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Integrations strip */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="mt-16 bg-slate-900/40 border border-slate-700/40 rounded-2xl p-8"
        >
          <p className="text-center text-slate-400 text-sm font-medium mb-8">
            Connects with your entire stack in minutes
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {integrations.map((int) => (
              <motion.div
                key={int.name}
                whileHover={{ y: -3, scale: 1.05 }}
                className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-800/40 border border-slate-700/30 hover:border-indigo-500/30 hover:bg-slate-800/70 transition-all duration-200 cursor-default"
              >
                <span className="text-2xl">{int.logo}</span>
                <span className="text-white text-xs font-semibold">{int.name}</span>
                <span className="text-slate-500 text-xs">{int.desc}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Section: Social Proof ────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section className="py-24 px-4 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-600/6 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Stats bar */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20"
        >
          {[
            { value: "5,200+", label: "Active teams" },
            { value: "$2.1B", label: "Revenue tracked" },
            { value: "99.9%", label: "Uptime SLA" },
            { value: "4.9/5", label: "G2 rating" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="text-center bg-slate-900/40 border border-slate-700/40 rounded-2xl py-8 px-4"
            >
              <p className="text-4xl font-extrabold text-white mb-1">{stat.value}</p>
              <p className="text-slate-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Customer Stories
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Loved by growth teams{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">worldwide</span>
          </motion.h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600/60 transition-all duration-300 shadow-lg flex flex-col"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 flex-1">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover bg-slate-700"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=6366f1&color=fff`;
                  }}
                />
                <div>
                  <p className="text-white text-sm font-semibold">{t.name}</p>
                  <p className="text-slate-400 text-xs">{t.role} · {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Section: Pricing ─────────────────────────────────────────────────────────

function PricingSection() {
  return (
    <section id="pricing" className="py-24 px-4 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-16"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Simple Pricing
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Transparent pricing,{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">no surprises</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 text-lg max-w-xl mx-auto">
            Start free, scale as you grow. Every plan includes a 14-day trial with full access.
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {pricingTiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className={`relative rounded-2xl p-8 flex flex-col border transition-all duration-300 shadow-xl ${
                tier.highlighted
                  ? "bg-gradient-to-b from-indigo-600/20 to-violet-600/10 border-indigo-500/50 shadow-indigo-500/20"
                  : "bg-slate-900/60 border-slate-700/50 hover:border-slate-600/60"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold shadow-lg shadow-indigo-500/30">
                    <Sparkles className="w-3 h-3" /> Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-white font-bold text-xl mb-1">{tier.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{tier.description}</p>
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                  {tier.period && <span className="text-slate-400 text-sm mb-1">{tier.period}</span>}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${tier.highlighted ? "text-indigo-400" : "text-emerald-400"}`} />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`w-full text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  tier.highlighted
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50"
                    : "bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:border-slate-600"
                }`}
              >
                {tier.cta}
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Section: Contact / CTA ───────────────────────────────────────────────────

function ContactSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-600/8 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="text-center mb-12"
        >
          <motion.span variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-4">
            Get Started
          </motion.span>
          <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Start your free trial today
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 text-lg">
            Join 5,200+ teams already using {APP_NAME} to grow faster. No credit card required.
          </motion.p>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-slate-900/70 border border-slate-700/50 rounded-2xl p-8 shadow-2xl"
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-8"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-white text-xl font-bold mb-2">You're on the list!</h3>
              <p className="text-slate-400 text-sm">We'll be in touch within 24 hours to get your account set up.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Johnson"
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-slate-300 text-sm font-medium mb-1.5">Company</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-medium mb-1.5">Work Email <span className="text-red-400">*</span></label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  required
                  className="w-full bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/30 transition-all duration-200"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow duration-200 flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4" />
                Start Free 14-Day Trial
              </motion.button>
              <p className="text-center text-slate-500 text-xs">
                By signing up you agree to our Terms of Service and Privacy Policy.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Page root ────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <main className="bg-slate-950 min-h-screen">
      <HeroSection />
      <MetricsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}