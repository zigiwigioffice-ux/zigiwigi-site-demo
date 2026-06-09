import { Service, Product, Founder, ProcessStep } from './types';

export const SERVICES_DATA: Service[] = [
  {
    id: "meta-ads",
    title: "Meta & Google Ads",
    tag: "Performance",
    description: "Paid acquisition systems engineered for direct conversion. High ROAS, data-validated optimization.",
    icon: "Target",
    longDescription: "Our paid advertising methodology is strictly ROAS-driven. We don't optimize for vanity impressions; we manage budgets to maximize net profitability. We design hyper-targeted, high-efficiency media campaigns across Meta (Facebook & Instagram) and Google Search, Display, & YouTube, completely audited by custom tracking tags.",
    playbook: [
      "Frictionless conversion pixel and CAPI (Conversational API) setup for accurate tracking",
      "Dynamic creative testing (DCT) to isolate winning visual and headline hook combinations",
      "Audience modeling utilizing custom lifetime-value (LTV) lookalike signals",
      "Segment-level cost optimization to redirect budget to top margin SKU channels"
    ],
    metrics: "3.8X Average Return on Ad Spend (ROAS)"
  },
  {
    id: "social-media",
    title: "Social Media",
    tag: "Growth",
    description: "Multi-platform brand growth focusing on Instagram, Facebook, and LinkedIn. Building dynamic organic channels.",
    icon: "Instagram",
    longDescription: "Reach audiences where they are. Our native social media plays focus on building real digital authority, ensuring your brand stays top-of-mind with your target demographics. We govern content cadences, aesthetics, and writing that spark authentic user participation and lead generation.",
    playbook: [
      "Custom channel aesthetic theme and visual feed layouts that maximize brand recognition",
      "Algorithmic velocity optimization utilizing contextual trends and industry themes",
      "Community interaction protocols and active direct-message lead generation routing",
      "Bespoke LinkedIn professional indexing for founders to build robust category authority"
    ],
    metrics: "+250% Average Organic Reach in 90 Days"
  },
  {
    id: "ai-marketing",
    title: "AI Marketing",
    tag: "Intelligence",
    description: "Next-generation marketing backed by generative media. Multi-channel messaging tailored in real-time.",
    icon: "Brain",
    longDescription: "Zigiwigi is an AI-first agency. We utilize stable custom-trained generative engines to mass produce ad copy variations, voice, graphic concepts, and contextual videos. This reduces production costs, allowing us to deploy dozens of campaign testing assets in the time other agencies spend on single layouts.",
    playbook: [
      "Generative deep copy pipelines built on historical multi-crore winning ad templates",
      "Bespoke visual asset creation using AI-driven high-fidelity canvas generation",
      "AI-fueled trend monitoring to write high-converting scripts for daily video reels",
      "Automated audio ad creation with customized voice styles for localized language markets"
    ],
    metrics: "70% Faster Content Time-to-Market"
  },
  {
    id: "local-seo",
    title: "Local SEO",
    tag: "Rankings",
    description: "Google Maps dominance for businesses targeting regional buyers. Highly structured local citation authority.",
    icon: "MapPin",
    longDescription: "For businesses in Ahmedabad, Gujarat, and beyond, proximity searches dictate massive sales volume. We deploy highly refined structures to rank your Google Business Profile (GBP) in the 'Google 3-Pack' for maximum organic high-intent phone calls and direction queries, fueled by our Easy Review QR product.",
    playbook: [
      "Google Maps local citation footprinting that aligns phone, name, and address (NAP)",
      "Continuous optimization of your Google Business profile directory categories and attributes",
      "Pre-filled AI assist link triggers via Easy Review QR to multiply 5-star customer ratings",
      "Localized geo-tagged photo uploads and localized programmatic content syndication"
    ],
    metrics: "Top 3 Rankings for Core Local Search Phrases"
  },
  {
    id: "branding",
    title: "Branding",
    tag: "Identity",
    description: "Logo design, distinct brand identities, and cohesive style guidelines for ambitious modern companies.",
    icon: "Palette",
    longDescription: "A brand is not just a logo; it is the visual, verbal, and emotional system that sets you apart from standard competitive noise. We establish visual guidelines, color profiles, layout paradigms, and communication guidelines that represent your business's core values.",
    playbook: [
      "Surgical brand value mapping to design logos with timeless vector qualities",
      "Comprehensive typography pairing guidelines optimized for fast client-side loading",
      "Cohesive brand style-manuals defining social grid, email, and print requirements",
      "Design systems compiled in Figma to maintain consistent cross-agency brand delivery"
    ],
    metrics: "100% Custom Tailored Visual Branding Guides"
  },
  {
    id: "content-creation",
    title: "Content Creation",
    tag: "Creative",
    description: "High-retention video scripts, design assets, and Reels that hold user attention and convert viewers.",
    icon: "PenTool",
    longDescription: "In the attention economy, short-form video reigns supreme. We write, build, shoot, and edit custom brand storytelling reels, graphics, and video presentations. Our process is strictly optimized for high retention rates utilizing our robust Hook-Story-Offer scripting system.",
    playbook: [
      "Multi-hook script architectures that capture viewer attention in the first 2 seconds",
      "Professional-grade frame staging, lighting direction, and high-energy editing guidelines",
      "Localized language conversion formatting to serve multiple target Indian markets",
      "High-converting visual thumb-stopping thumbnail graphic generation and cataloging"
    ],
    metrics: "12M+ Combined Video Views Generated of Client Content"
  },
  {
    id: "leads",
    title: "Lead Generation",
    tag: "Conversions",
    description: "Predictable pipelines of pre-qualified business inquiries. Built for B2B, real estate, solar and retail.",
    icon: "Users",
    longDescription: "We build reliable lead systems that function as automated digital sales desks. By leveraging custom-designed conversion funnels and pre-qualification questionnaires, we filter out casual clickers to ensure your sales team only spends time talking to highly interested prospects.",
    playbook: [
      "Custom multi-step conversion micro-funnels built with high-intent qualification queries",
      "High-value target lead magnets designed specifically for your industry vertical",
      "Audience verification protocols that reduce invalid phone numbers and spam inputs",
      "Direct native live lead distribution to your sales staff via WhatsApp or email alerts"
    ],
    metrics: "Average 40% Increase in Sales-Qualified Lead Quality"
  },
  {
    id: "automation",
    title: "Lead Automation",
    tag: "Funnel Systems",
    description: "CRM tracking paired with immediate automated customer reach. Build a pipeline that operates 24/7.",
    icon: "Cpu",
    longDescription: "Lead latency kills sales conversions. If you contact a lead after 30 minutes, your chances of closing drop by over 80%. We build smart response automations that reach out to your prospects within 2 minutes of form submissions, utilizing active CRM integrations.",
    playbook: [
      "CRM systems synchronized with digital ad engines for instant lead logging",
      "Multi-channel drip follow-ups utilizing interactive SMS and WhatsApp API systems",
      "Smart scheduling pipelines that let prospects book calls directly on your calendar",
      "Interactive digital routing that escalates hot leads directly to your top representatives"
    ],
    metrics: "Under 2-Minute Average Speed-to-Lead Response Window"
  },
  {
    id: "whatsapp",
    title: "WhatsApp API",
    tag: "Integrations",
    description: "Interactive chatbots and mass broadcast campaigns deployed on India's primary platform.",
    icon: "MessageSquareText",
    longDescription: "With open rates exceeding 90%, WhatsApp is the most effective way to communicate with Indian buyers. We set up official WhatsApp Business API systems, design automated FAQs chats, configure bulk broadcasts safely to avoid bans, and run re-engagement loops.",
    playbook: [
      "Official Meta WhatsApp API registration, green-badge guidance, and server setups",
      "Advanced conversational menu systems that answer service FAQs automatically",
      "Highly personalized transactional alerts, receipt triggers, and order templates",
      "Smart-broadcast campaign sequences utilizing targeted database segments for re-engagement"
    ],
    metrics: "Avg 92% Message Read Rates Across Campaigns"
  }
];

export const PRODUCTS_DATA: Product[] = [
  {
    id: "easy-review-qr",
    name: "Easy Review QR",
    tagline: "One scan. 5-star review. #1 on Google Maps.",
    badge: "Active Solution",
    description: "India's simplest Google GBP optimization helper. Your customers scan a custom QR, immediately access a pre-filled 5-star rating link curated by smart templates, and leave high-quality reviews in seconds. No apps, no logins, zero customer friction.",
    features: [
      "Immediate landing directly on your official review input screen",
      "AI review prompt cues to suggest words like 'Professional', 'Best Service', etc.",
      "Custom analytics dashboard tracking location scan volumes",
      "QR design optimized for premium physical counter display cards"
    ],
    emoji: "QR",
    siteUrl: "https://easyreviewqr.com"
  },
  {
    id: "flowmatrix-pro",
    name: "FlowMatrix Pro",
    tagline: "10X Results. 100% Risk Free. 4-Step Growth Operating System.",
    badge: "Proprietary Framework",
    description: "Our signature high-velocity scaling framework built specifically for ambitious companies in Gujarat. We map out your entire digital presence, build out custom high-converting marketing funnels, and scale campaigns logically.",
    features: [
      "Phase 1: Multi-point structural marketing and asset audits",
      "Phase 2: High-converting script templates and visual styles",
      "Phase 3: Hyper-targeted traffic acquisition across social networks",
      "Phase 4: Monthly compounding CRM scaling loops with full transparency"
    ],
    emoji: "FM"
  }
];

export const FOUNDERS_DATA: Founder[] = [
  {
    name: "Dhrumit Fadadu",
    role: "Founder & CEO",
    bio: "5+ years of digital marketing excellence and 9+ years of creative content production. Orchestrated over ₹47 Crore in sales for performance brands across India. Primary architect of the FlowMatrix Pro framework and Easy Review QR product standard.",
    tags: ["₹47Cr+ Managed", "Digital Architect", "Ahmedabad-based"],
    socials: {
      linkedin: "https://www.linkedin.com/in/dhrumitfadadu-socialmediamarketing/",
      instagram: "https://www.instagram.com/zigiwigi_digital/",
      youtube: "https://www.youtube.com/@ZigiwigiDigitalMarketing"
    }
  },
  {
    name: "Gopi Fadadu",
    role: "Co-Founder & Operations Head",
    bio: "The structural backbone of Zigiwigi operations. Manages active campaign delivery timelines, customer relations quality metrics, and coordinates our cross-functional performance teams to ensure predictable outcomes for clients daily.",
    tags: ["Operations Head", "Client Success", "Process Engineer"],
    socials: {
      linkedin: "#"
    }
  }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    step: "01",
    title: "Business Audit",
    description: "We audit your existing traffic, competitor funnels, and GBP. We establish the clear bottlenecks where you are losing prospects.",
    icon: "Search"
  },
  {
    step: "02",
    title: "Custom Strategy",
    description: "We build a precise, customized blueprint mapping copy angles, budget setups, assets, and localized messaging. Absolutely zero generic templates.",
    icon: "Map"
  },
  {
    step: "03",
    title: "Full Execution",
    description: "We launch dynamic assets, manage paid performance across channels, setup WhatsApp systems, and monitor active click-through metrics daily.",
    icon: "Cogs"
  },
  {
    step: "04",
    title: "Scale & Compound",
    description: "We double down on winning hooks, automate follow-up cadences, and scale ad budgets cleanly. Your sales pipeline compounds month-over-month.",
    icon: "TrendingUp"
  }
];

export const INDUSTRIES = [
  "Solar Energy & Renewables",
  "Agriculture & Heavy Machinery",
  "Healthcare & Clinics",
  "Real Estate & Construction",
  "E-Commerce & Retail",
  "B2B Professional Services",
  "Education & EdTech",
  "Finance & Insurance"
];

export const BOTTLENECKS = [
  {
    id: "no-leads",
    label: "Lacking High-Quality Leads",
    solution: "Custom multi-step high-converting Lead Funnel, smart qualifying questions, automated WhatsApp lead distribution."
  },
  {
    id: "low-trust",
    label: "Low Local & Google Maps Trust",
    solution: "Local SEO package fueled by Easy Review QR, geo-targeted Google Business optimizations, local citations."
  },
  {
    id: "bad-social",
    label: "Stagnant Social Media Presence",
    solution: "Short-form video Reels retainer with original scripts using our Hook-Story-Offer formula."
  },
  {
    id: "ad-waste",
    label: "Inefficient/Wasted Ad Spend",
    solution: "Pixel & Conversational API (CAPI) compliance audit, Dynamic Creative Testing (DCT) setup."
  }
];
