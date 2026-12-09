"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Activity, ArrowUpRight, Brain, Heart, Pause, Play } from "lucide-react";
import styles from "./signal-observatory.module.css";

const connections = [
  { name: "Vascular", label: "Human association + clinical trial", path: "M300 196 C357 125 383 102 460 108", x: 476, y: 108, Icon: Heart },
  { name: "Metabolic", label: "Systematic review of clinical trials", path: "M322 265 C380 265 408 265 460 265", x: 476, y: 265, Icon: Activity },
  { name: "Neural", label: "Animal and cell models", path: "M300 334 C357 404 383 428 460 422", x: 476, y: 422, Icon: Brain },
];

// Fixed coordinates keep the server and client render identical.
const cells = [
  [184, 207, -32, 1], [239, 193, 32, .65], [266, 245, 48, .9],
  [204, 275, -22, 1.1], [165, 251, 16, .55], [240, 307, 29, .7],
  [172, 306, -30, .55], [225, 239, 70, .5],
];

export function SignalObservatory() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const figure = useRef<HTMLElement>(null);
  const id = useId().replace(/:/g, "");
  const current = connections[selected];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    const element = figure.current;
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting), { threshold: .1 },
    );
    if (element) observer?.observe(element);
    const updateVisibility = () => {
      if (document.hidden) setVisible(false);
      else if (element) {
        const bounds = element.getBoundingClientRect();
        setVisible(bounds.bottom > 0 && bounds.top < window.innerHeight);
      }
    };
    if (!observer) updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", updatePreference);
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  return (
    <figure ref={figure} className={styles.observatory} data-moving={visible && !paused && !reducedMotion} data-paused={paused} aria-label="An interactive map of oral-systemic research">
      <div className={styles.topline}>
        <span><i aria-hidden="true" /> The connected body</span>
        <span>Research atlas / 01</span>
      </div>
      <div className={styles.artwork}>
        <svg viewBox="0 0 600 530" role="img" aria-labelledby={`${id}-title ${id}-description`}>
          <title id={`${id}-title`}>The oral environment and three areas of research</title>
          <desc id={`${id}-description`}>A layered illustration of the oral environment connects to vascular, metabolic, and neural research. The {current.name.toLowerCase()} connection is selected. These connections represent research questions, not established causation.</desc>
          <defs>
            <radialGradient id={`${id}-halo`}><stop stopColor="#d7ba91" stopOpacity=".18" /><stop offset="1" stopColor="#d7ba91" stopOpacity="0" /></radialGradient>
            <radialGradient id={`${id}-sphere`} cx="30%" cy="22%" r="85%"><stop stopColor="#6b8975" stopOpacity=".55" /><stop offset=".6" stopColor="#294c48" stopOpacity=".8" /><stop offset="1" stopColor="#102b2c" /></radialGradient>
            <linearGradient id={`${id}-rim`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4d1a1" /><stop offset=".5" stopColor="#6f917e" stopOpacity=".3" /><stop offset="1" stopColor="#dfac7f" /></linearGradient>
            <linearGradient id={`${id}-cell`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffdab8" /><stop offset=".48" stopColor="#dfa681" /><stop offset="1" stopColor="#9e684c" /></linearGradient>
            <pattern id={`${id}-grid`} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#abc5b2" opacity=".2" /></pattern>
          </defs>
          <rect width="600" height="530" fill={`url(#${id}-grid)`} />
          <circle cx="220" cy="265" r="225" fill={`url(#${id}-halo)`} />
          <g className={styles.coordinates} fill="none" stroke="#8ba795" strokeWidth=".7">
            <path d="M22 35 H42 M32 25 V45 M558 35 H578 M568 25 V45 M22 490 H42 M32 480 V500 M558 490 H578 M568 480 V500" />
            <path d="M218 82 V111 M218 418 V447 M36 265 H64" opacity=".5" />
          </g>
          <g className={styles.connections}>
            {connections.map((connection, index) => (
              <path key={connection.name} d={connection.path} className={selected === index ? styles.connectionActive : styles.connection} />
            ))}
          </g>
          <g className={styles.sphereEntrance}>
            <circle cx="218" cy="265" r="153" fill="none" stroke="#9ab19b" strokeWidth=".6" opacity=".25" />
            <g className={styles.orbit}>
              <ellipse cx="218" cy="265" rx="170" ry="89" transform="rotate(-36 218 265)" fill="none" stroke={`url(#${id}-rim)`} strokeWidth=".8" opacity=".65" />
              <ellipse cx="218" cy="265" rx="130" ry="158" transform="rotate(-36 218 265)" fill="none" stroke="#8ba897" strokeWidth=".5" opacity=".4" />
              <circle cx="82" cy="345" r="3" fill="#e7c39b" />
              <circle cx="355" cy="185" r="2" fill="#b9cbb4" />
            </g>
            <g className={styles.ticks}>
              {Array.from({ length: 60 }, (_, index) => <line key={index} x1="218" y1="119" x2="218" y2={index % 5 === 0 ? 126 : 122} transform={`rotate(${index * 6} 218 265)`} stroke="#b2bda1" strokeWidth={index % 5 === 0 ? 1 : .6} opacity={index % 5 === 0 ? .6 : .2} />)}
            </g>
            <circle cx="218" cy="265" r="105" fill={`url(#${id}-sphere)`} stroke={`url(#${id}-rim)`} strokeWidth="1.2" />
            <ellipse cx="218" cy="265" rx="100" ry="43" transform="rotate(-32 218 265)" fill="none" stroke="#c5d0ad" strokeWidth=".5" opacity=".25" />
            <ellipse cx="218" cy="265" rx="56" ry="103" transform="rotate(-32 218 265)" fill="none" stroke="#c5d0ad" strokeWidth=".5" opacity=".2" />
            <path d="M135 237 C168 170 240 166 286 214" fill="none" stroke="#e3c49c" strokeWidth=".7" opacity=".45" />
            <g className={styles.microbes}>
              {cells.map(([x, y, rotation, scale], index) => (
                <g key={index} transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
                  <rect x="-10" y="-19" width="20" height="38" rx="10" fill={`url(#${id}-cell)`} />
                  <path d="M-5 -11 V6" fill="none" stroke="#ffe2bd" strokeWidth="1.2" strokeLinecap="round" opacity=".7" />
                  <path d="M-9 -10 l-5 -3 M-10 1 l-5 2 M9 7 l5 3 M8 -7 l5 -2" stroke="#e5b68b" strokeWidth=".8" opacity=".7" />
                </g>
              ))}
              <g fill="#e7c39b"><circle cx="258" cy="280" r="3" /><circle cx="193" cy="241" r="2.5" /><circle cx="215" cy="325" r="2" /><circle cx="275" cy="221" r="2" /><circle cx="151" cy="277" r="2" /></g>
            </g>
          </g>
          <g className={styles.nodes}>
            {connections.map(({ name, x, y, Icon }, index) => (
              <g key={name} className={selected === index ? styles.nodeActive : styles.node}>
                <circle cx={x} cy={y} r="32" className={styles.nodeHalo} />
                <circle cx={x} cy={y} r="23" className={styles.nodeDisc} />
                <Icon x={x - 11} y={y - 11} width={22} height={22} strokeWidth={1.2} aria-hidden="true" />
                <text x={x} y={y + 48} textAnchor="middle">{name.toUpperCase()}</text>
                <text x={x} y={y + 65} textAnchor="middle" className={styles.nodeTier}>{index === 2 ? "PRECLINICAL" : "HUMAN STUDIES"}</text>
              </g>
            ))}
          </g>
          <g className={styles.originLabel} textAnchor="middle"><text x="218" y="459">THE ORAL ENVIRONMENT</text><text x="218" y="478" className={styles.originSubLabel}>A small world. A wider context.</text></g>
        </svg>
        {!reducedMotion && <button type="button" className={styles.pause} onClick={() => setPaused(!paused)} aria-label={paused ? "Play diagram animation" : "Pause diagram animation"}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}</button>}
      </div>
      <div className={styles.selectors} aria-label="Highlight a research connection">
        {connections.map((connection, index) => <button type="button" key={connection.name} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className={styles.index}>0{index + 1}</span>{connection.name}<span className={styles.selectionMark} aria-hidden="true" /></button>)}
      </div>
      <figcaption className={styles.caption}>
        <div><span className={styles.evidenceLabel} aria-live="polite">{current.label}</span><span className={styles.qualifier}>Research connections, not proven causation.</span></div>
        <a href="#evidence" aria-label="Explore the evidence behind these connections"><ArrowUpRight size={20} aria-hidden="true" /></a>
      </figcaption>
    </figure>
  );
}
