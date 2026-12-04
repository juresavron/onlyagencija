// English source strings for the DIRECTORY area: creators listing (dir.*),
// cities index + city pages (dir.cities.* / dir.city.*), creator cards
// (dir.card.*) and the creator profile page (profile.*).
//
// Params used: {site} = tenant brand name, {city} = city display name,
// {name} = creator name, {count}/{age}/{year} = numbers, {price} = formatted
// price string, {q} = search term, {category} = localized category label,
// {date} = formatted date. Composed into the main catalog centrally.
export const enDirectory = {
  // ----- Creators listing: meta -----
  // Launch state for tenants with zero creators (empty directory).
  "dir.empty.launchTitle": "No profiles listed yet.",
  "dir.empty.launchBody": "Suggest a profile or correction.",
  "dir.creators.metaTitle": "OnlyFans {country} — Creator profiles | {site}",
  "dir.creators.metaDesc":
    "Browse the full {site} directory. Filter OnlyFans {country} profiles by name, city or category and compare available subscription prices.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Creator profiles",
  "dir.creators.lead": "{count} results in the {site} directory.",
  "dir.search.placeholder": "Search by name, handle or category…",
  "dir.search.label": "Search creators",
  "dir.search.clear": "Clear search",
  "dir.sort.label": "Sort",
  "dir.sort.popular": "Recommended",
  "dir.sort.new": "Newest",
  "dir.sort.priceAsc": "Price: lowest first",
  "dir.sort.priceDesc": "Price: highest first",
  "dir.sort.alpha": "Alphabetical",
  "dir.filter.city": "City",
  "dir.filter.category": "Category",
  "dir.filter.all": "All",
  "dir.filter.searchTerm": "“{q}”",
  "dir.filter.clearAll": "Clear all",
  "dir.results.one": "{count} result",
  "dir.results.many": "{count} results",
  "dir.empty.title": "No results",
  "dir.empty.body":
    "Try a different term, city or category — or clear all filters.",
  "dir.empty.reset": "Reset filters",
  "dir.backHome": "Back to home",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Creators by city | {site}",
  "dir.cities.metaDesc":
    "Search profiles by name, category or city. Browse available descriptions, prices and links.",
  "dir.cities.h1": "Creators by city",
  "dir.cities.lead": "Browse creators by location.",
  "dir.cities.empty": "No profiles listed yet.",
  "dir.cities.profiles": "profiles",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profiles listed for {city} in {site}. Browse available descriptions, prices and links.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profiles listed for {city} in {site}. Browse available descriptions, prices and links. Check current details on the creator’s official page.",
  "dir.city.sectionTitle": "Creator profiles",
  "dir.city.notFound": "City not found",
  "dir.city.emptyTitle": "No profiles listed yet.",
  "dir.city.emptyBody":
    "No profiles listed yet. Suggest a profile or correction.",
  "dir.city.addProfile": "Add your profile",
  "dir.city.allCities": "See all cities",
  "dir.city.meanwhileTitle": "Meanwhile, discover these creators",
  "dir.city.allCreators": "All creators",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Browse available descriptions, prices and links. {site}.",
  "dir.category.h1": "{category} — Creator profiles",
  "dir.category.lead": "{count} {category} profiles in the {site} directory.",
  "dir.category.empty": "No profiles listed yet.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Free | {site}",
  "dir.free.metaDesc":
    "Free — Browse available descriptions, prices and links. Check current details on the creator’s official page.",
  "dir.free.h1": "Free — Creator profiles",
  "dir.free.lead": "{count} creators with a free trial or free subscription.",
  "dir.free.empty": "No free profiles currently listed.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Latest additions to the directory | {site}",
  "dir.new.metaDesc":
    "Latest additions to the directory — {site}. Browse available descriptions, prices and links.",
  "dir.new.h1": "Latest additions to the directory",
  "dir.new.lead": "The latest additions to the {site} directory.",
  "dir.new.addedOn": "Added {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: how to choose the best profiles | {site}",
  "dir.best.metaDesc":
    "Compare prices, official links and selection criteria to find profiles that suit you. Recommendations include promoted placements.",
  "dir.best.h1": "OnlyFans {country}: how to choose the best profiles",
  "dir.best.lead": "Our selection of {count} profiles on {site}.",
  "dir.best.methodology":
    "Recommendations combine editorial selection, promoted placement and public profile statistics.",
  "dir.best.criterion":
    "Recommendations combine editorial selection, promoted placement and public profile statistics.",
  "dir.best.rank": "Rank {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profiles listed in {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Featured",
  "dir.card.free": "Free",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profile link checked",
  "dir.card.viewProfile": "View profile",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profile, subscription information and links in {site}.",
  "profile.metaDesc.noCity":
    "{name}: profile, subscription information and links in {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profile not found",
  "profile.loading": "Loading…",
  "profile.breadcrumbAria": "Breadcrumb",
  "profile.free": "Free",
  "profile.perMonth": "/mo",
  "profile.cta": "Exclusive content",
  "profile.cta.free": "Exclusive content · Free",
  "profile.cta.withPrice": "Exclusive content · {price}",
  "profile.trialLabel": "Free trial",
  "profile.price.recordedNotice":
    "Listed price; confirm the current price and any trial terms on the official account.",
  "profile.fact.checkedOn": "Checked {date}.",
  "profile.fact.source": "Source",
  "profile.subscriptionLabel": "Monthly subscription",
  "profile.stats.subscribers": "Subscribers",
  "profile.stats.likes": "Likes",
  "profile.stats.posts": "Posts",
  "profile.stats.media": "Media",
  "profile.stats.response": "Response",
  "profile.stats.languages": "Languages",
  "profile.stats.activeSince": "Active since",
  "profile.stats.undisclosed": "Undisclosed",
  "profile.linkSoon": "Link available soon",
  "profile.external": "Opens on an external platform",
  "profile.share": "Share",
  "profile.shareProfile": "Share profile",
  "profile.copied": "Copied",
  "profile.linkCopied": "Link copied",
  "profile.about": "About the creator",
  "profile.bio.fallback":
    "{name}: profile, subscription information and links in {site}.",
  "profile.bio.speaks": ", speaks {languages}",
  "profile.report": "Report profile",
  "profile.report.subject": "Report profile: {name}",
  "profile.report.message": "Profile: {url}",
  "profile.removal": "Request removal",
  "profile.removal.subject": "Profile removal request: {name}",
  "profile.removal.confirm":
    "I am the person shown or their authorized representative.",
  "profile.removal.intro":
    "Confirm your identity and we'll review and remove this listing. Verified requests are actioned within 48 hours.",
  "profile.removal.message":
    "I request removal of this profile: {url}. I confirm I am the person shown or their authorized representative.",
  "profile.similar.discover": "Discover",
  "profile.similar.moreFrom": "More from {city}",
  "profile.similar.popular": "Recommended",
  "profile.similar.title": "Similar creators",
  "profile.similar.seeAll": "See all",
  "profile.verifiedPage": "Profile link checked",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "since {year}",
  "profile.age": "{age} yrs",
} as const;
