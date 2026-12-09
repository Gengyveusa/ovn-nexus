import { CampaignLink } from "@/components/campaign-link";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, ExternalLink, GraduationCap, Stethoscope, FlaskConical, Heart } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About — OVN Nexus",
  description:
    "About OVN Nexus and S. Thaddeus Connelly, DDS, MD, PhD, FACS — the clinician-scientist behind the Oral-Vascular-Neural research framework, the Oral Health Bulletin, and Gengyve USA.",
});

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader active="about" />

      <main id="main-content" className="flex-1">
        {/* ── Hero ──────────────────────────────────────────────── */}
        <section className="bg-aurora">
          <div className="container py-20 sm:py-28">
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <Badge variant="secondary" className="mb-5">About</Badge>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl text-balance">
                  A research platform built by a clinician, for clinicians.
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground text-balance">
                  OVN Nexus exists because the mouth-body connection deserves to be studied with
                  the same rigor we apply to any other part of medicine — and because the people
                  best positioned to move that science forward are the dentists, surgeons,
                  physicians, and researchers who see patients every week.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ── Founder section ──────────────────────────────────── */}
        <section className="container py-16 sm:py-20">
          <Reveal>
          <div className="rounded-3xl bg-secondary/60 p-10 sm:p-16 shadow-soft">
            <div className="mx-auto max-w-3xl">
              <div className="mb-8">
                <p className="text-sm font-medium uppercase tracking-wide text-muted-foreground">Founder</p>
                <h2 className="mt-2 text-3xl font-bold">S. Thaddeus Connelly, DDS, MD, PhD, FACS</h2>
                <p className="mt-2 text-base text-muted-foreground">
                  Oral &amp; maxillofacial surgeon · Clinician-scientist · San Francisco, California
                </p>
              </div>

              <div className="prose prose-slate max-w-none dark:prose-invert">
                <p>
                  Thad is a practicing oral &amp; maxillofacial surgeon who has spent his career at
                  the intersection of clinical care and basic science. He trained as a dentist and
                  a physician, completed surgical residency, and earned a PhD focused on the
                  biology of the mouth and its connections to the rest of the body. He continues
                  to see patients and operate, and most of what shows up on this platform started
                  as a question he couldn&rsquo;t answer in clinic.
                </p>
                <p>
                  His clinical and academic affiliations include UCSF, the San Francisco VA
                  Medical Center, and Sutter Health. He is a Fellow of the American College of
                  Surgeons. He is also the founder of <strong>Gengyve USA</strong>, a small,
                  disabled-veteran-owned oral-health company building products in the same
                  scientific spirit as this platform, and co-founder of{" "}
                  <a
                    href="https://boutiqueventurepartners.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Boutique Venture Partners
                  </a>
                  , a venture firm supporting early-stage healthcare and technology founders.
                </p>
                <p>
                  He writes <Link href="/blog">The Oral Health Bulletin</Link>, a weekly clinical
                  newsletter on the oral-vascular-neural axis, and <CampaignLink href="https://letters.ovnnexus.com/" placement="about-ledger" target="_blank" rel="noopener noreferrer">The Practice Ledger</CampaignLink>, a weekly briefing on the business of dentistry. The point of the writing — and of OVN Nexus — isn&rsquo;t to
                  overclaim. It&rsquo;s to give the field a careful, evidence-tiered way to talk
                  about what we know, what we suspect, and what we are still testing.
                </p>
              </div>

              {/* Credentials grid */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { icon: GraduationCap, label: "DDS · MD · PhD", sub: "Dentistry, medicine, and basic science" },
                  { icon: Stethoscope, label: "FACS", sub: "Fellow, American College of Surgeons" },
                  { icon: FlaskConical, label: "UCSF / SFVAMC", sub: "Academic and VA clinical affiliations" },
                  { icon: Heart, label: "Gengyve USA · Boutique Venture Partners", sub: "Founder / Co-founder" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-3 rounded-2xl border bg-card p-5 shadow-soft">
                    <c.icon className="h-5 w-5 mt-0.5 text-primary shrink-0" />
                    <div>
                      <div className="font-semibold text-sm">{c.label}</div>
                      <div className="text-xs text-muted-foreground">{c.sub}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          </Reveal>
        </section>

        {/* ── Why this platform ─────────────────────────────── */}
        <section className="container py-16">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold">Why OVN Nexus exists</h2>
            <div className="prose prose-slate mt-6 max-w-none dark:prose-invert">
              <p>
                Most dental and medical training treats the mouth and the rest of the body as
                separate problems. The literature increasingly suggests they aren&rsquo;t. Oral
                microbes release inflammatory signals that reach the heart, brain, and immune
                system. The question isn&rsquo;t whether the connection exists — it&rsquo;s how
                much of it is causal, how much is modifiable, and what clinicians should
                actually do about it on a Tuesday afternoon.
              </p>
              <p>
                OVN Nexus is the place where that conversation happens. The{" "}
                <Link href="/science">Science section</Link> uses an explicit evidence-tier
                framework — <em>Established</em>, <em>Supported but Not Settled</em>, and{" "}
                <em>Hypothesis Under Test</em> — so readers always know what footing a claim is
                on. The <Link href="/education">Education modules</Link> turn the literature
                into something usable in clinic. The <Link href="/blog">Bulletin</Link> tracks
                the field week by week. And the research portal (for credentialed members)
                lets clinicians actually contribute data and case observations back to the
                community.
              </p>
              <p>
                It is built and maintained by working clinicians. It is intentionally honest
                about what is and isn&rsquo;t known. And it is free to read — the science
                doesn&rsquo;t move forward if it sits behind a paywall.
              </p>
            </div>
          </div>
        </section>

        {/* ── Gengyve CTA ─────────────────────────────────────── */}
        <section className="container py-16 sm:py-20">
          <Reveal>
          <div className="rounded-3xl bg-primary/5 border border-primary/10 p-10 sm:p-16">
            <div className="mx-auto max-w-3xl">
              <Badge className="mb-4">A small ask</Badge>
              <h2 className="text-3xl font-bold">If this work has been useful, take a look at Gengyve.</h2>
              <div className="prose prose-slate mt-5 max-w-none dark:prose-invert">
                <p>
                  OVN Nexus is free and will stay free. The work behind it — the writing, the
                  research, the platform — is supported in part by{" "}
                  <strong>Gengyve USA</strong>, the oral-health company Thad founded with the
                  same science in mind. The clinical literature discussed here is distinct from evidence about any
                  Gengyve product. Periodontal treatment trials and experimental studies cannot
                  establish a mouthwash’s effects on systemic disease.
                </p>
                <p>
                  If you&rsquo;ve gotten value from anything on this site — the Bulletin, the
                  education modules, the framework — the most direct way to keep it going is to
                  try a bottle. It&rsquo;s a small, veteran-owned company. Every order genuinely
                  matters.
                </p>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <CampaignLink href="https://gengyveusa.com/products/gengyve" placement="about-product"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="gap-2 w-full sm:w-auto">
                    Try Gengyve Mouthwash <ExternalLink className="h-4 w-4" />
                  </Button>
                </CampaignLink>
                <CampaignLink href="https://gengyveusa.com" placement="about-store"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="lg" className="gap-2 w-full sm:w-auto">
                    Visit gengyveusa.com <ArrowRight className="h-4 w-4" />
                  </Button>
                </CampaignLink>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                The founder of OVN Nexus also founded Gengyve USA. Academic and VA affiliations
                describe his background and do not imply institutional endorsement.
              </p>
            </div>
          </div>
          </Reveal>
        </section>

        {/* ── Contact ─────────────────────────────────────────── */}
        <section className="container py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-3 text-muted-foreground">
              Questions, collaborations, corrections, or pushback on the science — all welcome.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="mailto:thad@gengyveusa.com">
                <Button variant="outline" size="lg">Email Thad</Button>
              </a>
              <Link href="/signup">
                <Button size="lg" className="gap-2">
                  Join OVN Nexus <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
