// English source strings for the MARKETING area: homepage (home.*), FAQ page
// chrome (faq.*), contact page (contact.*), add-profile page chrome
// (addProfile.*) and legal page chrome (terms.*, privacy.*, dmca.*), plus the
// body of /llms.txt (llms.*) — the site summary AI assistants read, which must
// be localized like every other page rather than served as English everywhere.
// Long-form prose (homepage intro, FAQ answers, legal bodies) deliberately
// lives in per-tenant content packs under src/tenants/content/ — NOT here.
//
// Params used: {site} = tenant brand name, {country}/{demonym} = tenant country
// and demonym, {count}/{cities} = numeric values, {year} = current year,
// {date} = formatted date. Composed into the main catalog centrally.
export const enMarketing = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — {demonym} creator directory | {site}",
  "home.meta.description":
    "OnlyFans {country} — Browse available descriptions, prices and links. Search profiles by name, category or city.",
  "home.meta.collectionName": "OnlyFans {country} — Profile directory",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Directory",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Search profiles by name, category or city. Browse available descriptions, prices and links.",
  "home.hero.searchPlaceholder": "Name, handle or category…",
  "home.hero.searchLabel": "Search",
  "home.hero.searchSubmit": "Search",
  "home.hero.quickPick": "Quick picks:",
  "home.hero.allCities": "all cities →",
  "home.stats.creators": "Creators",
  "home.stats.cities": "Cities",
  "home.stats.verified": "Verified",
  "home.stats.trending": "Trending",

  // ----- Homepage: sections -----
  "home.viewAll": "View all",
  "home.trending.eyebrow": "Recommended",
  "home.trending.title": "Recommended",
  "home.trending.subtitle":
    "Recommended profiles, including promoted placements.",
  "home.featured.eyebrow": "Directory",
  "home.featured.title": "Creator profiles",
  "home.featured.subtitle":
    "Recommended profiles, including promoted placements.",
  "home.featured.empty": "No profiles listed yet.",
  "home.featured.openDirectory": "Open the full directory",
  "home.cities.eyebrow": "Cities",
  "home.cities.title": "By city",
  "home.cities.subtitle": "Search profiles by name, category or city.",
  "home.cities.allCities": "All cities",
  "home.cities.cityLabel": "City",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Why {site}",
  "home.why.title": "Profile directory",
  "home.why.subtitle": "Search profiles by name, category or city.",
  "home.why.card1.title": "{count}+ profiles",
  "home.why.card1.text": "Browse available descriptions, prices and links.",
  "home.why.card1.titleEmpty": "Creator profiles",
  "home.why.card2.title": "Profile details",
  "home.why.card2.text":
    "Check current details on the creator’s official page.",
  "home.why.card3.title": "Add your profile",
  "home.why.card3.text": "Suggest a profile or correction.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Add your profile",
  "home.cta.text": "Suggest a profile or correction.",
  "home.cta.submit": "Submit profile",
  "home.cta.readFaq": "Read the FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "About the directory",
  "home.intro.title": "OnlyFans {country} — Profile directory",
  "home.intro.citiesTitle": "Browse by city",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — Frequently asked questions (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — answers to the most common questions about {demonym} OnlyFans creators, payments and the {site} directory.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Frequently asked questions",
  "faq.lead": "Everything about the scene and the {site} directory.",
  "faq.more.question": "Have another question?",
  "faq.more.contact": "Contact us",

  // ----- Contact page -----
  "contact.meta.title": "Contact — {site}",
  "contact.meta.description":
    "Send us a message. Collaboration, profile submissions or questions — the {site} team replies as soon as possible.",
  "contact.title": "Contact us",
  "contact.lead":
    "Questions, collaboration or a profile submission? Send a message and we'll get back to you as soon as possible.",
  "contact.success.title": "Thanks for your message!",
  "contact.success.text":
    "We received your message and will reply as soon as possible.",
  "contact.success.again": "Send another",
  "contact.form.name": "Full name",
  "contact.form.namePlaceholder": "Your name",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "you@email.com",
  "contact.form.messenger": "WhatsApp or Telegram",
  "contact.form.messengerPlaceholder": "@username or phone number",
  "contact.form.subject": "Subject (optional)",
  "contact.form.subjectPlaceholder": "Collaboration, submission, question…",
  "contact.form.message": "Message",
  "contact.form.messagePlaceholder": "Your message…",
  "contact.form.sending": "Sending...",
  "contact.form.send": "Send message",
  "contact.form.consent":
    "By sending a message you agree that we may contact you at the email provided.",
  "contact.validation.nameMin": "The name must be at least 2 characters long",
  "contact.validation.email": "Invalid email address",
  "contact.validation.messenger":
    "Enter a WhatsApp number or a Telegram username",
  "contact.validation.messageMin":
    "The message must be at least 10 characters long",
  "contact.error.send": "Something went wrong while sending. Please try again.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Add your profile | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Suggest a profile or correction. {site}.",
  "addProfile.title": "Add your profile",
  "addProfile.lead": "Suggest a profile or correction.",
  "addProfile.breadcrumb": "Add profile",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Terms of use — {site}",
  "terms.meta.description":
    "Terms of use of the {site} directory. Adults only (18+).",
  "terms.title": "Terms of use",
  "terms.breadcrumb": "Terms",
  "terms.lastUpdated": "Last updated: {year}.",
  "privacy.meta.title": "Privacy policy — {site}",
  "privacy.meta.description":
    "Privacy policy of the {site} directory — what data we collect and how we use it (GDPR).",
  "privacy.title": "Privacy policy",
  "privacy.breadcrumb": "Privacy",
  "privacy.lead": "In line with the data-protection law that applies here.",
  "dmca.meta.title": "DMCA & content reports — {site}",
  "dmca.meta.description":
    "How to report a copyright violation (DMCA) or an incorrect profile in the {site} directory.",
  "dmca.title": "DMCA & reports",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: the localized site summary AI assistants read -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} is an independent directory of OnlyFans profiles. Free to browse, for adults aged 18+ only, and not affiliated with OnlyFans.",
  "llms.pricingNote":
    "Subscription prices are shown in US dollars because OnlyFans bills in USD worldwide; your bank converts at checkout.",
  "llms.sectionMain": "Main",
  "llms.sectionCities": "Creators by city",
  "llms.sectionLegal": "Legal",
  "llms.sectionMachine": "Machine-readable",
  "llms.linkCreators": "Creator profiles",
  "llms.linkCities": "browse creators by city",
  "llms.linkBest": "Recommended profiles, including promoted placements.",
  "llms.linkFree": "creators with a free trial or free subscription",
  "llms.linkNew": "the newest profiles added to the directory",
  "llms.linkAddProfile": "how a creator gets listed",
  "llms.linkFaq": "how the directory works, pricing, and legality",
  "llms.linkContact": "reach the team",
  "llms.linkSitemap": "every indexable page with last-modified dates",
  "llms.profileCount": "{count} profiles across {cities} cities",
  "llms.updated": "Last updated: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Saved in this tab for up to 24 hours. Avoid shared devices.",
  "advertise.newOrder": "Start a new order",
  "advertise.meta.title": "Promote your profile | {site}",
  "advertise.meta.description":
    "Get your OnlyFans profile featured across our network of country directories.",
  "advertise.stepper.aria": "Order progress",
  "advertise.stepper.s1": "Select type",
  "advertise.stepper.s2": "Choose package",
  "advertise.stepper.s3": "Your details",
  "advertise.stepper.s4": "Done",
  "advertise.s1.title": "Promote your profile",
  "advertise.s1.intro":
    "Get featured across our network of {count} country directories. Tell us who you are so we can show the right packages.",
  "advertise.s1.soloTitle": "Solo creator",
  "advertise.s1.soloText": "I want to grow my own profile and subscriber base.",
  "advertise.s1.soloCta": "I'm a creator",
  "advertise.s1.agencyTitle": "Agency",
  "advertise.s1.agencyText":
    "I manage several creators and want placement for my roster. From {price}.",
  "advertise.s1.agencyCta": "I'm an agency",
  "advertise.s1.freeLead": "Just want a free listing with no promotion?",
  "advertise.s1.freeLink": "Submit your profile",
  "advertise.s2.title": "Choose your package",
  "advertise.s2.intro":
    "Every package is placement we run ourselves: featured listings, the live promotion card, priority ranking and real traffic reports. One-time payment, 30-day run, renew if it works for you.",
  "advertise.s2.popular": "Most popular",
  "advertise.s2.choose": "Choose {name}",
  "advertise.s2.honesty":
    "We sell placement on our own network — we don't promise Google rankings or subscriber numbers, because nobody can. You get the real numbers your run produced instead.",
  "advertise.pkg.starter.tagline": "One country site · 30 days",
  "advertise.pkg.starter.i1":
    "Featured listing on 1 country site of your choice",
  "advertise.pkg.starter.i2": "Promoted in the site's live notification card",
  "advertise.pkg.starter.i3": "Priority placement in the Best ranking",
  "advertise.pkg.starter.i4":
    "Traffic report: real profile views & OnlyFans clicks",
  "advertise.pkg.professional.tagline": "Up to 5 country sites · 30 days",
  "advertise.pkg.professional.i1": "Everything in Starter, on up to 5 sites",
  "advertise.pkg.professional.i2":
    "Profile copy written per country, in the local language",
  "advertise.pkg.professional.i3":
    "Live notification promotion across all 5 sites",
  "advertise.pkg.professional.i4": "Leads the similar-creators suggestions",
  "advertise.pkg.professional.i5": "Traffic report per site",
  "advertise.pkg.elite.tagline": "The whole network · 30 days",
  "advertise.pkg.elite.i1":
    "Featured on every live country site in the network",
  "advertise.pkg.elite.i2":
    "Full managed-creator treatment: trending, suggestions, notifications",
  "advertise.pkg.elite.i3": "Per-country profile copy in every local language",
  "advertise.pkg.elite.i4": "Weekly traffic reports",
  "advertise.pkg.elite.i5": "Direct line to the operator",
  "advertise.s3.title": "Your details",
  "advertise.s3.introSolo":
    "Tell us where to reach you and which profile to promote.",
  "advertise.s3.introAgency":
    "Tell us about your roster and we'll put a custom package together.",
  "advertise.form.name": "Name",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp or Telegram",
  "advertise.form.messengerPlaceholder": "@username or phone number",
  "advertise.form.handleSolo": "OnlyFans handle or profile URL",
  "advertise.form.handleAgency": "OnlyFans profiles to promote",
  "advertise.form.handlePlaceholder": "@yourhandle",
  "advertise.form.notes": "Anything we should know? (optional)",
  "advertise.form.notesPhSolo": "Preferred country site(s), start date…",
  "advertise.form.notesPhAgency": "How many creators, which countries…",
  "advertise.form.errName": "Enter your name",
  "advertise.form.errEmail": "Enter a valid email",
  "advertise.form.errMessenger":
    "Enter a WhatsApp number or a Telegram username",
  "advertise.form.errHandle":
    "Enter the OnlyFans handle or profile URL to promote",
  "advertise.form.submit": "Place order",
  "advertise.form.invoiceNote":
    "No payment now. We email payment instructions within 24 hours. Your 30-day run begins after payment and publication are confirmed.",
  "advertise.form.errRate":
    "Too many submissions right now — please try again in a few minutes.",
  "advertise.form.errGeneric":
    "Something went wrong. Please try again or use the contact form.",
  "advertise.sum.title": "Order summary",
  "advertise.sum.type": "Type",
  "advertise.sum.package": "Package",
  "advertise.sum.payment": "Payment",
  "advertise.sum.paymentValue": "One-time · invoice",
  "advertise.sum.total": "Total",
  "advertise.sum.from": "from {price}",
  "advertise.sum.change": "Change package",
  "advertise.s4.title": "Order received",
  "advertise.s4.text1": "Thanks, {name}! We'll email payment instructions to ",
  "advertise.s4.text2":
    " within 24 hours. Your 30-day run begins after payment and publication are confirmed.",
  // Profile intake — everything the operator used to chase by email AFTER the
  // buyer had already paid. Solo only; agencies negotiate a roster by email.
  "advertise.stepper.profile": "Your profile",
  "advertise.s3.continue": "Continue",
  "advertise.p.title": "Your profile",
  "advertise.p.intro":
    "This is what goes live the day your payment clears — no email back-and-forth, no waiting. Anything you leave blank, we'll take from your OnlyFans page ourselves.",
  "advertise.p.optional": "Optional",
  "advertise.p.photos": "Photos",
  "advertise.p.photosHelp":
    "Upload any picture — you crop it here, and we convert and resize it for you.",
  "advertise.p.photo": "Profile photo",
  "advertise.p.cover": "Cover photo",
  "advertise.p.basics": "About you",
  "advertise.p.displayName": "Profile name",
  "advertise.p.displayNamePh": "The name shown on your profile",
  "advertise.p.age": "Age",
  "advertise.p.city": "City",
  "advertise.p.cityPh": "Where you're based",
  "advertise.p.bio": "Short description",
  "advertise.p.bioPh":
    "A few sentences in your own words: what you post, your style, what a subscriber gets.",
  "advertise.p.languages": "Languages you speak",
  "advertise.p.categories": "Categories",
  "advertise.p.socials": "Your other profiles",
  "advertise.p.socialsHelp":
    "Linked from your profile page, so the traffic we send keeps working for you.",
  "advertise.p.stats": "Your OnlyFans page",
  "advertise.p.statsHelp":
    "Straight off your profile. Skip anything you'd rather not look up — we'll fill it in.",
  "advertise.p.price": "Subscription price (USD / month)",
  "advertise.p.joined": "On OnlyFans since",
  "advertise.p.subscribers": "Subscribers",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Posts",
  "advertise.p.media": "Photos & videos",
  "advertise.p.freeTrial": "I offer a free trial",
  "advertise.p.errPhoto": "Add a profile photo",
  "advertise.p.errCover": "Add a cover photo",
  "advertise.p.errName": "Enter the name for your profile",
  "advertise.p.errAge": "You have to be 18 or over",
  "advertise.p.errCity": "Enter your city",
  "advertise.p.errBio": "Write a couple of sentences about yourself",
  "advertise.p.back": "Back",
  "advertise.p.consent":
    "By placing the order you confirm that you are 18 or over, that the photos are yours to share, and that we may publish them on our sites.",
} as const;
