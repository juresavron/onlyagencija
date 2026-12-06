export type AgencyService = {
  id: string;
  title: string;
  kicker: string;
  description: string;
  details: string[];
};

export const services: AgencyService[] = [
  {
    id: "strategy",
    title: "Brand & strategy",
    kicker: "Positioning, profile and offer",
    description:
      "Define your positioning, review your profile and subscription offer, and set priorities for the next stage of your business.",
    details: [
      "Positioning and tone-of-voice notes",
      "A profile and subscription-offer review",
      "Priorities and next steps",
    ],
  },
  {
    id: "content",
    title: "Content planning",
    kicker: "Themes, briefs and publishing plans",
    description:
      "Develop content themes, shoot briefs, caption direction and a publishing calendar around what you want to create.",
    details: [
      "Content themes and shoot briefs",
      "Editing and caption direction",
      "A public and subscriber publishing calendar",
    ],
  },
  {
    id: "community",
    title: "Audience & subscriber experience",
    kicker: "Channels, subscribers and conversations",
    description:
      "Plan how people discover your content, what subscribers can expect and how conversations are handled.",
    details: [
      "A discovery and channel plan",
      "Subscriber-experience priorities",
      "Conversation guidelines and escalation notes",
    ],
  },
  {
    id: "operations",
    title: "Operations & workflow",
    kicker: "Tasks, permissions and review points",
    description:
      "Map recurring tasks, account permissions and review points so responsibilities and next steps are clear.",
    details: [
      "A workflow and responsibility map",
      "An account-access checklist",
      "Review notes with practical next steps",
    ],
  },
];

export type AgencyProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: AgencyProcessStep[] = [
  {
    number: "01",
    title: "Tell us what you need",
    description:
      "Outline your goals, available time and the services you want to explore. Add 1–3 private photos, then review your application before sending. Use the guides to prepare questions about responsibilities, fees and account access.",
  },
  {
    number: "02",
    title: "Discuss the work",
    description:
      "Clarify the outputs, your input, who carries out each task, and the approval and access arrangements.",
  },
  {
    number: "03",
    title: "Review the proposal",
    description:
      "Review the services, responsibilities, fees and terms in writing before choosing whether to begin.",
  },
];

export type AgencyFaq = {
  id: string;
  question: string;
  answer: string;
};

export const faqs: AgencyFaq[] = [
  {
    id: "who-for",
    question: "Who is Onlytop Agency for?",
    answer:
      "Creators building a paid-content business who want help with brand direction, content planning, subscriber experience or day-to-day workflows. You can apply for help with one area or several.",
  },
  {
    id: "getting-started",
    question: "How do we get started?",
    answer:
      "Enter your details, then add 1–3 private JPEG, PNG or WebP photos, up to 5 MiB each. A profile link and a note about your goals are optional. Review your details and photos before sending. Any proposed collaboration starts with a discussion of the work and a written scope to review.",
  },
  {
    id: "creative-control",
    question: "Do I keep creative control?",
    answer:
      "You set your creative boundaries and keep ownership of your accounts. The scope identifies approval steps, permissions and who can make changes. Agree those details before work begins, including how access ends when the relationship changes.",
  },
  {
    id: "fees",
    question: "How are fees structured?",
    answer:
      "Fees are confirmed in the written proposal before you decide whether to proceed. It needs to list the included work, payment terms and any commission. No fixed package or fee model is published here.",
  },
  {
    id: "income",
    question: "Can you guarantee growth or income?",
    answer:
      "No particular earnings or audience result is guaranteed. Results depend on the content, audience, platform and starting point. Planning work sets priorities and review points; it is not an income forecast.",
  },
  {
    id: "platforms",
    question: "Which platforms can the work cover?",
    answer:
      "The focus is paid-content businesses, including OnlyFans, and the social channels used for discovery. The scope names the platforms, tasks and access involved. Content production, editing, posting or inbox management are included only when explicitly agreed.",
  },
];

export type AgencyPrinciple = {
  title: string;
  description: string;
};

export const principles: AgencyPrinciple[] = [
  {
    title: "Your accounts and approvals",
    description:
      "You keep account ownership and set creative boundaries. Identify what needs your approval before anything is published or changed.",
  },
  {
    title: "Defined tasks and permissions",
    description:
      "Name who prepares, approves and publishes each part of the work. Grant only the access needed for the agreed tasks, and agree how that access ends.",
  },
  {
    title: "Written services and fees",
    description:
      "Review the deliverables, timing, fees, payment terms and any commission in the proposal before you decide. Agree changes to the scope in writing.",
  },
];
