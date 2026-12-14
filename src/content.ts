export const site = {
  name: "Pleazify",
  url: "https://pleazify.com",
  email: "hello@pleazify.com",
  tagline: "Your business's AI assistant. Set up for you. Available everywhere.",
  description:
    "Pleazify is a done-for-you AI assistant for small businesses. We set it up, train it on your business, and you message it on WhatsApp, text, Slack, or email.",
  locale: "en_CA",
  year: 2026,
  location: "Made in the GTA, Ontario, Canada",
  foundedNote: "Founder-led and based in the Greater Toronto Area (Georgetown, Ontario).",
};

export const nav = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "What it does", href: "#what-it-does" },
    { label: "Security", href: "#security" },
    { label: "FAQ", href: "#faq" },
  ],
  cta: { label: "Get early access", href: "#signup" },
};

export const hero = {
  headline: "Your business's AI assistant. Set up for you. Available everywhere.",
  subhead:
    "Pleazify is a done-for-you AI assistant for small businesses. We set it up, train it on your business so it's ready on day one, and you just message it on WhatsApp, text, Slack or email — like you would a great assistant.",
  cta: "Get notified at Beta launch",
  note: "Joining the Alpha by invitation now.",
};

export const problem = {
  id: "problem",
  eyebrow: "The problem",
  headline: "Before you hire, meet the assistant that's always on.",
  body: "Owners are buried in calls, inbox, bookkeeping, scheduling, and marketing. Hiring is expensive, and AI tools are confusing to set up. Pleazify gives you a capable assistant without the hiring headache or the DIY AI maze.",
};

export const howItWorks = {
  id: "how-it-works",
  eyebrow: "How it works",
  headline: "From onboarding call to work getting done.",
  steps: [
    {
      title: "We learn your business",
      body: "A short onboarding call. We learn how you work, what tools you use, and where help matters most.",
    },
    {
      title: "We set up your assistants",
      body: "We recommend and configure the assistants you need, connected to your tools — ready on day one.",
    },
    {
      title: "You message it like a person",
      body: "It gets work done and checks with you on what matters. You stay in control without living in another dashboard.",
    },
  ],
};

export const features = {
  id: "what-it-does",
  eyebrow: "What it does",
  headline: "Specialized assistants for the work that piles up.",
  note: "Coming at launch",
  items: [
    {
      title: "Receptionist / Phone",
      body: "Answers calls, takes messages, and books appointments so you don't miss the next customer.",
      icon: "phone" as const,
    },
    {
      title: "Inbox",
      body: "Sorts, summarizes, and drafts replies to email so your inbox stays manageable.",
      icon: "inbox" as const,
    },
    {
      title: "Books",
      body: "Tracks expenses, invoices, and receipts, and keeps bookkeeping tidy.",
      icon: "books" as const,
    },
    {
      title: "Marketing",
      body: "Social posts, promotions, and review replies in your voice.",
      icon: "marketing" as const,
    },
    {
      title: "Paperwork",
      body: "Forms, documents, contracts, and admin without the paperwork pile.",
      icon: "paperwork" as const,
    },
    {
      title: "Personal Assistant",
      body: "Books events and restaurants, and coordinates meetings on your behalf.",
      icon: "calendar" as const,
    },
    {
      title: "Research Assistant",
      body: "Deep dives on competitors, suppliers, grants, and the questions that take hours.",
      icon: "research" as const,
    },
  ],
};

export const channels = {
  id: "everywhere",
  eyebrow: "Available everywhere",
  headline: "Wherever you are, it's there.",
  body: "One assistant on WhatsApp, SMS, Slack, and email — so you can message it the way you already work.",
  items: [
    { name: "WhatsApp", icon: "whatsapp" as const },
    { name: "SMS", icon: "sms" as const },
    { name: "Slack", icon: "slack" as const },
    { name: "Email", icon: "email" as const },
  ],
};

export const commandCenter = {
  id: "command-center",
  eyebrow: "Your command center",
  headline: "See what your assistant is doing — when you want to.",
  body: "A simple owner dashboard for tasks and status, what the assistant is monitoring, your to-dos and approvals, and recent activity.",
  badge: "Coming at launch",
  mock: {
    title: "Owner dashboard",
    tasks: [
      { label: "Reply to supplier quote", status: "Needs approval" },
      { label: "Post weekend promo", status: "In progress" },
      { label: "Book Thursday delivery slot", status: "Done" },
    ],
    monitoring: ["Missed calls", "Inbox triage", "Expense receipts"],
    todos: ["Approve draft email to Jordan", "Confirm Saturday hours post"],
    activity: [
      "Summarized 14 new emails",
      "Logged 3 receipts from today",
      "Booked appointment for 3:30 PM",
    ],
  },
};

export const security = {
  id: "security",
  eyebrow: "Security & trust",
  headline: "Nobody at Pleazify can see your passwords or card.",
  points: [
    {
      title: "Your vault, your control",
      body: "Logins live in a vault you own. You can revoke access anytime.",
    },
    {
      title: "Spend limits you set",
      body: "Payments use virtual cards with spend limits you control.",
    },
    {
      title: "Approval for big actions",
      body: "Big actions need your approval, and every action is logged.",
    },
  ],
};

export const whyUs = {
  id: "why-pleazify",
  eyebrow: "Why Pleazify",
  headline: "You shouldn't have to figure out AI yourself.",
  body: "We set it up, train it, connect your tools, and a real person can step in to help when you need it — so you get results without becoming an AI engineer.",
};

export const local = {
  id: "built-locally",
  eyebrow: "Built locally",
  headline: "Founder-led in the Greater Toronto Area.",
  body: "Based in Georgetown, Ontario, and working directly with early businesses to shape the product. Local enough to know your world. Focused enough to build for it.",
};

export const signup = {
  id: "signup",
  eyebrow: "Early access",
  headline: "Be first in line for the Beta",
  body: "Leave your details and we'll notify you when Beta opens. Alpha is invitation-only right now.",
  consent:
    "Yes, Pleazify can email me about the Beta launch and product updates. I can unsubscribe anytime.",
  submit: "Notify me at launch",
  success: "You're on the list. We'll email you when Beta opens.",
  error: "Something went wrong. Please try again in a moment.",
  missingEndpoint:
    "Sign-ups aren't configured yet. Set NEXT_PUBLIC_FORM_ENDPOINT and try again.",
  fields: {
    firstName: { label: "First name", placeholder: "Alex", required: true },
    email: { label: "Email", placeholder: "you@business.com", required: true },
    businessName: {
      label: "Business name",
      placeholder: "Optional",
      required: false,
    },
    businessType: {
      label: "Business type",
      placeholder: "Select one (optional)",
      required: false,
      options: [
        { value: "retail", label: "Retail" },
        { value: "restaurant-food", label: "Restaurant / food" },
        { value: "trades-home", label: "Trades / home services" },
        { value: "professional", label: "Professional services" },
        { value: "health-wellness", label: "Health / wellness" },
        { value: "church-nonprofit", label: "Church / non-profit" },
        { value: "other", label: "Other" },
      ],
    },
  },
};

export const faq = {
  id: "faq",
  eyebrow: "FAQ",
  headline: "Questions, answered plainly.",
  items: [
    {
      question: "What is Pleazify?",
      answer:
        "Pleazify is a done-for-you AI assistant for small businesses. We set it up and train it on your business so you can message it on WhatsApp, text, Slack, or email like a great assistant.",
    },
    {
      question: "Who is it for?",
      answer:
        "Owners and operators of small businesses who are buried in day-to-day work and want capable help without hiring another full-time person or wrestling with DIY AI tools.",
    },
    {
      question: "Do I need to be technical?",
      answer:
        "No. We handle setup, training, and connecting your tools. You just message the assistant the way you already communicate.",
    },
    {
      question: "What channels does it work on?",
      answer:
        "WhatsApp, SMS, Slack, and email — so it's available wherever you already work.",
    },
    {
      question: "Is my data safe?",
      answer:
        "Logins live in a vault you own, payments use virtual cards with limits you set, big actions need your approval, and every action is logged. Nobody at Pleazify can see your passwords or card.",
    },
    {
      question: "When does the Beta launch?",
      answer:
        "Early access invites roll out first. Sign up and we'll notify you when Beta opens.",
    },
    {
      question: "How much will it cost?",
      answer: "Pricing is announced at launch.",
    },
  ],
};

export const footer = {
  privacyLabel: "Privacy",
  privacyHref: "/privacy",
  contactLabel: "Contact",
};

export const privacy = {
  title: "Privacy",
  updated: "December 2026",
  intro:
    "This is a plain-language placeholder for our privacy policy while Pleazify is in early access.",
  sections: [
    {
      heading: "What we collect",
      body: "If you join the waitlist, we collect your first name, email address, and optionally your business name and business type. We use this only to notify you about the Beta launch and product updates you consented to.",
    },
    {
      heading: "How we use it",
      body: "We do not sell your information. We will email you about launch updates and product news. You can unsubscribe anytime using the link in our emails or by contacting us.",
    },
    {
      heading: "Where it's stored",
      body: "Waitlist submissions are processed by our form provider (Formspree) and stored so we can contact you about launch. We keep this information only as long as needed for that purpose.",
    },
    {
      heading: "Contact",
      body: `Questions about privacy? Email us at ${site.email}.`,
    },
  ],
};
