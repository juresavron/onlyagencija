/** Distinguish same-named profiles using their already published handle. */
export function profileSearchName(
  profile: { name?: string | null; handle?: string | null },
  tenantProfiles: readonly { name?: string | null }[],
): string {
  const name = profile.name?.trim() ?? "";
  const handle = (profile.handle ?? "").trim().replace(/^@/, "");
  if (!name || !/^[a-z0-9._-]{1,64}$/i.test(handle)) return name;

  const normalize = (value: string) =>
    value.normalize("NFKC").trim().toLowerCase();
  const key = normalize(name);
  const duplicates = tenantProfiles.filter(
    (p) => normalize(p.name ?? "") === key,
  );
  if (duplicates.length < 2) return name;
  if (key === normalize(handle) || key.includes(`@${normalize(handle)}`))
    return name;
  return `${name} (@${handle})`;
}
