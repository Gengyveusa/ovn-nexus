import { briefUrl } from "./clinical-evidence";

export type ClinicalShareResource = "brief" | "guide";
export type ClinicalSharePlacement = "brief_hero" | "brief_team" | "guide_header";

/** Start a new colleague referral, without copying the sender's URL or identity. */
export function clinicalShareUrl(resource: ClinicalShareResource, placement: ClinicalSharePlacement) {
  const url = new URL(resource === "guide" ? "/for-dentists/guide" : "/for-dentists", briefUrl);
  url.searchParams.set("utm_source", "colleague");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "ovn_clinical_brief");
  url.searchParams.set("utm_content", placement);
  return url.toString();
}
