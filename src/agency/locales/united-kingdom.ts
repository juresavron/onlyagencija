import type { AgencyLocaleContent } from "./types";

export default {
  marketId: "united-kingdom",
  locale: "en-GB",
  countryName: "United Kingdom",
  title: "OnlyFans Agency for UK Creators | Onlytop Agency",
  description:
    "Brand strategy, content planning and subscriber experience for OnlyFans creators in the UK. Explore the services and how we work.",
  nav: {
    skip: "Skip to content",
    homeLabel: "Onlytop Agency home",
    services: "Services",
    approach: "Our approach",
    faq: "Questions",
    apply: "Apply for support",
    applyShort: "Apply",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    back: "Back",
    privacy: "Application privacy",
    terms: "Website terms",
    newTab: "Opens in a new tab",
    tagline: "Brand, content and planning for creators.",
  },
  hero: {
    eyebrow: "Onlytop Agency · United Kingdom",
    title: "An OnlyFans agency for creators in the UK",
    lead: "A clearer plan for your content, your audience and your working week. We build it with you, and you keep the final say.",
    note: "Apply to describe your needs for review. Submission does not confirm acceptance or promise a particular income.",
  },
  services: {
    eyebrow: "Services",
    title: "Brand, content and everyday planning",
    lead: "Choose where you need support. The proposal sets out the work, materials and responsibilities.",
    items: [
      {
        id: "brand",
        title: "Brand direction",
        description:
          "Clarify how you present your work, reflecting your creative interests, intended audience and personal boundaries.",
        outputs: [
          "A short audience, tone and content-theme brief.",
          "Brand priorities and creative boundaries for future planning.",
        ],
      },
      {
        id: "content",
        title: "Content planning",
        description:
          "Turn ideas into a realistic schedule, accounting for preparation, available time and your review of proposed material.",
        outputs: [
          "A draft calendar of themes and content formats.",
          "A shoot or recording brief with a preparation checklist.",
        ],
      },
      {
        id: "audience",
        title: "Subscriber experience",
        description:
          "Plan what subscribers can expect and how you explain your content. Set a consistent tone while making the limits of personal communication clear.",
        outputs: [
          "Guidance for communication themes, tone and boundaries.",
          "A plan for recording questions and reviewing audience feedback.",
        ],
      },
      {
        id: "operations",
        title: "Day-to-day planning",
        description:
          "Separate preparation, approval and publishing so each task has an owner and decisions stay visible.",
        outputs: [
          "A task list with responsibilities and proposed timings.",
          "An approval checklist and a schedule for reviewing the plan.",
        ],
      },
    ],
  },
  sample: {
    eyebrow: "Planning example",
    title: "An example content plan",
    disclosure: "An illustrative brief for planning a week of content.",
    items: [
      {
        label: "Objective",
        value:
          "Organise a week of creative work around available time and personal boundaries.",
      },
      {
        label: "Deliverables",
        value:
          "Content themes, a brief for one recording and a draft publishing calendar.",
      },
      {
        label: "Approval",
        value:
          "The creator reviews the ideas and approves material before it is used.",
      },
    ],
  },
  process: {
    guideLabels: {
      accountOwnership: "How to keep control of your account",
      fees: "How to compare agency fees",
      contracts: "What to check in an agency agreement",
    },
    eyebrow: "Our approach",
    title: "How we work together",
    steps: [
      {
        title: "Explain what you need",
        text: "Tell us about your goals and where work feels difficult to organise. Add 1–3 private JPEG, PNG or WebP photos, up to 5 MiB each. A profile link is optional. Never include passwords or identity documents.",
      },
      {
        title: "Discuss priorities and boundaries",
        text: "A conversation helps clarify your available time, expectations and the planning support you want. Applying does not commit you to working together.",
      },
      {
        title: "Agree the scope",
        text: "Before work begins, agree the deliverables, responsibilities, fees and any necessary permissions. Those written terms define the work and the next steps.",
      },
    ],
    feesTitle: "Fees agreed before work starts",
    fees: "There is no published standard price or commission here. The scope and charging arrangement need to be agreed before work begins. Planning cannot guarantee a level of earnings or audience growth.",
    accessTitle: "Your account and final approval",
    access:
      "You retain account ownership, creative boundaries and final approval of content. Any access must match the agreed tasks and permissions. The application form is not a place to share account credentials.",
    exitTitle: "Agree how the arrangement ends",
    exit: "Before starting, agree how either party can end the arrangement, how materials will be handed over and how access will be removed. Do not assume a notice period or exit condition that has not been agreed.",
  },
  faq: {
    eyebrow: "Questions",
    title: "What to know before working with us",
    items: [
      {
        q: "Does this include running my account?",
        a: "The offer centres on planning. Production, editing, posting and inbox coverage are not automatically included. Any such work needs explicit confirmation of the scope and who is responsible.",
      },
      {
        q: "Is the service only for women?",
        a: "The support is for women and other OnlyFans creators. Planning starts with your goals, working capacity and creative boundaries. Any collaboration requires an agreed scope.",
      },
      {
        q: "Who decides what gets published?",
        a: "Final approval stays with you. Content boundaries, communication rules and any account access should be clear before work begins. A plan does not replace your consent to individual material.",
      },
      {
        q: "How much does agency support cost?",
        a: "Fees and the charging arrangement depend on the scope agreed before starting. No fixed price or commission is published here. An application does not establish financial terms.",
      },
      {
        topic: "applications",
        q: "What happens after I apply?",
        a: "Your application is saved for review. Keep the reference shown on the confirmation screen. Submission does not confirm acceptance or set a date for starting work together.",
      },
    ],
  },
  cta: {
    title: "Apply for agency support",
    text: "Tell us about your content and the work you need help with.",
    button: "Start your application",
  },
} satisfies AgencyLocaleContent;
