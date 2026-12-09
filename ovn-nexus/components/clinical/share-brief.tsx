"use client";
import { useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";
import { clinicalShareUrl, type ClinicalSharePlacement, type ClinicalShareResource } from "@/lib/clinical-sharing";

export function ShareBrief({ resource = "brief", placement = "brief_hero" }: {
  resource?: ClinicalShareResource;
  placement?: ClinicalSharePlacement;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const url = clinicalShareUrl(resource, placement);
  const resourceName = resource === "guide" ? "Guide" : "Brief";
  async function copy() {
    try { await navigator.clipboard.writeText(url); setStatus("copied"); }
    catch { setStatus("manual"); }
  }
  return <div className="share-brief"><button type="button" className="clinical-button secondary" onClick={copy}>{status === "copied" ? <Check size={16} aria-hidden="true" /> : <LinkIcon size={16} aria-hidden="true" />} {status === "copied" ? "Link copied" : `Copy ${resource} link`}</button><span className="sr-only" role="status">{status === "copied" ? `${resourceName} link copied to clipboard.` : status === "manual" ? "Select and copy the link below." : ""}</span>{status === "manual" && <label className="share-fallback">Copy this link<input readOnly value={url} onFocus={event => event.target.select()} /></label>}</div>;
}
