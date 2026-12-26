import type { Copy } from "./copy";

/**
 * English copy of the landing page, an adaptation of `ru` with the same facts
 * and prices. Non-breaking spaces are written as \u00A0.
 */
export const en: Copy = {
  nameDisplay: { text: "SIMAKOV", ratio: 4.41 },
  meta: {
    locale: "en_GB",
    title: "Business process automation in Budapest and the EU | Simakov",
    description:
      "I build automations: checking supplier prices, collecting invoices for your accountant, connecting your CRM and spreadsheets. Based in Budapest, working across the EU. The first call is free.",
  },
  person: {
    name: "Aleksandr Simakov",
    alternateName: "Александр Симаков",
    jobTitle: "Automation developer",
  },
  header: {
    logo: "simakov.dev",
    navLabel: "Sections",
    nav: {
      how: "How I work",
      prices: "Prices",
      product: "For founders",
      about: "About me",
      contacts: "Contact",
    },
    languageLabel: "Language",
    menuLabel: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  firstScreen: {
    kicker:
      "Business process automation for entrepreneurs in\u00A0Budapest and the\u00A0EU",
    title: "I automate the work that should run itself",
    lead: "I build automations that check your supplier’s prices, collect invoices from your inbox for your accountant and keep the data in your tools up to date. If ChatGPT is enough for your task, I’ll tell you so on the first call.",
    portraitAlt: "Aleksandr Simakov",
  },
  contactPair: {
    buttons: [
      { to: "booking", label: "Book a call" },
      { to: "email", label: "Send an email" },
    ],
    caption: "Free 30-minute call, booked through Google Calendar.",
  },
  price: {
    note: "excl.\u00A0VAT",
  },
  story: {
    manual: {
      eyebrow: "By hand",
      title: "You copy the same data between email, spreadsheets and your CRM",
      text: "An invoice arrives by email, and you have to enter it in a spreadsheet for the accountant. A supplier changes prices, and you have to find them on their website and correct your own. I started there too: at my own company, emails with invoices used to be sorted by hand.",
      chainLabel: "Where data is copied by hand today",
      chain: ["Email", "Spreadsheet", "CRM", "Accounting"],
    },
    assistant: {
      eyebrow: "With an assistant",
      title: "ChatGPT can handle one-off tasks",
      text: [
        "Replying to a client, going through a bank statement, translating a contract: ChatGPT and other AI assistants can do all of this. If that is enough for you, I’ll show you how to use them on your own examples in 2\u00A0hours.",
        "When a task comes back every day and money depends on it, it is better to connect your services or build an automation.",
      ],
      price: {
        label: "AI training for business owners, 2\u00A0hours",
        amount: "€200",
      },
    },
    services: {
      eyebrow: "Connected services",
      title: "Data moves between your services on its own",
      text: [
        "For example, a request from your website goes into the CRM, the payment is marked in a spreadsheet and the invoice is sent to your accountant. I connect forms, CRMs, spreadsheets, email, payments and accounting.",
        "I also work with Hungarian invoicing: the Billingo and Számlázz.hu services and the tax authority’s system, NAV. Not every tool has a ready-made integration with them. I issue my own invoices through Számlázz.hu.",
      ],
      example: {
        eyebrow: "Example\u00A0· Xsolla",
        text: "When I worked at Xsolla, I connected the sales team’s CRM with their Google services. Between a new lead and an onboarded client, managers were left with 2\u00A0manual steps instead of\u00A07.",
      },
      price: {
        label: "Connected services, one-off setup",
        amount: "from\u00A0€450",
      },
    },
    automation: {
      eyebrow: "Runs itself",
      title: "Only the unclear cases are left to you",
      text: "The automation runs on a schedule and follows your business rules. It can take data even from websites that offer no export, and it writes the result to your systems. For example: checking prices and stock with a supplier, collecting documents, regular reports.",
      examples: [
        {
          eyebrow: "Example\u00A0· flower shop",
          title: "My wife’s shop in Budapest, preparing to launch",
          text: [
            "The wholesaler has no data export for shops, only a website. Every hour from 6:00 to 20:00, the automation checks 71\u00A0core products against it and updates the price (cost ×\u00A0markup) and stock in Shopify. That is about 1,000\u00A0checks a day, far more often than anyone could check by hand.",
            "Once a day it goes through the wholesaler’s whole catalogue, about 780\u00A0items, and sends a summary of fresh deliveries to Telegram.",
            "If the cost rises above the retail price or a product disappears, a warning arrives with a suggested replacement. Products that are out of stock are hidden from the shop automatically. While the wholesaler is reloading its catalogue, the run is skipped, so there are no false alarms.",
            "It runs on cloud services for a few dollars a month.",
          ],
        },
        {
          eyebrow: "Example\u00A0· my own company",
          text: [
            "Invoices are found in the inbox and collected in a register for the accountant automatically, and doubtful fields are sent to me to check.",
            "Only 8% of emails reach the AI; ordinary code handles the rest. This is cheaper and gives the AI fewer chances to make a mistake.",
            "The service has passed the Google security assessment (CASA Tier\u00A03) required for access to Gmail. Two small companies use it, including mine. I can set it up for your inbox and accounting.",
          ],
        },
      ],
      compare: {
        title: "Assistant or automation?",
        text: "An assistant can make a mistake and say nothing. An automation sends you a warning when a case is unclear.",
        rules: [
          {
            title: "Your business rules",
            text: "The markup formula, the warning about a falling margin, the replacement for a missing product: these come from a person who has understood the process. I write these rules into the automation, and it follows them every time.",
          },
          {
            title: "The same result",
            text: "Given the same data, the automation produces the same result every time. An assistant can answer the same question differently.",
          },
          {
            title: "You keep the access and the code",
            text: "The automation can access only what the task needs, and it runs in your accounts. The code stays with you, and you can hand it over to another developer.",
          },
        ],
      },
      price: {
        label: "A process that runs itself",
        amount: "from\u00A0€1,200",
      },
      support: {
        label: "Support",
        description: "We agree on what it includes to suit your process",
        amount: "from\u00A0€150/month",
      },
    },
  },
  how: {
    title: "How I work",
    lead: "I work for a fixed price. Before the work starts, you know what you will get and how much it costs.",
    steps: [
      {
        title: "A 30-minute call",
        text: "Free. We go through what you do by hand and decide what is enough: an assistant, connected services or an automation.",
      },
      {
        title: "A written proposal",
        text: "Within 2\u00A0days. It says what will run by itself, what stays with you, the price and the timeline.",
      },
      {
        title: "Setup in your accounts",
        text: "You give access only to the services I need, and nothing has to be moved after handover.",
      },
      {
        title: "Testing on your data",
        text: "If something does not work as the proposal says, I fix it for free. The code and the access stay with you.",
      },
    ],
    payment:
      "Payment in two parts: half before the work starts, half after testing on your data.",
  },
  prices: {
    title: "Prices",
    packages: [
      {
        stage: 2,
        stageName: "With an assistant",
        name: "AI training for business owners, 2\u00A0hours",
        price: "€200",
      },
      {
        stage: 3,
        stageName: "Connected services",
        name: "One-off setup",
        price: "from\u00A0€450",
      },
      {
        stage: 4,
        stageName: "Runs itself",
        name: "A process that runs itself",
        price: "from\u00A0€1,200",
      },
    ],
    call: { label: "A 30-minute call", price: "free" },
    support: { label: "Support", price: "from\u00A0€150/month" },
    notes: [
      "You get the exact price in a written proposal after the call.",
      "Prices exclude VAT. Hungarian companies pay +27% VAT; companies from other EU countries with a VAT number are invoiced without VAT.",
      "You pay for third-party services yourself, directly.",
    ],
    offer:
      "The first three clients get 30% off in exchange for a review and permission to publish the case.",
  },
  banner: {
    title: "Tell me what you still do by hand",
  },
  founders: {
    eyebrow: "For founders",
    title:
      "Built with AI or a freelancer, and now it keeps breaking? I’ll get it ready for production",
    lead: "Your product was put together quickly in Lovable, Cursor or by a contractor. Before you let users in and take payments, it is worth checking security, login and billing.",
    cases: {
      title: "What I fix and where I have done it",
      symptom: "Symptom",
      fix: "What I do",
      proof: "Where I have done it",
      rows: [
        {
          symptom: "Users can see other people’s data or the admin panel",
          fix: "I review access rights and close unprotected API endpoints",
          fact: "~10\u00A0scenarios",
          proof:
            "On a fintech platform I worked out who can see which data, closed unprotected API endpoints and wrote automated role tests for three apps: B2B, B2C and admin.",
        },
        {
          symptom: "Keys are in the code, the database is open to the world",
          fix: "I remove secrets from the code and set up RLS and minimal permissions",
          fact: "Google assessment passed",
          proof:
            "My invoice processing service passed the Google CASA Tier\u00A03 security assessment: access tokens are encrypted, each user sees only their own data in the database, and the service asks for minimal permissions.",
        },
        {
          symptom: "Login or payments fail",
          fix: "I repair authentication and the payment integration",
          fact: "−64% code",
          proof:
            "I rewrote an Okta login after it had started breaking with every change. In my own service I set up payments through Creem.",
        },
        {
          symptom: "Pages load slowly",
          fix: "I find what slows them down and speed up loading",
          fact: "49\u00A0→\u00A098",
          proof:
            "Google Lighthouse performance score of a B2B service’s home page, out of\u00A0100.",
        },
        {
          symptom: "Every change breaks something else",
          fix: "I write tests for the main scenarios and automated checks before release",
          fact: "3\u00A0levels of checks",
          proof:
            "Code is checked before a commit, before a push and on the server. The rules for AI agents stay in your repository.",
        },
        {
          symptom: "Releases are manual, and you are afraid to break something",
          fix: "I set up deployment with checks in CI",
          fact: "No downtime",
          proof:
            "I rolled out a new login gradually, behind a feature flag, without stopping the service.",
        },
      ],
    },
    audit: {
      label: "Product audit",
      price: "€400",
      description:
        "A written report: what to fix before new users arrive, what can wait and how much the work will cost. Up to 5\u00A0working days. If we continue together, the €400 is deducted from the price of the production work.",
    },
    production: {
      label: "Getting it ready for production",
      price: "from\u00A0€1,500",
    },
    cta: { to: "booking", label: "Book a call about your product" },
  },
  notDoing: {
    title: "What I don’t do",
    items: [
      "Hardware and networks",
      "Design from scratch",
      "SEO and advertising",
      "24/7 support",
    ],
  },
  about: {
    title: "About me",
    text: "I’m Aleksandr Simakov, a developer with 7\u00A0years of experience: Xsolla, fintech and business services. I live in Budapest and run my own company. I issue invoices through Számlázz.hu, and emails with invoices are sorted by a service I built for myself. Your invoice will come from my Hungarian company (Kft.).",
    profiles: [
      "You can check my experience on\u00A0",
      { profile: "linkedin" },
      " and see my code on\u00A0",
      { profile: "github" },
      ".",
    ],
    portraitAlt: "Aleksandr Simakov",
  },
  footer: {
    contact: "Contact",
    telegram: "Telegram",
    details: "Company details",
    registryNumber: "Company registration number",
    taxNumber: "Tax number",
    data: "Data",
    dataText:
      "This site counts visits with Vercel Web Analytics, without cookies. Calls are booked through Google Calendar.",
  },
};

/** The 404 page is in English for every address (owner, 2026-12-25). */
export const notFound = {
  metaTitle: "Page not found | Simakov",
  title: "There is no such page",
  text: "The link may be out of date. My services and prices are on the home page.",
  home: "Go to the home page",
} as const;
