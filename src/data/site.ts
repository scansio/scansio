/**
 * All site content lives here. Edit this file to change copy, links, roles or
 * dates; the components only lay it out.
 *
 * Rule for this file: every URL has been checked to resolve, and every number
 * comes from a source named in the comment next to it. Leave a field out
 * instead of guessing.
 */
import type { ImageMetadata } from 'astro';

import fasthotspotShot from '../assets/projects/fasthotspot.png';
import nodpackShot from '../assets/projects/nodpack.png';
import fastroShot from '../assets/projects/fastro.png';
import dfreddiesShot from '../assets/projects/dfreddies.png';
import legalcontextShot from '../assets/projects/legalcontext.png';
import enrichmaticShot from '../assets/projects/enrichmatic.png';

export type ActionKind = 'live' | 'source' | 'store' | 'download' | 'package' | 'docs';

export interface Action {
  label: string;
  href: string;
  kind: ActionKind;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  role: string;
  period: string;
  context: string;
  tech: string[];
  outcomes: string[];
  actions: Action[];
  /** Screenshot of the live site. Omit when there is no public site. */
  image?: ImageMetadata;
  imageAlt?: string;
  /** Host shown in the preview frame's address bar. */
  host?: string;
  /**
   * Set only for sites confirmed to render inside an iframe (no
   * X-Frame-Options / frame-ancestors). Add the origin to deploy/nginx.conf too.
   */
  preview?: { url: string; title: string };
  /** Shown instead of a screenshot when there is no public site. */
  flow?: { label: string; steps: string[] };
  /** Where the source lives when it cannot be linked. */
  sourceNote?: string;
}

export interface Role {
  org: string;
  orgUrl?: string;
  title: string;
  period: string;
  place: string;
  summary: string;
  points: string[];
  stack: string[];
}

export interface OpenSourceItem {
  name: string;
  kind: string;
  summary: string;
  role: string;
  stats: { value: string; label: string }[];
  tech: string[];
  actions: Action[];
}

export const profile = {
  name: 'Emmanuel Paul Elom',
  shortName: 'Emmanuel',
  handle: 'scansio',
  title: 'Full-stack software engineer',
  location: 'Abakaliki, Nigeria',
  // Meta description, also reused as the Open Graph description.
  description:
    'Emmanuel Paul Elom (scansio) is a full-stack software engineer with 5+ years of experience who ships web, mobile and desktop products end to end: Nodpack, Fasthotspot, ReblendJS and 43 merged pull requests in the Servo browser engine.',
  intro:
    'I build products end to end: the web app, the mobile and desktop clients, and the infrastructure they run on. Right now that means a mobile CRM at Protomated, a hotspot billing platform of my own, and open-source work from a UI library to the Servo browser engine.',
  availability: 'Open to new projects',
  email: 'scansioquielom@gmail.com',
  phone: '+2349157057814',
  phoneDisplay: '+234 915 705 7814',
};

/** Headline numbers. Sources: GitHub search API and the npm registry, Dec 2026. */
export const signals = [
  { value: '5+', label: 'years of professional experience' },
  { value: '43', label: 'pull requests merged into Servo' },
  { value: '120', label: 'ReblendJS releases on npm' },
  { value: '3', label: 'platforms shipped: web, mobile, desktop' },
];

export const nav = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#open-source', label: 'Open source' },
  { href: '#approach', label: 'Approach' },
  { href: '#contact', label: 'Contact' },
];

export const projects: Project[] = [
  {
    slug: 'nodpack',
    name: 'Nodpack',
    tagline: 'Mobile CRM for Twenty',
    summary:
      'An iOS and Android app for sales teams that run on Twenty CRM. Reps talk through a meeting and approve the changes it produces, calls and texts log themselves, and the app keeps working offline and syncs when signal returns.',
    role: 'Primary engineer. I wrote most of the codebase: the Flutter app, the Next.js relay and landing site, and the release pipeline to both stores.',
    period: 'Oct 2026 – present',
    context: 'Protomated',
    tech: ['Flutter', 'Dart', 'Next.js', 'TypeScript', 'Twenty CRM API', 'Offline sync', 'Docker', 'Dokploy'],
    outcomes: [
      'Live on the App Store and Google Play.',
      'Frequent public releases; version 3.6.4 shipped in December 2026.',
      'Open-source companion app that adds the Calls and Message templates objects to a Twenty workspace.',
    ],
    actions: [
      { label: 'Visit nodpack.com', href: 'https://nodpack.com', kind: 'live' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/nodpack-sales-calls-crm/id6842935462', kind: 'store' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.protomated.nodpack', kind: 'store' },
      { label: 'Companion app source', href: 'https://github.com/protomated/nodpack-for-twenty', kind: 'source' },
    ],
    image: nodpackShot,
    imageAlt: 'The Nodpack landing page, headed “mobile CRM for Twenty”.',
    host: 'nodpack.com',
    // nodpack.com sends `frame-ancestors 'none'`, so it gets a card, not an iframe.
    sourceNote: 'App source is private; the companion Twenty app is open source.',
  },
  {
    slug: 'fasthotspot',
    name: 'Fasthotspot',
    tagline: 'Hotspot billing for MikroTik routers',
    summary:
      'A multi-tenant SaaS for running a paid Wi-Fi business. An organisation connects its own MikroTik router, gets a branded captive portal on a subdomain or custom domain, and sells access. Customers pay and their device is logged in automatically.',
    role: 'Creator and sole engineer: product, web platform, desktop and mobile clients, WireGuard hub and deployment.',
    period: 'Sep 2026 – present',
    context: 'Own product',
    tech: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Clerk', 'Electron', 'Expo', 'WireGuard', 'Dokploy'],
    outcomes: [
      'Live at fasthotspot.net, with desktop apps for Windows, macOS and Linux published on GitHub Releases.',
      'Routers behind CGNAT connect through a self-hosted WireGuard hub, with no port forwarding.',
      'Five payment rails: Stripe, Paystack, Flutterwave, M-Pesa and crypto, with automated nightly payouts to each organisation.',
      'Custom domains and TLS certificates are provisioned automatically through the Dokploy API.',
    ],
    actions: [
      { label: 'Visit fasthotspot.net', href: 'https://fasthotspot.net', kind: 'live' },
      { label: 'Companion site', href: 'https://fasthotspot.com.ng', kind: 'live' },
      { label: 'Downloads', href: 'https://github.com/scansio/fasthotspot-release/releases', kind: 'download' },
      { label: 'Companion site source', href: 'https://github.com/scansio/fasthotspot.com.ng', kind: 'source' },
    ],
    image: fasthotspotShot,
    imageAlt: 'The Fasthotspot home page: “Run a hotspot business on your own MikroTik routers”.',
    host: 'fasthotspot.net',
    preview: { url: 'https://fasthotspot.net', title: 'Fasthotspot' },
    sourceNote: 'Platform source is private. fasthotspot.com.ng is its companion site.',
  },
  {
    slug: 'fastro',
    name: 'Fastro',
    tagline: 'On-demand delivery across Nigeria',
    summary:
      'A delivery platform that connects customers with local vendors for food, groceries, pharmacy and more. One mobile app serves customers, vendors and riders, with the role switched in-app, and operators run the platform from a web admin console.',
    // Local git history: 745 of 758 commits, Apr 2026 – Dec 2026.
    role: 'Primary engineer. I wrote most of the monorepo: the Expo mobile app, the Next.js API and admin console, the background worker and the deployment scripts.',
    period: 'Apr 2026 – present',
    context: 'Fastro',
    tech: ['Expo', 'React Native', 'Next.js 16', 'tRPC', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'Redis', 'Paystack', 'Google Maps'],
    outcomes: [
      'Live on the App Store and Google Play, in public beta.',
      'Paystack payments split three ways between vendor, rider and platform, with weekly batched payouts.',
      'Dispatch offers each order to nearby riders in turn and escalates to an admin if nobody accepts.',
      'Live rider tracking with ETAs, and identity verification for riders and vendors.',
    ],
    actions: [
      { label: 'Visit fastroapp.com', href: 'https://fastroapp.com', kind: 'live' },
      { label: 'App Store', href: 'https://apps.apple.com/us/app/fastro-delivery/id6809233846', kind: 'store' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.fastro.ng', kind: 'store' },
    ],
    image: fastroShot,
    imageAlt: 'The Fastro landing page: “Everything you need, delivered fast.”',
    host: 'fastroapp.com',
    // fastroapp.com sends `frame-ancestors 'none'`, so it gets a card, not an iframe.
    sourceNote: 'Source is private.',
  },
  {
    slug: 'dfreddies',
    name: 'Dfreddies',
    tagline: 'P2P gift card and crypto marketplace',
    summary:
      'A marketplace for the Nigerian market where users buy and sell gift cards and crypto against merchants, settled in Naira. It has three surfaces: a buyer and seller mobile app, a merchant dashboard and an admin dashboard.',
    // Local git history, all branches: 224 of 257 commits, Apr – Jun 2026.
    role: 'Engineer in a team of two. I wrote most of the commits, across the Expo mobile app, the shared tRPC API and database layer, the admin and merchant dashboards, and the Android release scripts.',
    period: 'Apr 2026 – Jun 2026',
    context: 'Dfreddies',
    tech: ['Expo', 'React Native', 'Next.js 15', 'tRPC', 'TypeScript', 'PostgreSQL', 'Drizzle ORM', 'better-auth', 'Cloudflare R2', 'Dokploy'],
    outcomes: [
      'Landing site and merchant dashboard are live.',
      'Balances are whole-number points in a double-entry ledger; Naira appears only at top-up and withdrawal, each with a saved rate.',
      'Wallet changes run under serializable isolation with idempotency keys, tested by firing 50 concurrent debits at one account.',
    ],
    actions: [{ label: 'Visit dfreddiestechnology.com', href: 'https://dfreddiestechnology.com', kind: 'live' }],
    image: dfreddiesShot,
    imageAlt: 'The Dfreddies landing page: “Buy & sell gift cards and crypto with ease”.',
    host: 'dfreddiestechnology.com',
    preview: { url: 'https://dfreddiestechnology.com', title: 'Dfreddies' },
    sourceNote: 'Source is private.',
  },
  {
    slug: 'legalcontext',
    name: 'LegalContext',
    tagline: 'AI intake and client operations for small law firms',
    summary:
      'An operations assistant for solo and small-firm attorneys. It answers new inquiries, drafts client updates, flags clients who have gone too long without contact, and screens intake with practice-area questions.',
    role: 'Software engineer on the product team. My work centred on intake: SMS and phone provisioning, conflict checks with an audit log, the services catalogue and the daily digest.',
    period: 'Apr 2026 – Oct 2026',
    context: 'Protomated',
    tech: ['Next.js 16', 'Turborepo', 'TypeScript', 'PostgreSQL', 'Prisma', 'Clerk', 'Claude API', 'trigger.dev', 'Tailwind CSS 4'],
    outcomes: [
      'Live at legalctx.com with a free plan and paid tiers.',
      'Mailbox reconnects retire superseded accounts cleanly, and webhooks from unknown accounts are ignored.',
    ],
    actions: [{ label: 'Visit legalctx.com', href: 'https://legalctx.com', kind: 'live' }],
    image: legalcontextShot,
    imageAlt: 'The LegalContext marketing site for AI legal intake software.',
    host: 'legalctx.com',
    preview: { url: 'https://legalctx.com', title: 'LegalContext' },
    sourceNote: 'Source is private.',
  },
  {
    slug: 'enrichmatic',
    name: 'Enrichmatic',
    tagline: 'Bulk email verification, pay as you go',
    summary:
      'A SaaS for cleaning email lists before a campaign. Upload a list, verify it against several providers, download the result. Credits never expire and can be bought with a card or crypto.',
    role: 'Software engineer. I worked on the verification package, the hold-and-settle credit model, and per-pull-request preview deployments on Dokploy.',
    period: 'Aug 2026 – Oct 2026',
    context: 'Protomated',
    tech: ['Next.js', 'Turborepo', 'TypeScript', 'PostgreSQL', 'Stripe', 'Crypto payments', 'Docker', 'Dokploy'],
    outcomes: [
      'Live at enrichmatic.com with a free starting allowance.',
      'Rejections from an upstream verifier are logged with their reason, so failed checks can be traced.',
    ],
    actions: [{ label: 'Visit enrichmatic.com', href: 'https://enrichmatic.com', kind: 'live' }],
    image: enrichmaticShot,
    imageAlt: 'The Enrichmatic home page: “Clean your email list in minutes”.',
    host: 'enrichmatic.com',
    preview: { url: 'https://enrichmatic.com', title: 'Enrichmatic' },
    sourceNote: 'Source is private.',
  },
  {
    slug: 'salzy-meetings',
    name: 'Salzy Meetings',
    tagline: 'Meeting follow-up that writes itself into the CRM',
    summary:
      'Follow-up automation for solo B2B sellers. A notetaker joins Zoom, Google Meet or Teams calls, an AI pass produces the summary and action items, and the result syncs to the seller’s CRM over the Model Context Protocol.',
    role: 'Primary engineer. I wrote most of the application, from auth and billing to the recording and summary pipeline.',
    period: 'Nov 2025 – Mar 2026',
    context: 'Protomated',
    tech: ['Next.js 16', 'TypeScript', 'Better Auth', 'Stripe', 'Prisma 7', 'Neon PostgreSQL', 'Vercel AI SDK', 'MCP', 'Nylas'],
    outcomes: [
      'One pipeline from recorded call to CRM record, across three meeting platforms.',
      'CRM sync built on MCP, so a new CRM is a connector and not a rewrite.',
    ],
    actions: [],
    flow: {
      label: 'Pipeline',
      steps: ['Zoom · Meet · Teams', 'Notetaker recording', 'AI summary + action items', 'CRM sync over MCP'],
    },
    sourceNote: 'No public site or source to link.',
  },
];

export const experience: Role[] = [
  {
    org: 'Protomated',
    orgUrl: 'https://protomated.com',
    title: 'Software Engineer',
    period: 'Nov 2025 – present',
    place: 'Remote',
    summary: 'Product engineering across a studio’s portfolio of SaaS products, most of them for sales teams and small law firms.',
    points: [
      'Primary engineer on Nodpack, the mobile CRM for Twenty: Flutter app, relay backend, and App Store and Google Play releases.',
      'Built most of Salzy Meetings, then worked on intake for LegalContext and on credits and preview deployments for Enrichmatic.',
      'Co-authored Protomated’s open-source Claude plugins for solo attorneys.',
      'Own release engineering for the products I work on, including store submissions and desktop installers.',
    ],
    stack: ['Flutter', 'Next.js', 'TypeScript', 'PostgreSQL', 'Claude API', 'MCP', 'Docker'],
  },
  {
    org: 'Fasthotspot',
    orgUrl: 'https://fasthotspot.net',
    title: 'Creator & Engineer',
    period: 'Sep 2026 – present',
    place: 'Nigeria',
    summary: 'My own product: a hotspot billing platform for MikroTik routers, with a companion site at fasthotspot.com.ng.',
    points: [
      'Designed and built the whole platform alone: multi-tenant web app, admin desktop app, customer desktop and mobile apps.',
      'Integrated five payment providers and automated settlement payouts to each organisation.',
      'Run it in production on Dokploy, with domains and certificates provisioned by the app itself.',
    ],
    stack: ['Next.js', 'Drizzle', 'Electron', 'Expo', 'WireGuard', 'RouterOS', 'Dokploy'],
  },
  {
    org: 'scyberLink',
    orgUrl: 'https://github.com/scyberLink',
    title: 'Creator & Maintainer',
    period: '2024 – present',
    place: 'Open source',
    summary: 'The home of ReblendJS and its tooling.',
    points: [
      'Created ReblendJS, a UI library with React’s authoring model and state held by each element.',
      'Maintain the surrounding packages: project scaffolding, router, Babel plugins, hooks and a testing library.',
    ],
    stack: ['TypeScript', 'Web Components', 'Babel', 'npm'],
  },
  {
    org: 'Winz Tech Hub',
    orgUrl: 'https://github.com/Winz-Tech-Hub',
    title: 'Full-Stack Developer',
    period: '2024',
    place: 'Nigeria',
    summary: 'Client platforms built as separate customer apps, admin dashboards and Node.js backends.',
    points: [
      'Built a hotel management system: guest-facing frontend, admin dashboard and API.',
      'Built a betting platform with the same three-part structure.',
    ],
    stack: ['React', 'Node.js', 'TypeScript', 'Express'],
  },
  {
    org: 'Independent',
    orgUrl: 'https://www.upwork.com/freelancers/~0116b593becf982302',
    title: 'Freelance Full-Stack & Mobile Developer',
    period: '2021 – present',
    place: 'Remote',
    summary: 'Web and mobile products in fintech, education and delivery.',
    points: [
      'Built and released Android apps including RestartU (scholarships and courses) and GoGrab.',
      'Contributed to the AfricSpend fintech backend and its Android releases.',
    ],
    stack: ['React Native', 'React', 'Node.js', 'PHP', 'PostgreSQL', 'MongoDB'],
  },
];

/** Other apps I have worked on that have public release repositories. */
export const shipped = [
  { name: 'RestartU', note: 'Scholarships, courses and certification, by The5School', href: 'https://github.com/scansio/RestartU-release' },
  { name: 'AfricSpend', note: 'Fintech: wallets, withdrawals and bill payments', href: 'https://github.com/scansio/AfricSpend-release' },
  { name: 'GoGrab', note: 'Android app, staging releases', href: 'https://github.com/scansio/gograb-release' },
];

export const openSource: OpenSourceItem[] = [
  {
    name: 'ReblendJS',
    kind: 'UI library · creator',
    summary:
      'A frontend library that keeps React’s way of writing components and moves state into the element itself. Function components compile to classes and run once, async components work without extra libraries, and existing React components and plain HTML elements render side by side.',
    role: 'Creator and maintainer.',
    // npm registry: 120 published versions; 4,325 downloads in the 12 months to Dec 2026.
    stats: [
      { value: '120', label: 'npm releases' },
      { value: '4.3k', label: 'downloads, last 12 months' },
      { value: 'MIT', label: 'licence' },
    ],
    tech: ['TypeScript', 'Web Components', 'JSX', 'Babel'],
    actions: [
      { label: 'Source', href: 'https://github.com/scyberLink/reblendjs', kind: 'source' },
      { label: 'npm', href: 'https://www.npmjs.com/package/reblendjs', kind: 'package' },
      { label: 'create-reblend-app', href: 'https://github.com/scyberLink/create-reblend-app', kind: 'source' },
    ],
  },
  {
    name: 'Servo',
    kind: 'Browser engine · contributor',
    summary:
      'Contributions to the Rust browser engine, mostly in the script crate: threading a mutable JavaScript context through DOM code paths so the borrow checker can enforce what used to be convention. Also devtools actor clean-ups and build tooling.',
    role: 'Contributor, as @elomscansio.',
    // GitHub search: author:elomscansio repo:servo/servo is:pr is:merged = 43 (Mar 2025 – May 2026).
    stats: [
      { value: '43', label: 'pull requests merged' },
      { value: 'Rust', label: 'language' },
    ],
    tech: ['Rust', 'SpiderMonkey', 'DOM', 'DevTools'],
    actions: [
      {
        label: 'Merged pull requests',
        href: 'https://github.com/servo/servo/pulls?q=is%3Apr+author%3Aelomscansio+is%3Amerged',
        kind: 'source',
      },
    ],
  },
  {
    name: 'TLP26',
    kind: 'AI trading hub · creator',
    summary:
      'A trade-decision workflow for retail crypto traders. Eight deterministic steps gather and compute the evidence; one constrained agent step synthesises it under hard risk rules. Execution is paper trading by default.',
    role: 'Creator. Includes the evaluation harness that produced the numbers below.',
    // HACKATHON.md: safe-decision rate, baseline 20.5% → workflow 94.9% over 39 runs per system.
    stats: [
      { value: '94.9%', label: 'safe-decision rate, up from 20.5%' },
      { value: '0 / 39', label: 'counter-trend entries' },
    ],
    tech: ['Next.js', 'Mastra', 'TypeScript', 'PostgreSQL', 'CCXT'],
    actions: [
      { label: 'Source', href: 'https://github.com/scansio/tlp26', kind: 'source' },
      { label: 'Evaluation write-up', href: 'https://github.com/scansio/tlp26/blob/main/HACKATHON.md', kind: 'docs' },
    ],
  },
  {
    name: 'Claude plugins for attorneys',
    kind: 'Plugin suite · co-author',
    summary:
      'Free Claude plugins for solo and small-firm attorneys: intake summaries, demand letters, court-deadline reasoning, estate-planning documents, billing and more. Each one drafts for the attorney and never files or sends on its own.',
    role: 'Co-author at Protomated.',
    stats: [{ value: 'Apache-2.0', label: 'licence' }],
    tech: ['Claude', 'Agent skills', 'MCP'],
    actions: [{ label: 'Source', href: 'https://github.com/protomated/protomated-plugins-official', kind: 'source' }],
  },
  {
    name: 'Nodpack for Twenty',
    kind: 'Twenty CRM app · author',
    summary:
      'The companion app that prepares a Twenty workspace for Nodpack: a Calls object, a Message templates object, call fields on People, plus views and sidebar entries.',
    role: 'Author.',
    stats: [{ value: 'Apache-2.0', label: 'licence' }],
    tech: ['TypeScript', 'Twenty app SDK', 'Vitest'],
    actions: [{ label: 'Source', href: 'https://github.com/protomated/nodpack-for-twenty', kind: 'source' }],
  },
  {
    name: 'RUIG',
    kind: 'UI builder · creator',
    summary:
      'A drag-and-drop interface builder that runs entirely in the browser as a PWA, installs npm packages client-side, and exports code through a plugin system for different frameworks.',
    role: 'Creator.',
    stats: [],
    tech: ['TypeScript', 'PWA', 'Plugins'],
    actions: [{ label: 'Source', href: 'https://github.com/scyberLink/ruig', kind: 'source' }],
  },
];

/** Smaller upstream contributions. GitHub search, merged PRs by @elomscansio. */
export const alsoMerged = [
  { name: 'nmstate/nmstate', href: 'https://github.com/nmstate/nmstate/pulls?q=is%3Apr+author%3Aelomscansio+is%3Amerged', note: '4 merged' },
  { name: 'packit/packit', href: 'https://github.com/packit/packit/pulls?q=is%3Apr+author%3Aelomscansio+is%3Amerged', note: '1 merged' },
];

/** Working principles, each tied to a project where it was learned. */
export const principles = [
  {
    title: 'Put the rules in code',
    body: 'On TLP26, asking the model to respect the trend failed 27 times out of 39. Computing the trend and forbidding violations failed zero times. Anything that can be enforced should be enforced outside the prompt.',
    from: 'TLP26',
  },
  {
    title: 'Ship the whole product',
    body: 'A feature is not finished at the pull request. Fasthotspot and Nodpack both meant owning the store listing, the installer, the certificate and the deploy as well as the code.',
    from: 'Fasthotspot · Nodpack',
  },
  {
    title: 'Work a layer down',
    body: 'Forty-three merged pull requests in Servo, most of them threading a JavaScript context through DOM code in Rust. It is the layer underneath everything else on this page.',
    from: 'Servo',
  },
  {
    title: 'Build the tool, then maintain it',
    body: 'ReblendJS keeps React’s authoring model and moves state into each element. One hundred and twenty releases in, it has a router, a scaffolder and a testing library.',
    from: 'ReblendJS',
  },
];

export const toolkit = [
  { group: 'Web', items: ['TypeScript', 'React', 'Next.js', 'Node.js', 'Astro', 'Tailwind CSS'] },
  { group: 'Mobile & desktop', items: ['Flutter', 'React Native', 'Expo', 'Electron'] },
  { group: 'Data', items: ['PostgreSQL', 'Drizzle', 'Prisma', 'MongoDB'] },
  { group: 'AI', items: ['Claude API', 'MCP', 'Mastra', 'Agent workflows'] },
  { group: 'Infra', items: ['Docker', 'Dokploy', 'GitHub Actions', 'WireGuard'] },
  { group: 'Also', items: ['Rust', 'PHP', 'Python'] },
];

export const socials = [
  { label: 'GitHub', handle: '@scansio', href: 'https://github.com/scansio' },
  { label: 'GitHub (upstream work)', handle: '@elomscansio', href: 'https://github.com/elomscansio' },
  { label: 'scyberLink', handle: 'Open-source org', href: 'https://github.com/scyberLink' },
  { label: 'LinkedIn', handle: 'emmanuel-paul-elom', href: 'https://www.linkedin.com/in/emmanuel-paul-elom/' },
  { label: 'Upwork', handle: 'Hire me', href: 'https://www.upwork.com/freelancers/~0116b593becf982302' },
  { label: 'Blog', handle: 'Scanblog', href: 'https://scansio.hashnode.dev' },
];
