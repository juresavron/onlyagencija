import type { AgencyEditorial } from "../types";
import acquisitionGuides from "../acquisition/united-kingdom.ts";

export default {
  marketId: "united-kingdom",
  blog: {
    title: "OnlyFans growth, pricing and agency guides",
    description:
      "Practical guides for adult women and other creators: attract paid subscribers, price content, compare free and paid models, and prepare legal and agency questions.",
  },
  services: {
    title: "Planning services for OnlyFans creators",
    description:
      "Explore brand direction, content planning, subscriber experience and workflows. Hands-on execution needs a separately agreed scope.",
  },
  labels: {
    home: "Home",
    contents: "On this page",
    checklist: "Your practical checklist",
    sources: "Official resources to check",
    relatedGuides: "Related guides",
    relatedServices: "Related planning services",
    readGuide: "Read the guide",
    viewService: "Explore the service",
    allGuides: "All guides",
    allServices: "All services",
    outputs: "Possible agreed outputs",
    creatorRole: "Your part in the work",
    execution: "Where planning ends",
    apply: "About applications",
    applicationNote:
      "Applications are not open yet. You can explore the services and prepare your questions before an application becomes available.",
    editorialNote:
      "These guides explain decisions to discuss, not individual legal, tax or financial advice. Confirm the actual arrangement in writing and seek an appropriate independent adviser where needed.",
    breadcrumb: "Breadcrumbs",
    byline: "Onlytop Agency",
  },
  guides: [
    ...acquisitionGuides,
    {
      id: "choose-agency",
      title: "How to choose an OnlyFans agency",
      description:
        "A practical way to compare creator agencies by scope, approval, account access and communication, without relying on earnings claims.",
      lead: "Choosing an OnlyFans agency is a decision about who may influence your work, your accounts and your time. For women and other creators, a useful first conversation makes those responsibilities visible. Start with the problem you want help solving, then compare how each proposed service would address it.",
      sections: [
        {
          heading: "Decide what you need help with",
          paragraphs: [
            "Write down what feels difficult in an ordinary working week. You might lack a realistic content calendar, spend too long deciding what to publish, or need a clearer subscription offer. These are different problems. A broad management package can sound attractive while leaving your immediate need undefined. Describe what a helpful change would look like in your own process, such as having an approved weekly brief, rather than setting a promised income figure.",
          ],
        },
        {
          heading: "Ask for a written task list",
          paragraphs: [
            "Request a written explanation of the tasks, the outputs and the review points. ‘Content support’ might mean planning themes and preparing briefs; it does not automatically mean filming, editing or posting. Ask which person or party supplies each input, what you receive and how revisions work. An illustrative sample can help you understand the format, provided it is clearly identified as a sample rather than presented as unverified client work.",
          ],
        },
        {
          heading: "Check approval and account access",
          paragraphs: [
            "Find out who approves the content direction, who could publish and whether anyone would communicate with subscribers. Those decisions should be specific, not hidden inside the word management. Ask why each requested permission is necessary and whether a narrower arrangement can do the job. Keep control of recovery channels and understand how access would be withdrawn. Do not send passwords, identity documents or private content merely to obtain an initial explanation of the offer.",
          ],
        },
        {
          heading: "Test the working relationship",
          paragraphs: [
            "Ask how instructions, questions and disagreements are handled. You need to know where decisions are recorded, when work is reviewed and what happens if either side misses an input. A creator who films around another job may need a different planning rhythm from someone with a regular production schedule. Ask whether the actual proposed workflow fits your availability. Clear answers and a realistic boundary are more useful than reassurance that the agency will handle everything.",
          ],
        },
        {
          heading: "Check references and cancellation terms",
          paragraphs: [
            "Separate verifiable facts from projections and promotional language. Ask permission to check any client evidence offered, and do not treat a stock photograph or a sample calendar as proof of performance. Compare fees, exclusions, cancellation arrangements and the handover of work as carefully as the initial plan. If a contract raises questions about rights, liability or restrictive terms, obtain independent advice before signing. A good decision remains understandable when the sales conversation is over.",
          ],
        },
      ],
      checklist: [
        "Describe the main problem and the practical output you need.",
        "Compare written deliverables, exclusions and revision arrangements.",
        "Identify who approves, publishes and communicates with subscribers.",
        "Confirm necessary permissions and a workable access-removal process.",
        "Review fees, cancellation and handover before agreeing anything.",
      ],
      relatedServices: ["strategy", "operations"],
      relatedGuides: ["fees", "contracts", "account-ownership"],
    },
    {
      id: "fees",
      title: "OnlyFans agency fees and commission",
      description:
        "Compare fixed, commission and hybrid OnlyFans agency fees with worked examples. See what you keep and use the worksheet to compare two written quotes.",
      lead: "An OnlyFans agency may charge a fixed fee, a commission or a combination of the two. To see which offer costs less, use the same payout and approved expenses for each quote, then compare what you keep and which services you get.",
      sections: [
        {
          heading: "Start with what the payment covers",
          paragraphs: [
            "List the deliverables beside the fee: a positioning review, content briefs, a publishing calendar or workflow documentation, for example. Ask whether the price covers a one-off project or recurring work, how many reviews are included and which inputs you must supply. A planning fee should not be read as a promise of daily publishing or inbox coverage. If hands-on work is offered, the tasks and service boundaries need their own clear description.",
          ],
        },
        {
          heading: "Compare gross and net commission",
          paragraphs: [
            "Ask the agency to name the amount it uses to calculate commission. It could be gross customer payments, the platform payout after agreed deductions, or the amount that reaches your bank after transfer charges and currency conversion. Ask which sales count, whether refunds and chargebacks reduce the base, and which statement the agency uses to verify it.",
            "In a hypothetical month, customers pay USD 1,000. Platform deductions and refunds total USD 200, leaving USD 800 before agency fees, taxes and other costs. Both example proposals use a 25% commission.",
            "On gross revenue, 25% of USD 1,000 is USD 250, leaving you USD 550 from the USD 800 payout. On net revenue as defined in this example, 25% of USD 800 is USD 200, leaving you USD 600. The same rate produces a USD 50 difference. Ask each agency to calculate its fee using the same sample month so you can compare proposals on consistent assumptions.",
            "If a refund comes through after invoicing, ask when the commission is corrected and how the credit appears on the next statement.",
          ],
          table: {
            caption: "Fixed, commission and hybrid agency fees",
            columns: ["Fee model", "How you pay", "What to check"],
            rows: [
              [
                "Fixed fee",
                "A set amount per project or billing period.",
                "Which work is included, when payment is due and what happens if work pauses.",
              ],
              [
                "Commission",
                "A percentage of an amount defined in the agreement.",
                "Which sales count and which deductions are applied before calculating the fee.",
              ],
              [
                "Hybrid fee",
                "A fixed fee plus a percentage of an agreed amount.",
                "When the commission starts, whether a threshold applies and what both charges total for the same month.",
              ],
            ],
          },
        },
        {
          heading: "Identify costs outside the main fee",
          paragraphs: [
            "Ask whether photography, editing, software, advertising, translations or external contractors are excluded. None should be assumed to be included simply because a proposal mentions growth or content. Agree who can authorise additional spending, how a budget is approved and whether you receive supporting records. Also ask how currency conversion, payment charges and any applicable tax are shown. An accountant can help you understand the implications for your own circumstances without relying on a sales explanation.",
          ],
        },
        {
          heading: "Check how completed work is recorded",
          paragraphs: [
            "A sensible comparison considers how work is requested, delivered and reviewed. Ask how you can tell what has been completed and how disputed or incomplete tasks are raised. Define the route for approving a change in scope before it affects a bill. Avoid assuming that a fee guarantees a particular audience or income result. Planning outputs can be specified and checked; future demand and platform performance are uncertain and should not be presented as guaranteed returns.",
          ],
        },
        {
          heading: "Check final payments and cancellation",
          paragraphs: [
            "Check notice periods, final invoices, access removal and any proposed charges after the relationship ends. Ask how prepaid work, unfinished tasks and files would be handled. If a commission is claimed on later activity, its basis and duration need careful review rather than a verbal assurance. Compare proposals on the same written assumptions. If the financial or contractual exposure is unclear, take independent advice and ask for clarification before accepting the arrangement.",
          ],
        },
        {
          heading: "Compare all three fee models on the same payout",
          paragraphs: [
            "Use the same hypothetical USD 800 payout and add a USD 40 approved expense to each offer. The amounts below are before taxes and any other creator costs. The commission in both percentage-based examples is calculated on the USD 800 payout.",
            "Try a slower month too. At a USD 400 payout with the same USD 40 expense, you would keep USD 200 with the fixed fee, USD 260 with commission and USD 240 with the hybrid fee. Your better deal can change as sales change.",
          ],
          table: {
            caption: "Worked fee comparison on a USD 800 payout",
            columns: [
              "Fee model",
              "Agency fee",
              "Total with expense",
              "You keep",
            ],
            rows: [
              ["Fixed fee", "USD\u00a0160", "USD\u00a0200", "USD\u00a0600"],
              [
                "25% commission",
                "USD\u00a0200",
                "USD\u00a0240",
                "USD\u00a0560",
              ],
              [
                "USD\u00a060 plus 15%",
                "USD\u00a0180",
                "USD\u00a0220",
                "USD\u00a0580",
              ],
            ],
          },
        },
        {
          heading: "Worksheet for comparing two written offers",
          paragraphs: [
            "Use the same period, payout and currency for both columns. For a foreign-currency quote, write down the exchange rate, the conversion date and any transfer charges. Count each cost once if it already appears in the statement you use.",
          ],
          table: {
            caption: "Two-offer comparison worksheet",
            columns: ["What to record", "Offer A", "Offer B"],
            rows: [
              ["Included work, exclusions and the billing period", "", ""],
              ["Fixed fee and when it is due", "", ""],
              ["Commission rate, base and eligible sales", "", ""],
              ["Refund credits and approved extra expenses", "", ""],
              ["Currency, dated exchange rate and transfer charges", "", ""],
              ["Total charges for the sample period", "", ""],
              ["Payout minus total charges", "", ""],
              ["Cancellation terms and final invoice", "", ""],
            ],
          },
        },
      ],
      checklist: [
        "Match every fee to named deliverables and an agreed period.",
        "Ask for the calculation base and treatment of adjustments.",
        "List excluded costs and require approval for extra spending.",
        "Check invoicing, currency, tax questions and payment timing.",
        "Read final-payment and post-termination clauses before signing.",
      ],
      relatedServices: ["operations", "strategy"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "contracts",
      title: "What to check in an OnlyFans agency contract",
      description:
        "A creator-focused review of scope, approvals, rights, access, payment and exit questions to raise before signing an agency agreement.",
      lead: "A written agreement should make the proposed working relationship easier to understand. It should connect the offer discussed on a call with the tasks, permissions and costs you actually accept. This guide provides questions for that review; it does not interpret a particular contract or replace advice on your circumstances.",
      sections: [
        {
          heading: "Check the parties and the actual service",
          paragraphs: [
            "Identify who you would be contracting with and how formal notices or questions reach them. Then compare the contract with the proposal: are the same deliverables, exclusions and review arrangements included? Broad language about full management can obscure a much narrower planning service, or authorise work you did not expect. Ask for a written task list that distinguishes advice, preparation, publishing and subscriber communication. Keep the final agreed version and any referenced schedules together.",
          ],
        },
        {
          heading: "Agree how content is approved",
          paragraphs: [
            "Describe which decisions remain yours and how approval is recorded. That can include content topics, image use, offers, publishing dates and the tone of any communication. Ask what happens when you decline an idea or withdraw approval before a planned task. A useful agreement also defines who supplies materials, who checks them and how delays affect the schedule. Do not let a general statement of cooperation replace the specific boundaries you need in daily work.",
          ],
        },
        {
          heading: "Read rights and permissions separately",
          paragraphs: [
            "Account access, copyright, permission to use your image and permission to promote the agency are distinct issues. Ask which materials could be used, for what purpose, where and for how long. Consider whether any proposed licence or exclusivity extends beyond the tasks you are buying. If ownership, reuse or restrictions are unclear, ask an independent adviser to review the wording. A request to explain these clauses should not require you to provide private files or account credentials first.",
          ],
        },
        {
          heading: "Check payments and changes to the agreement",
          paragraphs: [
            "The agreement should explain the calculation, billing dates, additional costs and the process for changing scope. Ask which version takes precedence if messages and schedules differ. Understand how concerns are raised, what records support a disputed task and how either party can request a correction. Read any liability, confidentiality or dispute provisions carefully. Their effect depends on the actual wording and relevant circumstances, so do not substitute a generic online summary for appropriate professional advice.",
          ],
        },
        {
          heading: "Agree how work and access are handed over",
          paragraphs: [
            "Read the duration, renewal, notice and termination arrangements alongside any continuing restrictions or fees. Specify what happens to account permissions, drafts, calendars, source files and personal information when the work stops. Ask who confirms access removal and how unfinished work is identified. If a cross-border relationship or unfamiliar legal wording makes the consequences difficult to understand, get suitable advice before agreeing. You should be able to describe both how the relationship starts and how you can leave it.",
          ],
        },
      ],
      checklist: [
        "Identify the contracting party and keep the final documents together.",
        "Match the written scope to the service actually discussed.",
        "Separate approvals, account permissions and content-use rights.",
        "Clarify payment changes, concerns and record-keeping procedures.",
        "Review renewal, cancellation, access removal and handover terms.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["account-ownership", "fees", "choose-agency"],
    },
    {
      id: "account-ownership",
      title: "OnlyFans account ownership and agency access",
      description:
        "How to discuss account control, recovery, approval, working files and access removal before involving an agency in your creator business.",
      lead: "Getting support should not leave you unsure who can access your accounts or make decisions in your name. Before an agency takes on any task, map the permissions it would need and the control you want to retain. Planning work and hands-on account activity may require very different arrangements.",
      sections: [
        {
          heading: "Map the accounts and recovery routes",
          paragraphs: [
            "List the accounts and tools involved: your subscription platform, public social channels, email, cloud storage and planning documents. Identify who controls each account, the recovery contact and the relevant security settings. Keep your recovery information under your control rather than casually replacing it for convenience. You do not need to share a password or identity document to discuss a content plan. Clarify the task first, then consider what access, if any, is genuinely needed.",
          ],
        },
        {
          heading: "Limit access to the tasks agreed",
          paragraphs: [
            "For each proposed permission, ask which task it enables and how long it is required. Review the current platform documentation for the available access methods instead of assuming every service permits the same setup. Where an approved limited-permission route exists, discuss whether it meets the need. If the arrangement cannot be explained clearly, pause before granting access. This is a practical decision about your proposed workflow, not a claim that one access method is universally available or permitted.",
          ],
        },
        {
          heading: "Separate access from authority",
          paragraphs: [
            "Being able to open a tool does not, by itself, explain who may publish, change an offer or respond to a subscriber. Record approval points and topics that require your decision. If communication support is being considered, define the permitted tasks, escalation route and handling of sensitive requests. Planning subscriber experience is not the same service as speaking on your behalf. Ask how activity would be documented so that you can understand what happened without relying on memory.",
          ],
        },
        {
          heading: "Keep working files and personal material organised",
          paragraphs: [
            "Agree where briefs, source material, approved versions and final files are kept, and which party can access them. A shared folder can become confusing if drafts and approved assets are mixed together. Use clear status labels and an agreed file structure. Discuss which material must not be copied or reused, and what happens to retained copies after the work ends. Rights, privacy and contractual questions may need independent advice; a folder structure does not settle those obligations by itself.",
          ],
        },
        {
          heading: "Agree how access will be removed",
          paragraphs: [
            "Before work begins, ask how permissions would be revoked, files returned and outstanding tasks identified. Maintain an access list that can be reviewed when responsibilities change. At the end of the arrangement, check the relevant tools and recovery settings rather than treating a farewell message as proof that access has ended. If you suspect unwanted activity, use the platform’s current account-support and security routes and seek suitable help. Do not assume the former service provider can resolve every issue.",
          ],
        },
      ],
      checklist: [
        "Record who controls each account and its recovery channels.",
        "Connect every requested permission to a specific agreed task.",
        "Define approval, publishing and communication authority separately.",
        "Organise drafts, approved files and access records clearly.",
        "Agree a handover and verify removal when work ends.",
      ],
      relatedServices: ["operations", "community"],
      relatedGuides: ["contracts", "choose-agency"],
    },
    {
      id: "starting-out",
      title: "Starting on OnlyFans: what to plan first",
      description:
        "A practical starting framework for your offer, boundaries, content capacity and support needs, without earnings promises or pressure to sign.",
      lead: "You do not need a large package of agency services to begin asking useful questions about your creator business. Start by understanding the work you want to make, the boundaries you want to keep and the time you can realistically give it. Support is easier to assess once those decisions have a shape.",
      sections: [
        {
          heading: "Describe your offer in plain language",
          paragraphs: [
            "Write a short explanation of what you want to create and why someone might value a subscription. Think about themes, tone and the experience you want to provide rather than copying another creator’s identity. Your public profile and subscription offer should tell a consistent story. Treat early ideas as decisions to review, not fixed promises about demand. A brand-planning conversation can help you organise the offer, but cannot establish in advance how many people will subscribe.",
          ],
        },
        {
          heading: "Planning example: a profile and offer brief",
          paragraphs: [
            "Use this illustrative planning example to connect your profile with an offer you can deliver. Fill it in before changing a username, cover or biography, then check whether each element describes the same creator-approved direction. It is a planning template, not a completed agency client record.",
            "Review the brief when your capacity or preferences change. A profile can be memorable without inventing a persona, copying another creator or revealing private locations. Any recommendation to produce, publish or change account details still needs a separate decision about responsibility and approval.",
          ],
          bullets: [
            "Adult audience: describe who you want to reach and the interest your work addresses, without assuming everyone wants the same thing.",
            "Theme and voice: choose a repeatable creative theme and three words that describe how you want to sound.",
            "Included value: state what the subscription provides and identify any separately priced extras before someone purchases.",
            "Realistic cadence: estimate preparation, creation and review time, then write a rhythm you can sustain within your weekly capacity.",
            "Boundaries: list excluded subjects, private details and requests that require a fresh decision from you.",
            "Profile alignment: check that your name, images and short description communicate this same offer; note the next change to review.",
          ],
        },
        {
          heading: "Set boundaries before building a schedule",
          paragraphs: [
            "Decide which subjects, formats and interactions you are comfortable with, and what you will not provide. Consider how public visibility could affect your personal life and which identifying details you prefer to keep separate. Read the platform’s current requirements and available privacy settings directly; do not rely on an agency’s informal account of them. Where a legal, tax or personal-safety question needs specialist advice, seek that advice before assuming a content plan can answer it.",
          ],
        },
        {
          heading: "Plan a week you can actually deliver",
          paragraphs: [
            "Map the time available for ideas, preparation, creating, reviewing and administration. Include the less visible work, such as organising files and checking a brief. A smaller sustainable calendar can be more useful than an ambitious schedule you cannot maintain. Prepare a few content themes and decide how you will approve changes. Distinguish your own production responsibilities from any proposed support; a calendar does not automatically include photography, editing, posting or inbox work.",
          ],
        },
        {
          heading: "List your costs and business records",
          paragraphs: [
            "List the tools you expect to use, the costs you would authorise and the records you need to keep. Keep control of accounts and recovery details. Consider what information an accountant or another adviser would need to explain your own obligations. Avoid buying services against an assumed future income or treating a projection as funding you already have. If someone proposes a paid package, ask how its outputs help the specific problems you have identified.",
          ],
        },
        {
          heading: "Choose where you need support",
          paragraphs: [
            "Review where you remain uncertain: positioning, a content brief, subscriber touchpoints or a workable process. Ask for a bounded explanation of how help would work, what you would receive and what remains your responsibility. You can compare those answers before deciding whether any collaboration makes sense. There is no need to invent follower counts or supply private content to make your questions look more serious. A clear brief and realistic boundaries are useful starting material in their own right.",
          ],
        },
      ],
      checklist: [
        "Explain the offer and content themes in your own words.",
        "Write down boundaries and check current platform requirements.",
        "Build a realistic schedule with preparation and review time.",
        "List authorised costs, account controls and questions for advisers.",
        "Choose one support need and ask for concrete deliverables.",
      ],
      relatedServices: ["strategy", "content"],
      relatedGuides: ["choose-agency", "fees", "account-ownership"],
    },
  ],
  servicePages: [
    {
      id: "strategy",
      title: "Brand and strategy planning for OnlyFans creators",
      description:
        "Clarify your positioning, profile and subscription offer through an agreed planning scope, with creator approval throughout.",
      lead: "Brand and strategy planning gives your creator business a clearer direction. The work starts with what you want to make, who you want to reach and the boundaries you want to maintain. The aim is an understandable offer and a practical set of priorities, not a promised revenue result.",
      sections: [
        {
          heading: "Clarify the offer",
          paragraphs: [
            "Review how your profile, tone and subscription offer fit together. A planning discussion can identify confusing messages, competing priorities or themes that do not reflect the work you want to create. Your preferences and exclusions form part of the brief; the exercise should not replace them with a borrowed identity.",
          ],
        },
        {
          heading: "Set priorities for your brand",
          paragraphs: [
            "Agree which questions the project will answer and what form the recommendations take. A positioning note, profile review and prioritised roadmap can make the advice usable. Record which ideas you accept, which need revision and which you decline. Keep proposed experiments distinguishable from commitments you have already made to subscribers.",
          ],
        },
        {
          heading: "Review the scope together",
          paragraphs: [
            "Define the inputs, review points and completion criteria before work starts. Your existing materials can help explain the project, but initial scoping does not require passwords or identity documents. If a recommendation involves account changes, production or external spending, decide separately who would carry it out and approve the cost.",
          ],
        },
      ],
      outputs: [
        "A written positioning and tone-of-voice brief",
        "A review of profile and subscription-offer messaging",
        "A prioritised roadmap of proposed next steps",
      ],
      creatorRole: [
        "Explain your goals, working capacity and boundaries",
        "Review recommendations and approve the chosen direction",
        "Provide only materials you are entitled to share",
      ],
      executionBoundary:
        "This service describes planning and review. Profile changes, design, production, publishing, subscriber messages and advertising are included only if separately specified in the written scope. Recommendations do not guarantee income or audience growth.",
      relatedGuides: ["choose-agency", "starting-out", "fees"],
    },
    {
      id: "content",
      title: "Content planning for OnlyFans creators",
      description:
        "Organise content themes, shoot briefs and a publishing calendar without assuming that production or account execution is included.",
      lead: "A content plan should make the next piece of work easier to prepare. It connects your chosen themes with practical briefs, approval points and a realistic calendar. Planning starts with your available time and comfort, rather than a requirement to produce an unsustainable volume of material.",
      sections: [
        {
          heading: "Choose useful themes",
          paragraphs: [
            "Identify recurring themes and formats that fit your offer. Discuss how public-facing material and subscription content relate without assuming that every asset belongs in both places. Your boundaries remain part of the brief. Ideas should be described clearly enough for you to approve them before production time is committed.",
          ],
        },
        {
          heading: "Prepare a content brief",
          paragraphs: [
            "A brief can set out the purpose, format, preparation, required materials and review stage for a planned piece. Agree the level of detail you need and how revisions are handled. Keep creative direction separate from instructions that would require permissions, resources or production support beyond the planning arrangement.",
          ],
        },
        {
          heading: "Make the calendar realistic",
          paragraphs: [
            "Allow time for preparation, creation, feedback and changes, not just publication dates. Decide how late inputs or unavailable materials affect the plan. A review of what was practical to deliver can inform the next calendar; it is not proof that a particular schedule will generate subscriptions or income.",
          ],
        },
      ],
      outputs: [
        "An agreed set of content themes and formats",
        "Shoot briefs with preparation and approval notes",
        "A calendar connecting public and subscriber content",
        "Caption and editing-direction notes where scoped",
      ],
      creatorRole: [
        "Confirm available time, resources and content boundaries",
        "Approve briefs and changes before creating material",
        "Supply and create the materials assigned to you",
      ],
      executionBoundary:
        "Planning does not automatically include photography, filming, editing, posting, scheduling in your accounts or message handling. Any hands-on work, permissions, deadlines and additional costs must be explicitly agreed before it begins.",
      relatedGuides: ["starting-out", "contracts", "choose-agency"],
    },
    {
      id: "community",
      title: "Audience and subscriber-experience planning",
      description:
        "Plan discovery, subscriber touchpoints and communication guidelines while keeping approval and account activity clearly defined.",
      lead: "Audience and subscriber-experience planning looks at how people encounter your work and what they can expect after subscribing. It can connect public channel ideas, recurring content and communication principles. The purpose is a clearer experience that you can approve, without promising audience growth or retention results.",
      sections: [
        {
          heading: "Plan what new subscribers will see",
          paragraphs: [
            "Discuss the path from discovering your public work to understanding the subscription offer. Identify unclear expectations or missing information that planning can address. Describe the experience from the creator’s actual capacity, rather than adding benefits or response expectations that you cannot reliably provide in everyday work.",
          ],
        },
        {
          heading: "Define communication principles",
          paragraphs: [
            "Agree tone, boundaries and the situations that require your attention. A set of guidelines can explain how sensitive requests, complaints or proposed offers should be escalated. These are planning decisions, not permission for someone to speak as you. If execution is considered later, authority needs its own specific agreement.",
          ],
        },
        {
          heading: "Agree what to review",
          paragraphs: [
            "Decide what information would help evaluate whether the planned experience is clear and workable. Distinguish observations from assumptions, and avoid treating a short period of activity as proof of causation. Any use of account information should have a defined purpose and access arrangement, with your approval of the relevant tasks.",
          ],
        },
      ],
      outputs: [
        "A map of discovery and subscriber touchpoints",
        "Ideas for recurring subscriber experiences",
        "Tone, boundary and escalation guidelines",
        "An agreed set of review questions and priorities",
      ],
      creatorRole: [
        "Set the expectations you are comfortable offering",
        "Approve communication boundaries and escalation decisions",
        "Confirm what information can be reviewed and why",
      ],
      executionBoundary:
        "This planning scope does not include daily replies, inbox coverage, impersonation, paid promotion or publishing. Any communication or account activity requires an explicitly agreed task, permissions and creator oversight. No subscriber or income outcome is guaranteed.",
      relatedGuides: ["account-ownership", "contracts", "fees"],
    },
    {
      id: "operations",
      title: "Workflows and task planning for OnlyFans creators",
      description:
        "Document responsibilities, approvals, access and handover so the practical work around your content is easier to understand.",
      lead: "Operational planning makes the work around content visible. It can clarify who prepares a brief, who approves a version, where files live and what happens when a task is delayed. The aim is a usable workflow that fits your business, rather than a claim that every task is managed for you.",
      sections: [
        {
          heading: "Assign each task",
          paragraphs: [
            "Break the proposed work into tasks and identify the responsible party, required input and approval point for each. Avoid assigning the same ambiguous responsibility to everyone. A practical task list helps distinguish missing information from incomplete work and makes requests for additional help easier to discuss.",
          ],
        },
        {
          heading: "Organise files and access",
          paragraphs: [
            "Plan where source materials, drafts and approved versions are kept. Record which tools are needed and why each permission is requested. Keep account recovery and access removal visible from the start. The workflow should support your control of the business, not make you dependent on an undocumented collection of accounts.",
          ],
        },
        {
          heading: "Agree reviews and handover",
          paragraphs: [
            "Choose how progress is checked, how a change is approved and how concerns are recorded. Include a practical handover of files, outstanding work and access records if the arrangement ends. Where fee calculations, contractual rights or privacy obligations need interpretation, seek appropriate professional advice rather than treating a workflow document as a substitute.",
          ],
        },
      ],
      outputs: [
        "A task-and-responsibility map with approval points",
        "A file structure and version-status convention",
        "An access register and handover checklist",
        "A review rhythm and change-request process",
      ],
      creatorRole: [
        "Identify existing tools, commitments and working constraints",
        "Keep ownership and approval decisions clear",
        "Review the proposed process and report practical obstacles",
      ],
      executionBoundary:
        "Workflow design is not ongoing account administration, publishing, bookkeeping, legal advice or subscriber support. Execution, availability, access and payment for additional tasks must be set out in a separate agreed scope before work begins.",
      relatedGuides: ["contracts", "account-ownership", "fees"],
    },
  ],
} satisfies AgencyEditorial;
