const legacyRoots = new Set([
  "admin",
  "api",
  "creators",
  "creator",
  "cities",
  "city",
  "category",
  "free",
  "new",
  "best",
  "add-profile",
  "faq",
  "contact",
  "dmca",
  "blog",
  "advertise",
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "site.webmanifest",
]);

/** Agency pages and unknown URLs use the agency identity. Retained template
 * tools/routes are explicit, so a mistyped link cannot become a Greek page. */
export function isAgencyPath(pathname: string): boolean {
  if (pathname === "/admin" || pathname === "/admin/") return true;
  return !legacyRoots.has(pathname.split("/")[1] ?? "");
}
