import type { Dictionary } from "../dictionary";

const en = {
  meta: {
    title: "Elmer Jacobo — Full-stack developer · Web, apps & software",
    description:
      "Freelance full-stack developer in Trujillo, Peru, working with clients in Latin America and remotely. I build landing pages, websites, mobile apps, and custom software.",
    ogAlt: "Elmer Jacobo, freelance full-stack developer: websites, mobile apps, and software",
  },

  nav: {
    services: "What I build",
    projects: "Projects",
    resources: "Resources",
    experience: "Experience",
    process: "How I work",
    about: "About",
    contact: "Contact",
    collaborate: "Collaborate",
    blog: "Blog",
    menu: "Menu",
    close: "Close",
    skipToContent: "Skip to content",
    switchTo: "View in Spanish",
    theme: "Change theme",
    activateLight: "Activate light mode",
    activateDark: "Activate dark mode",
    search: "Search site",
    backToTop: "Back to top",
  },

  hero: {
    lineOne: "Elmer",
    lineTwo: "Jacobo",
    role: "Full-stack developer",
    statement: "I build landing pages, websites, mobile apps, and custom software for businesses.",
    supporting:
      "I work with you from idea to launch: design, development, payments, and a foundation your team can maintain. Freelance, remote from Peru.",
    meta: ["Trujillo, PE", "Remote · UTC−5"],
    available: "Available for projects",
    whatsappCta: "Message me on WhatsApp",
    projectsCta: "View projects",
    trust: [
      { value: "{years}+", label: "years building" },
      { value: "380+", label: "active users" },
      { value: "3", label: "countries with an app" },
    ],
    scroll: "Explore",
    artifactLabel: "From problem to product",
    artifactKind: "Method",
    artifactStatus: "Each step leaves a visible decision",
    artifactSteps: ["Problem", "Decision", "Build", "Launch"],
    artifactDeliverables: [
      "Written scope and priorities before quoting.",
      "Architecture, fixed estimate, and delivery date.",
      "Weekly working demos on a live staging link.",
      "Documented code, production deploy, and repo in your account.",
    ],
  },

  ticker: {
    label: "Stack",
  },

  projects: {
    index: "04",
    title: "Projects",
    lead: "Personal and open-source projects. They show how I think and work when I build software.",
    openProject: "Open project",
    viewDetails: "View details",
    close: "Close",
    openLive: "View live",
    openRepo: "Source code",
    stackLabel: "Stack",
    activityLabel: "GitHub activity",
    activitySummary: "contributions in the last year",
    activityCta: "View GitHub profile",
  },

  experience: {
    index: "03",
    title: "Experience",
    lead: "Products from companies and clients I worked on. I explain what I did in each one.",
    contribution: "Professional contribution",
    role: "Role",
    openProject: "Open project",
    viewDetails: "View details",
    close: "Close",
    openLive: "Visit site",
    openRepo: "Source code",
    stackLabel: "Stack",
  },

  about: {
    index: "05",
    title: "About",
    bio: [
      "I work with businesses and founders who need a website, an app, or a system. I connect a business decision to a clear interface and a technical foundation the team can maintain.",
      "I have spent more than {years} years building web and mobile products that people use every day: dashboards, subscription platforms, payments, and internal tools. In my current work I led technical decisions for a platform with more than 200 active users, updated its technical base, and integrated Stripe payments.",
      "I can join to define a first version, improve something that already has users, or bring order to a system that keeps getting harder to change. You do not need everything figured out; just tell me what you want to achieve or what is slowing you down.",
    ],
    stats: [
      { value: "{years}+", label: "years building" },
      { value: "380+", label: "active users" },
      { value: "4+", label: "products in production" },
    ],
    portraitAlt: "Portrait of Elmer Jacobo Otiniano",
  },

  services: {
    index: "01",
    title: "Services",
    lead: "I choose the delivery based on what your business needs: from a landing page to a custom system. We can also start with a short session to define what will be done.",
    modeLabel: "Service",
    cta: "Inquire about this service",
    unsureTitle: "Not sure which one fits?",
    unsureBody:
      "We can talk for 30 minutes to define what to build first, what it costs, and where to start.",
    unsureCta: "Go to contact",
    fitTitle: "We will work well together if...",
    fit: [
      "You have a concrete idea or business problem and need to turn it into a real website, app, or system.",
      "You prefer seeing real progress every week instead of waiting months in the dark.",
      "You want clear scope, pricing, and timelines before any code gets written.",
    ],
  },

  process: {
    index: "02",
    title: "Process",
    lead: "I show you the work as it happens. We discuss changes before they become code, and every week you have something you can open.",
  },

  resources: {
    index: "06",
    title: "Resources",
    lead: "PDF guides and cheatsheets I use day to day. Open them here or download them for free.",
    previewLabel: "PDF preview",
    readGuideLabel: "Interactive guide",
    openLabel: "Open",
    downloadLabel: "Download",
    closeLabel: "Close",
    formatLabel: "PDF",
    pagesUnit: "pp.",
    viewAllLabel: "View all resources",
    backToResources: "Back to resources",
    filterLabel: "Filter this guide",
    filterPlaceholder: "Command, shortcut, or topic...",
    filterNoResults: "No commands match that filter.",
    copyHint: "Click any command to copy it",
    copiedLabel: "Copied",
    languageBadge: "In Spanish",
    languageNotice: "Guide prose is in Spanish; commands and code snippets are universal.",
    ogAlt: "PDF guides and cheatsheets by Elmer Jacobo: Claude Code, React, Next.js, Laravel, and more",
    searchLabel: "Search resources",
    searchPlaceholder: "Title, technology, or tag...",
    clearSearch: "Clear search",
    noResults: "No resources match that search.",
  },

  testimonials: {
    index: "07",
    title: "What they say",
    lead: "References from people I have worked with: what they saw in my work, how we collaborated, and what changed in the projects we built together.",
    source: "View original",
  },

  faq: {
    index: "07",
    title: "Questions",
    lead: "What people usually ask before we start: how I work, how long it takes, what I need from you, and how we agree on what gets delivered and when.",
  },

  contact: {
    index: "08",
    title: "Contact",
    lead: "Tell me what you want to build, improve, or fix. I reply within 24 hours.",
    channelsTitle: "Direct channels",
    whatsapp: "WhatsApp",
    booking: "Book 30 min",
    email: "contacto@elmerjacobo.dev",
    whatsappPrefill:
      "Hi Elmer, I saw your portfolio and I would like to talk about a project.",
    directLabel: "Direct with me",
    directNote:
      "You talk straight to me, with no middlemen or account managers. I will tell you clearly if I can help and the best next step.",
    form: {
      name: "Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "you@company.com",
      company: "Company",
      companyPlaceholder: "Optional · Company or project",
      scope: "What needs solving",
      scopeOptions: [
        "Landing page or website",
        "Mobile app",
        "Custom system",
        "Payments, integrations, and internal systems",
        "AI or automation",
        "Consulting session",
        "I am still defining it",
      ],
      message: "Tell me what you want to solve",
      messagePlaceholder:
        "What you are building, your main goal, and any target timeline…",
      submit: "Send message",
      privacyNote: "I use your details only to reply. Nothing is shared.",
      sending: "Sending message…",
      sendingHint: "Secure delivery is in progress",
      successTitle: "Message sent",
      successBody:
        "I will get back to you within 24 hours. Thanks for writing.",
      errorGeneric:
        "The message could not be sent. Reach me on WhatsApp or email.",
      errors: {
        nameMin: "Enter your name",
        emailInvalid: "Invalid email",
        messageMin: "Tell me a bit more (20 characters minimum)",
        tooFast: "Too fast. Please try again.",
        expired: "The form session expired. Please submit again.",
        rateLimit: "Too many submissions. Try again later.",
      },
    },
  },

  footer: {
    marquee: [
      "Contact",
      "Landing",
      "Web",
      "App",
      "System",
      "Consulting",
      "24h",
      "Trujillo",
    ],
    localTime: "Local time",
    social: "Social",
    rights: "All rights reserved",
    builtWith: "Next.js · Motion · Tailwind",
  },

  blog: {
    index: "09",
    title: "Blog",
    lead: "I write about how digital products get built and kept alive: decisions, costs, and process for small and mid-sized businesses.",
    searchLabel: "Search articles",
    searchPlaceholder: "Title, topic, or technology...",
    clearSearch: "Clear search",
    noResults: "No articles match that search.",
    allCategories: "All",
    empty: "No posts yet.",
    readPost: "Read article",
    backToBlog: "Back to blog",
    readingUnit: "min read",
    tocTitle: "On this page",
    copyCode: "Copy",
    copiedCode: "Copied",
    copyHeadingLink: "Link to this section",
    relatedTitle: "Keep reading",
    rssLabel: "RSS Feed",
    ctaTitle: "Let's talk about your project?",
    ctaBody:
      "If you need a website, an app, or a system, tell me about your case and I will reply within 24 hours.",
    cta: "Tell me about your case",
    ctaSubject: "I read your blog and want to talk about my project",
    ctaPrefill:
      "Hi Elmer,\n\nI found your blog and I'd like to talk about a project I want to build or improve.\n\n",
    ogAlt: "Elmer Jacobo's blog on websites, apps, and software for businesses",
  },

  notFound: {
    title: "Page not found",
    body: "The route you are looking for does not exist or was renamed.",
    cta: "Back home",
  },

  commandPalette: {
    label: "Command palette",
    placeholder: "Search articles, guides, projects, or actions...",
    empty: "No results match that search.",
    close: "Close",
    hintNavigate: "navigate",
    hintSelect: "open",
    hintClose: "close",
    groups: {
      actions: "Quick actions",
      navigation: "Navigation",
      resources: "Interactive guides",
      blog: "Articles",
      projects: "Projects & experience",
    },
    actions: {
      toggleTheme: "Toggle theme (Light / Dark)",
      switchLocale: "Switch language to Español",
      whatsapp: "Message on WhatsApp",
      copyEmail: "Copy contact email",
      emailCopied: "Email copied",
    },
  },
} as const satisfies Dictionary;

export default en;
