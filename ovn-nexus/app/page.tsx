import { CampaignLink } from "@/components/campaign-link";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SignalObservatory } from "@/components/clinical/signal-observatory";
import { EvidenceExplorer } from "@/components/clinical/evidence-explorer";
import { AskAndShop, EditorialNote, FounderNote, GengyveBrandNote } from "@/components/clinical/editorial";
import { LettersSection } from "@/components/letters-section";
import { LETTERS_SITE } from "@/lib/letters";

export default function HomePage() {
  return <div className="clinical clinical-home"><SiteHeader /><main id="main-content" className="clinical-wrap">
    <section className="clinical-hero"><div><span className="clinical-eyebrow hero-eyebrow"><span className="hero-edition">OVN / 01</span> Science for dental teams</span><h1>Oral-systemic<br />science. <em>Ready for<br />the dental chair.</em></h1><p className="hero-description">Understand the evidence behind the mouth–body connection—and bring clearer answers into your practice.</p><div className="clinical-actions"><Link href="/for-dentists" className="clinical-button">Read the 2-minute brief <ArrowRight size={17} aria-hidden="true" /></Link><a href="#evidence" className="clinical-button secondary">Explore the evidence</a></div><p className="hero-small"><span aria-hidden="true" /> Free to read. No sign-up. Made for a busy practice.</p></div><SignalObservatory /></section>
    <div className="clinical-trust"><div><strong>Built around clinical questions</strong>For dentists and their teams</div><div><strong>Sources alongside the science</strong>Human studies and models clearly labeled</div><div><strong>Room for uncertainty</strong>What we know, and what remains open</div></div>
    <section className="clinical-section" id="evidence"><div className="section-heading"><div><span className="clinical-eyebrow">From association to understanding</span><h2>Three connections.<br />Different kinds of evidence.</h2></div><p>“Connected” can mean many things. Select a pathway to see what was studied, what was found, and where the clinical conclusions stop.</p></div><EvidenceExplorer /></section>
    <section className="brief-invitation"><div><span className="clinical-eyebrow">Made for a busy practice</span><h2>Read it today.<br />Discuss it tomorrow.</h2></div><p>The clinical brief puts the essentials in one place, with a patient-friendly explanation and a one-page guide for your next team conversation.</p><Link href="/for-dentists" className="clinical-button">Open the brief <ArrowRight size={17} aria-hidden="true" /></Link></section>
    <FounderNote />
    <LettersSection />
    <div className="resource-grid"><Link href="/science"><span className="clinical-eyebrow">01 / Go deeper</span><h3>The research framework</h3><p>Explore the oral-vascular-neural axis and the hypotheses driving the next questions.</p><ArrowUpRight size={19} aria-hidden="true" /></Link><Link href="/education"><span className="clinical-eyebrow">02 / Keep learning</span><h3>Clinical education</h3><p>Build your understanding through modules on oral-systemic science.</p><ArrowUpRight size={19} aria-hidden="true" /></Link><Link href="/blog"><span className="clinical-eyebrow">03 / Follow the field</span><h3>The Oral Health Bulletin</h3><p>Read perspectives on the research and the questions it raises for practice.</p><ArrowUpRight size={19} aria-hidden="true" /></Link><CampaignLink href={`${LETTERS_SITE}/`} placement="home-ledger-card" target="_blank" rel="noopener noreferrer"><span className="clinical-eyebrow">04 / Run the numbers</span><h3>The Practice Ledger</h3><p>The weekly briefing on the business of dentistry: practice economics, DSO intelligence, and the Bench Test scorecard on dental AI tools.</p><ArrowUpRight size={19} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></CampaignLink></div>
    <AskAndShop /><GengyveBrandNote /><EditorialNote />
  </main><SiteFooter /></div>;
}
