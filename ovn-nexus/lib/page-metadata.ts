import type { Metadata } from "next";
import { SITE_URL } from "@/lib/structured-data";

type PageMetadata = {
  path: `/${string}`;
  title: string;
  description: string;
  type?: "website" | "article";
  authors?: string[];
};

// Next replaces nested metadata objects rather than merging their fields.
// Keep each page's canonical and sharing metadata together so it cannot
// accidentally inherit the homepage URL or lose its social image.
export function pageMetadata({ path, title, description, type = "website", authors }: PageMetadata): Metadata {
  const url = new URL(path, SITE_URL).href;
  const image = new URL("/clinical-brief-og.png", SITE_URL).href;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "OVN Nexus",
      ...(type === "article" ? { type, authors } : { type }),
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: "OVN Nexus — Oral-systemic science for the dental chair" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
