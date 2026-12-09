import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { BookOpen, ArrowRight, ArrowUpRight, Clock, Boxes, Atom, LineChart } from "lucide-react";
import { getSeriesGroups, tierClass, tierLabel } from "@/lib/education/loader";

export const metadata: Metadata = pageMetadata({
  path: "/education",
  title: "Oral-Systemic Education for Dental Teams | OVN Nexus",
  description:
    "Explore oral-systemic science through concise education modules for clinicians and the curious. Understand the evidence, its limits, and the questions for practice.",
});

const TOOLS = [
  { icon: Boxes, name: "The OVN Atlas", desc: "A 3-D body-map of how oral signals reach the artery, brain, and liver.", href: "https://ovnnexus.org/ovn_atlas.html" },
  { icon: Atom, name: "Quantum → Box", desc: "Zoom from a tissue voxel to the electron tunnel inside a mitochondrion.", href: "https://ovnnexus.org/quantum_to_box.html" },
  { icon: LineChart, name: "Cancer ↔ Aging", desc: "20 mitochondrial genes that split in opposite directions.", href: "https://ovnnexus.org/divergence.html" },
];

export default function EducationPage() {
  const groups = getSeriesGroups();
  const moduleCount = groups.reduce((count, group) => count + group.modules.length, 0);

  return (
    <div className="public-editorial">
      <SiteHeader active="education" />
      <main id="main-content">
        <section className="editorial-wrap editorial-hero education-hero">
          <div>
            <span className="editorial-eyebrow">The reading room / Oral-systemic education</span>
            <h1>Understand the science.<br /><em>Bring it to practice.</em></h1>
            <p className="editorial-lead">
              Explore the oral–systemic connection, one clinical question at a time.
              Read the evidence, understand its limits, and build a more informed conversation.
            </p>
            <div className="editorial-actions">
              <a href="#module-library" className="editorial-button">Explore the modules <ArrowRight size={16} aria-hidden="true" /></a>
              <Link href="/for-dentists" className="editorial-text-link">Start with the clinical brief <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
            <p className="editorial-caption">Written for clinicians and the curious. Evidence tiers alongside every module.</p>
          </div>
          <aside className="reading-room-note" aria-label="About this collection">
            <div className="reading-room-topline"><BookOpen size={22} aria-hidden="true" /><span>A field guide to the connections</span></div>
            <p className="reading-room-number">{String(moduleCount).padStart(2, "0")}<span>modules to explore</span></p>
            <p>Curated from Dr. S. Thaddeus Connelly&apos;s <em>Oral Health Bulletin</em>. Every claim is tagged by how strong the evidence actually is.</p>
            <div className="reading-room-author">
              <strong>S. Thaddeus Connelly</strong>
              <span>DDS · MD · PhD · FACS</span>
              <span>Full Professor, University of California, San Francisco · Founder of Gengyve</span>
            </div>
          </aside>
        </section>

        <section className="editorial-wrap evidence-key" aria-labelledby="evidence-key-heading">
          <div className="evidence-key-intro">
            <span className="editorial-eyebrow">Read with perspective</span>
            <h2 id="evidence-key-heading">Know the strength<br />of the evidence.</h2>
          </div>
          <div className="evidence-key-items">
            <div><span className="tier-badge tier-established">Established</span><p>Well-supported by current evidence.</p></div>
            <div><span className="tier-badge tier-supported">Supported</span><p>Preclinical or associative; not definitive.</p></div>
            <div><span className="tier-badge tier-hypothesis">Hypothesis</span><p>A model under active test — not a claim.</p></div>
          </div>
        </section>

        <div id="module-library" className="editorial-library">
          <div className="editorial-wrap library-heading">
            <span className="editorial-eyebrow">The collection</span>
            <h2>Follow your next question.</h2>
            {groups.length > 0 && <nav className="series-navigation" aria-label="Education series">
              {groups.map((group, index) => <a key={group.series} href={`#series-${index + 1}`}><span>{String(index + 1).padStart(2, "0")}</span>{group.series}</a>)}
            </nav>}
          </div>
          {groups.length === 0 ? (
            <section className="editorial-wrap editorial-empty"><p>Modules are being published. Check back shortly.</p></section>
          ) : groups.map((group, gi) => (
            <section key={group.series} id={`series-${gi + 1}`} className="editorial-wrap module-series" aria-labelledby={`series-heading-${gi + 1}`}>
              <div className="module-series-heading">
                <span className="editorial-eyebrow">Series {String(gi + 1).padStart(2, "0")}</span>
                <h3 id={`series-heading-${gi + 1}`}>{group.series}</h3>
                <span className="editorial-caption">{group.modules.length} {group.modules.length === 1 ? "module" : "modules"}</span>
              </div>
              <div className="module-index">
                {group.modules.map((mod) => (
                  <Link key={mod.slug} href={`/education/${mod.slug}`} className="module-entry">
                    <div className="module-entry-meta">
                      <span>Module {String(mod.module).padStart(2, "0")}</span>
                      {mod.readingTime && <span><Clock size={13} aria-hidden="true" />{mod.readingTime}</span>}
                    </div>
                    <h4>{mod.title}</h4>
                    <p>{mod.summary}</p>
                    <div className="module-entry-bottom">
                      <div className="module-entry-tiers">{mod.tiers.map(t => <span key={t} className={`tier-badge ${tierClass(t)}`}>{tierLabel(t)}</span>)}</div>
                      <span className="module-entry-read">Read <ArrowRight size={16} aria-hidden="true" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="editorial-wrap editorial-tools" aria-labelledby="tools-heading">
          <div className="editorial-section-heading">
            <div><span className="editorial-eyebrow">Another way to explore</span><h2 id="tools-heading">See the research<br />from a different angle.</h2></div>
            <p>Explore the mechanisms in three interactive models. These tools open on our research site; the OVN Atlas currently requires collaborator access.</p>
          </div>
          <div className="editorial-tool-grid">
            {TOOLS.map((tool, index) => (
              <a key={tool.name} href={tool.href} target="_blank" rel="noopener noreferrer" className="editorial-tool">
                <div className="editorial-tool-top"><tool.icon size={24} aria-hidden="true" /><span>0{index + 1}</span></div>
                <h3>{tool.name}</h3>
                <p>{tool.desc}</p>
                <span className="editorial-tool-access">{index === 0 ? "Collaborator access required" : "Interactive research model"}<ArrowUpRight size={16} aria-hidden="true" /></span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </section>

        <section className="editorial-next">
          <div className="editorial-wrap editorial-next-inner">
            <div><span className="editorial-eyebrow">Keep asking good questions</span><h2>Go deeper.<br />Bring it to your chair.</h2></div>
            <div><p>These modules are grounded in a growing body of oral-systemic research. Explore the full science, or join the professional network.</p><div className="editorial-actions"><Link href="/science" className="editorial-button">Explore the science <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/signup" className="editorial-text-link">Join the network <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
