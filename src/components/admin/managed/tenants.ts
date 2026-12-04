import { TENANTS } from "@/tenants";

/**
 * The countries a managed creator can be listed on.
 *
 * Shared by the managed list and the creation wizard rather than computed in
 * each: they must agree on what "every country" means, and a wizard offering a
 * different set from the list it writes into is a creator who appears complete
 * on one screen and short on the other.
 */
export const LIVE_TENANTS = Object.values(TENANTS).filter((t) => t.live);
export const LIVE_TENANT_IDS = LIVE_TENANTS.map((t) => t.key);
