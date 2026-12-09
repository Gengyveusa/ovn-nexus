import { CampaignLink } from "@/components/campaign-link";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

/** Shared editorial identity for the public research and education pages. */
export function SiteFooter() {
  return (
    <footer className="editorial-footer">
      <div className="editorial-wrap">
        <div className="editorial-footer-grid">
          <div className="editorial-footer-about">
            <Link href="/" aria-label="OVN Nexus home" className="editorial-footer-brand">
              <span className="editorial-footer-mark">OVN</span>
              <span><span className="editorial-footer-name">Nexus</span><span className="editorial-footer-tagline">Research &amp; education</span></span>
            </Link>
            <p>Oral-systemic research and clinical education, supported in part by <strong>Gengyve USA</strong>. Explore the evidence, its limitations, and its relevance to practice.</p>
            <CampaignLink href="https://gengyveusa.com" placement="footer-store" target="_blank" rel="noopener noreferrer" className="editorial-footer-external">
              Visit Gengyve USA <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
            </CampaignLink>
            <p className="editorial-footer-founder"><strong>S. Thaddeus Connelly, DDS, MD, PhD, FACS</strong><span>Founder, OVN Nexus and Gengyve USA</span></p>
          </div>
          <nav aria-label="Footer clinical resources">
            <h2>Explore</h2>
            <ul>
              <li><Link href="/for-dentists">For Dentists</Link></li>
              <li><Link href="/for-dentists/guide">Team Discussion Guide</Link></li>
              <li><Link href="/science">Science</Link></li>
              <li><Link href="/education">Education</Link></li>
              <li><Link href="/for-hygienists">For Hygienists</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>
          <nav aria-label="Footer publications and community">
            <h2>Stay curious</h2>
            <ul>
              <li><Link href="/blog">The Bulletin</Link></li>
              <li><CampaignLink href="https://letters.ovnnexus.com/" placement="footer-ledger" target="_blank" rel="noopener noreferrer">The Practice Ledger <ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></CampaignLink></li>
              <li><Link href="/hygienists-first">1840: Hygienists First</Link></li>
              <li><Link href="/#letters">Subscribe to the letters</Link></li>
              <li><a href="https://www.youtube.com/channel/UC3thFE5bh0MLD2ywJ1KQ-rg">Watch on YouTube <ArrowUpRight size={12} aria-hidden="true" /></a></li>
            </ul>
          </nav>
          <nav aria-label="Footer account and policies">
            <h2>Your account</h2>
            <ul>
              <li><Link href="/signup">Sign up</Link></li>
              <li><Link href="/login">Sign in</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </nav>
        </div>
        <div className="editorial-footer-bottom">
          <p>© {new Date().getFullYear()} OVN Nexus. All rights reserved.</p>
          <p>Content on this platform is for professional education. It does not constitute medical advice and does not establish a causal relationship between periodontal disease and any systemic condition.</p>
        </div>
      </div>
    </footer>
  );
}
