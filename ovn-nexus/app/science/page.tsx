import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CheckCircle, AlertTriangle, FlaskConical, ArrowRight, ArrowUpRight } from "lucide-react";
import { sciencePageGraph, jsonLd } from "@/lib/structured-data";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata({
  path: "/science",
  title: "The Oral-Vascular-Neural Axis — OVN Nexus",
  description:
    "Bacterial extracellular vesicles as a candidate oral-systemic disease interface. Every claim graded as Established, Supported, or Hypothesis Under Active Testing.",
  type: "article",
  authors: ["S. Thaddeus Connelly, DDS, MD, PhD, FACS"],
});

export default function SciencePage() {
  return (
    <div className="public-editorial science-editorial">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(sciencePageGraph())}
      />
      <SiteHeader active="science" />

      <main id="main-content">
        <section className="editorial-wrap editorial-hero science-hero">
          <div>
            <span className="editorial-eyebrow">The research framework / 2026</span>
            <h1>The Oral–Vascular–<br /><em>Neural Axis.</em></h1>
            <p className="editorial-lead">Bacterial extracellular vesicles as a candidate oral-systemic disease interface.</p>
            <p className="science-hero-context">A research framework for asking better questions about the mouth and the body. Follow the evidence, the proposed mechanisms, and the work still ahead.</p>
            <div className="editorial-actions"><a href="#reading-the-evidence" className="editorial-button">Read the research <ArrowRight size={16} aria-hidden="true" /></a><Link href="/for-dentists" className="editorial-text-link">The clinical brief <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
          </div>
          <aside className="research-field-note" aria-label="Research author and presentation guide">
            <span className="editorial-eyebrow">A framework, with its limits in view</span>
            <p className="research-field-title">Evidence.<br />Mechanism.<br /><em>Open questions.</em></p>
            <div className="reading-room-author">
              <strong>S. Thaddeus Connelly, DDS, MD, PhD, FACS</strong>
              <span>San Francisco Veterans Affairs Healthcare System</span>
              <span>University of California San Francisco | Gengyve USA | 2026</span>
            </div>
          </aside>
        </section>
        <nav className="editorial-wrap science-chapter-nav" aria-label="Research presentation sections">
          <a href="#reading-the-evidence"><span>01</span>Evidence</a>
          <a href="#candidate-effector"><span>02</span>Candidate messenger</a>
          <a href="#working-cascade"><span>03</span>Working cascade</a>
          <a href="#clinical-implications"><span>04</span>Clinical use</a>
          <a href="#research-outlook"><span>05</span>Research outlook</a>
        </nav>

        {/* How to Read This */}
        <section id="reading-the-evidence" className="research-section">
          <div className="editorial-wrap">
            <span className="editorial-eyebrow">01 / The evidence</span>
            <h2>How to read this presentation.</h2>
            <p className="research-introduction">This presentation distinguishes established evidence from supported mechanisms and working hypotheses that still require causal testing.</p>
            <div className="research-evidence-grid">
              <div className="research-evidence-item evidence-established">
                <div className="research-evidence-label">
                  <CheckCircle className="research-evidence-icon" aria-hidden="true" />
                  <Badge variant="outline" className="research-evidence-badge">Established</Badge>
                </div>
                <ul className="research-evidence-list">
                  <li>Periodontitis generates systemic inflammatory and microbial exposure</li>
                  <li>Periodontal disease is associated with ASCVD and chronic outcomes</li>
                  <li>Periodontal therapy can improve endothelial or inflammatory biomarkers</li>
                </ul>
              </div>
              <div className="research-evidence-item evidence-supported">
                <div className="research-evidence-label">
                  <AlertTriangle className="research-evidence-icon" aria-hidden="true" />
                  <Badge variant="outline" className="research-evidence-badge">Supported, Not Settled</Badge>
                </div>
                <ul className="research-evidence-list">
                  <li>P. gingivalis OMVs carry virulence cargo and injure host cells in models</li>
                  <li>OMVs can promote endothelial activation and mitochondrial stress</li>
                  <li>P. gingivalis is associated with certain cancers and neurodegenerative pathways</li>
                </ul>
              </div>
              <div className="research-evidence-item evidence-hypothesis">
                <div className="research-evidence-label">
                  <FlaskConical className="research-evidence-icon" aria-hidden="true" />
                  <Badge variant="outline" className="research-evidence-badge">Hypothesis Under Test</Badge>
                </div>
                <ul className="research-evidence-list">
                  <li>A conserved OMV-driven program contributes across vascular, tumor, and brain disease</li>
                  <li>Salivary/blood OMV signals can serve as scalable upstream biomarkers</li>
                  <li>Upstream oral intervention can change long-term systemic trajectories</li>
                </ul>
              </div>
            </div>
            <p className="research-caution">Read this as a disciplined translational hypothesis -- not a proven unifying law.</p>
          </div>
        </section>

        <section className="editorial-wrap research-clinical-bridge">
          <div>
            <h2 className="research-bridge-title">Put the research in clinical context</h2>
            <p className="research-introduction">Population disease burden does not tell us how much disease is attributable to oral pathways. Our clinical brief separates cardiovascular associations, periodontal treatment trials, and experimental neural mechanisms, with original sources and explicit limitations.</p>
            <Link href="/for-dentists" className="editorial-text-link">Read the sourced clinical brief →</Link>
          </div>
        </section>

        {/* Candidate Effector */}
        <section id="candidate-effector" className="research-section research-section-tinted">
          <div className="editorial-wrap">
            <span className="editorial-eyebrow">02 / Candidate messenger</span>
            <p className="research-kicker">Plausible Messenger — Not Yet a Proven Master Cause</p>
            <h2>P. gingivalis<br />outer membrane vesicles.</h2>
            <div className="research-two-column">
              <div className="research-column">
                <h3 className="research-subheading">What They Are</h3>
                <p className="research-copy">20-250 nm bilayer vesicles shed from Gram-negative bacteria. They package concentrated virulence factors and move through tissues and fluids more easily than intact bacteria.</p>
              </div>
              <div className="research-column">
                <h3 className="research-subheading">Typical Cargo</h3>
                <ul className="research-cargo-list">
                  <li>Gingipains</li>
                  <li>Heterogeneous LPS / lipid A species</li>
                  <li>PPAD and adhesins / fimbrial components</li>
                  <li>Nucleic acids</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5-Step Cascade */}
        <section id="working-cascade" className="research-section">
          <div className="editorial-wrap">
            <span className="editorial-eyebrow">03 / The proposed sequence</span>
            <h2>A working five-step cascade.</h2>
            <p className="research-introduction">Useful for organizing experiments; risky if presented as already-proven causality.</p>
            <div className="research-cascade">
              {[
                { step: "1", title: "Barrier Disruption", badge: "Preclinical + Translational", desc: "Barrier injury is the gatekeeping step that makes distal effects plausible. P. gingivalis cells and OMVs increase endothelial signaling, promote monocyte adhesion, and perturb epithelial integrity." },
                { step: "2", title: "Mitochondrial Dysfunction", badge: "High-Value Mechanistic Node", desc: "P. gingivalis exposure increases mitochondrial fragmentation and mtROS, lowers membrane potential, and decreases ATP via Drp1-dependent fission in endothelial models." },
                { step: "3", title: "Phenotypic Reprogramming", badge: "Selected Tissues", desc: "OMVs can induce osteogenic calcification in VSMCs, EMT-like programs in oral epithelium, and inflammatory phenotypes in microglia -- avoid over-generalizing across all tissues." },
                { step: "4", title: "Secondary EV Signals", badge: "Emerging", desc: "P. gingivalis infection can alter host EV release and cargo. EVs can propagate pathology in AD models. Mitochondrial transfer occurs in cancer and affects chemoresistance." },
                { step: "5", title: "Tissue-Level Endpoints", badge: "Guardrail", desc: "Vascular calcification, cancer progression in oral/GI contexts, and AD-like pathology in animal models are real -- but not identical. Use shared upstream interface, tissue-specific endpoints." },
              ].map((item) => (
                <div key={item.step} className="research-cascade-step">
                  <div className="research-step-number">{item.step}</div>
                  <div>
                    <div className="research-step-heading">
                      <h3>{item.title}</h3>
                      <span className="research-step-label">{item.badge}</span>
                    </div>
                    <p className="research-copy">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Clinical Implications */}
        <section id="clinical-implications" className="research-section research-section-tinted">
          <div className="editorial-wrap">
            <span className="editorial-eyebrow">04 / At the dental chair</span>
            <h2>Clinical implications justified today.</h2>
            <p className="research-introduction">Be ambitious in screening and collaboration; be conservative in causal claims and treatment promises.</p>
            <div className="research-implications">
              {[
                { icon: "yes", text: "Treat periodontitis as a systemic health issue, not just a local dental problem" },
                { icon: "yes", text: "Capture periodontal status in cardiometabolic and geriatric histories where relevant" },
                { icon: "yes", text: "Expect local benefit and some biomarker or endothelial improvement after periodontal therapy" },
                { icon: "no", text: "Claiming periodontal disease is a fully validated causal driver of ASCVD, cancer, or AD" },
                { icon: "no", text: "Telling patients gingipain inhibition or oral therapy is proven to slow dementia" },
                { icon: "no", text: "Presenting the AHA statement as if it resolved the causal question" },
              ].map((item) => (
                <div key={item.text} className={`research-implication ${item.icon === "yes" ? "is-supported" : "is-unsupported"}`}>
                  <span className="research-implication-label">{item.icon === "yes" ? "Justified today" : "Not established"}</span>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Line */}
        <section id="research-outlook" className="research-section">
          <div className="editorial-wrap">
            <span className="editorial-eyebrow">05 / The research outlook</span>
            <h2>What the evidence supports.<br /><em>What comes next.</em></h2>
            <div className="research-outlook">
              <h3 className="research-subheading">Best Current Claim</h3>
              <p className="research-copy">Oral bacterial EVs are plausible systemic effectors and a tractable upstream biomarker interface -- strong enough to justify measurement, intervention studies, and disciplined translational development now.</p>
              <h3 className="research-subheading">Strongest Evidence</h3>
              <p className="research-copy">Periodontitis-ASCVD association; OMV endothelial effects; mitochondrial stress; selected neural and cancer-related model systems.</p>
              <h3 className="research-subheading">Biggest Gaps</h3>
              <p className="research-copy">Human causality, cargo attribution, prospective biomarker validation, and proof that the proposed cascade is truly conserved across tissues.</p>
              <div className="research-next-step">
                <p className="research-copy">Winning Strategy: Prove an upstream signal, show that intervention moves it, and only then claim disease modification. That path is scientifically stronger and commercially more credible.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="editorial-next">
          <div className="editorial-wrap editorial-next-inner">
            <div><span className="editorial-eyebrow">Continue the conversation</span><h2>Good science starts<br />with good questions.</h2></div>
            <div><p>Explore the wider OVN Nexus collection, or join the research network.</p><div className="editorial-actions"><Link href="/" className="editorial-button">Back to OVN Nexus <ArrowRight size={16} aria-hidden="true" /></Link><Link href="/signup" className="editorial-text-link">Join the network <ArrowUpRight size={15} aria-hidden="true" /></Link></div></div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
