"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Activity, Brain, Heart, ArrowUpRight } from "lucide-react";
import { evidence } from "@/lib/clinical-evidence";
import styles from "./evidence-explorer.module.css";

const icons = [Heart, Activity, Brain];
const pathways = [
  "M300 0 V12 Q300 24 288 24 H120 Q100 24 100 44 V62",
  "M300 0 V62",
  "M300 0 V12 Q300 24 312 24 H480 Q500 24 500 44 V62",
];

export function EvidenceExplorer() {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const detailId = `${id}-evidence-detail`;
  const headingId = `${id}-evidence-heading`;
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const item = evidence[selected];

  function navigatePathways(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        next = (index + 1) % evidence.length;
        break;
      case "ArrowLeft":
      case "ArrowUp":
        next = (index - 1 + evidence.length) % evidence.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = evidence.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <div className={`evidence-explorer ${styles.explorer}`}>
      <div className={`evidence-map ${styles.map}`}>
        <div className="map-topline"><span className="clinical-eyebrow">The connection, in context</span><span className="map-key"><i aria-hidden="true" /> Explore a pathway</span></div>
        <div className="map-origin"><span key={item.id} className={`origin-orbit ${styles.orbit}`} aria-hidden="true"><i /><i /><i /><i /><i /></span><strong>The oral environment</strong><span>Inflammation · microbial signals · host response</span></div>
        <div className={`map-branches ${styles.branches}`} aria-hidden="true">
          <svg viewBox="0 0 600 62" preserveAspectRatio="none" focusable="false">
            {pathways.map((path, index) => <path key={index} d={path} className={styles.inactivePath} />)}
            <path key={item.id} d={pathways[selected]} pathLength="1" className={styles.activePath} />
            <circle key={`${item.id}-node`} cx={100 + selected * 200} cy="60" r="3" className={styles.activeNode} />
          </svg>
        </div>
        <div className={`map-options ${styles.options}`} role="group" aria-label="Explore the evidence">
          {evidence.map((entry, index) => {
            const Icon = icons[index];
            return (
              <button
                type="button"
                key={entry.id}
                ref={button => { buttons.current[index] = button; }}
                aria-pressed={selected === index}
                aria-controls={detailId}
                onClick={() => setSelected(index)}
                onKeyDown={event => navigatePathways(event, index)}
              >
                <Icon size={26} aria-hidden="true" />
                <strong>{entry.short}</strong>
                <span>{index === 2 ? "Preclinical" : "Human studies"}</span>
              </button>
            );
          })}
        </div>
        <p className="map-caption">A map of research questions. Connecting lines do not establish causation.</p>
      </div>
      <div className={`evidence-detail ${styles.detail}`} id={detailId} role="region" aria-labelledby={headingId} aria-live="polite" aria-atomic="true">
        <div key={item.id} className={styles.content}>
          <div className={styles.detailTopline}><span className="clinical-eyebrow">{item.number} / {item.tier}</span><span className={styles.progress} aria-hidden="true">{evidence.map((entry, index) => <i key={entry.id} data-active={index === selected} />)}</span></div>
          <h3 id={headingId}>{item.headline}</h3>
          <p>{item.finding}</p>
          <div className="evidence-limit"><strong>What it does not tell us</strong><p>{item.limit}</p></div>
          <div className="evidence-sources">{item.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>)}</div>
        </div>
      </div>
    </div>
  );
}
