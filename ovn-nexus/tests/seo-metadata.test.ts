import { describe, expect, it } from "vitest";
import type { Metadata } from "next";
import { metadata as education } from "@/app/education/page";
import { metadata as about } from "@/app/about/page";
import { metadata as hygienists } from "@/app/for-hygienists/page";
import { metadata as ce } from "@/app/ce/page";
import { metadata as blog } from "@/app/blog/page";
import { metadata as science } from "@/app/science/page";
import { metadata as login } from "@/app/login/layout";
import { metadata as signup } from "@/app/signup/layout";
import { generateMetadata as moduleMetadata } from "@/app/education/[module]/page";
import { generateMetadata as bulletinMetadata } from "@/app/blog/[slug]/page";
import sitemap from "@/app/sitemap";
import { getAllModules } from "@/lib/education/loader";
import { getAllEditions } from "@/lib/bulletin";
import { SITE_URL } from "@/lib/structured-data";

function expectPageMetadata(metadata: Metadata, path: string) {
  const url = `${SITE_URL}${path}`;
  expect(metadata.alternates?.canonical).toBe(url);
  expect(metadata.openGraph?.url).toBe(url);
  expect(metadata.openGraph?.title).toBe(metadata.title);
  expect(metadata.openGraph?.description).toBe(metadata.description);
  expect(metadata.openGraph?.images).toBeTruthy();
  expect(metadata.twitter?.title).toBe(metadata.title);
  expect(metadata.twitter?.description).toBe(metadata.description);
  expect(metadata.twitter?.images).toBeTruthy();
}

describe("public content discovery and sharing", () => {
  it.each([
    ["/education", education],
    ["/about", about],
    ["/for-hygienists", hygienists],
    ["/ce", ce],
    ["/blog", blog],
    ["/science", science],
  ] as const)("identifies %s as its own page for search and sharing", (path, metadata) => {
    expectPageMetadata(metadata, path);
  });

  it("retains the research page's article attribution", () => {
    expect(science.openGraph).toMatchObject({
      type: "article",
      authors: ["S. Thaddeus Connelly, DDS, MD, PhD, FACS"],
    });
  });

  it("publishes every education module with its own canonical and sitemap entry", async () => {
    const modules = getAllModules();
    expect(modules.length).toBeGreaterThan(0);
    const urls = sitemap().map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);

    for (const module of modules) {
      const path = `/education/${module.slug}`;
      const metadata = await moduleMetadata({ params: Promise.resolve({ module: module.slug }) });
      expectPageMetadata(metadata, path);
      expect(metadata.title).toContain(module.title);
      expect(urls).toContain(`${SITE_URL}${path}`);
    }
  });

  it("keeps the intentional original-source canonicals on syndicated articles", async () => {
    const editions = getAllEditions();
    expect(editions.length).toBeGreaterThan(0);
    for (const edition of editions) {
      const metadata = await bulletinMetadata({ params: Promise.resolve({ slug: edition.slug }) });
      expect(metadata.alternates?.canonical).toBe(edition.url);
    }
  });

  it.each([["/login", login], ["/signup", signup]] as const)("excludes %s from search discovery", (path, metadata) => {
    expectPageMetadata(metadata, path);
    expect(metadata.robots).toMatchObject({ index: false, googleBot: { index: false } });
    expect(sitemap().map((entry) => entry.url)).not.toContain(`${SITE_URL}${path}`);
  });
});
