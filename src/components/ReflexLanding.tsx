"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroPhoneDemo } from "./HeroPhoneDemo";
import { ReflexLogo } from "./ReflexLogo";
import { ModelLogo } from "./ModelLogos";

const MODELS = [
  "Muse AI",
  "OpenAI",
  "Anthropic",
  "Gemini",
  "OpenRouter",
  "Ollama",
  "vLLM",
];

const HOW_STEPS = [
  {
    num: "01",
    title: "Working Mode (Ironman Mode)",
    img: "/assets/pillar-ironman.jpg",
    desc: "Full Skydive-style hands-free control. Say what you want and Reflex taps, types, scrolls, and completes multi-step tasks across your apps.",
    bullets: [
      "Taps buttons and fills forms automatically",
      "Same action power as OpenAI Skydive",
      "Pauses before anything you can’t undo",
    ],
  },
  {
    num: "02",
    title: "Muse Mode",
    img: "/assets/pillar-muse.jpg",
    desc: "Completely bound with Muse AI’s mind and knowledge. Generates live tough questions and instant answers while you study.",
    bullets: [
      "Live tough Q&A tailored to what you’re reading",
      "Built for students & curious enthusiasts",
      "Smarter multi-step reasoning on hard topics",
    ],
  },
  {
    num: "03",
    title: "4-Panel Instant Output",
    img: "/assets/pillar-4panel.jpg",
    desc: "Opens 4 live panels at once so you never wait: Instant Answer, Tough Study Q&A, Deep Web Research, and Screen Action.",
    bullets: [
      "Zero-lag instant results in 4 tabs",
      "Compare answer, quiz, and sources side-by-side",
      "One tap to switch or expand any panel",
    ],
  },
  {
    num: "04",
    title: "Built-in Privacy Mode",
    img: "/assets/pillar-privacy.jpg",
    desc: "Toggle Privacy Mode anytime. Keeps sensitive screens, study notes, and personal queries locked down with on-device safety rules.",
    bullets: [
      "Built-in Privacy Mode switch",
      "Confirmation gates before sending or paying",
      "Local rules stay on your device",
    ],
  },
];

const COMPANION_STATES = [
  {
    id: "ironman",
    name: "Ironman Mode",
    color: "#ff6233",
    sub: "Working mode — acting across your apps",
    caption: "Tapping, typing, and navigating screens hands-free like Skydive.",
  },
  {
    id: "muse",
    name: "Muse Mode",
    color: "#1e5ea7",
    sub: "Muse AI active — live tough Q&A & study",
    caption: "Generating hard practice questions and instant explanations as you study.",
  },
  {
    id: "panels",
    name: "4-Panel Output",
    color: "#ff8f61",
    sub: "All 4 result tabs populated instantly",
    caption: "Answer, Tough Q&A, Internet Research, and Action ready side-by-side.",
  },
  {
    id: "privacy",
    name: "Privacy Mode",
    color: "#1fa971",
    sub: "Shielded — zero-trace local protection",
    caption: "Built-in Privacy Mode active for private study and sensitive apps.",
  },
  {
    id: "paused",
    name: "Paused",
    color: "#f2a600",
    sub: "Amber and still. You’re in charge",
    caption: "Waiting for your confirmation before sending or submitting.",
  },
  {
    id: "research",
    name: "Deep Research",
    color: "#7c3aed",
    sub: "Scanning the whole internet in seconds",
    caption: "Finding even tiny village cricket tournament scores and niche facts.",
  },
];

const USE_CASES = [
  {
    id: "study",
    title: "Live tough Q&A while studying",
    desc: "In Muse Mode, Reflex watches what you study and fires live tough questions + instant answers to test your mastery.",
    voice: "“Quiz me with 3 tough exam questions on what’s on my screen right now.”",
    app: "Muse Mode · 4-Panel Study Output",
    heading: "3 Tough Questions Generated Instantly",
    img: "/assets/flow-gen-5.webp",
    logs: [
      "Panel 1 (Answer): Core mechanism summarized in 4 bullet points",
      "Panel 2 (Tough Q&A): Generated 3 high-difficulty viva/exam questions + solutions",
      "Panel 3 (Research): Cross-checked latest 2026 textbook & paper references",
    ],
  },
  {
    id: "village",
    title: "All-over-internet hyper-local research",
    desc: "From global papers to a tiny village cricket match tournament result — Reflex digs across the web and returns instant facts.",
    voice: "“Find yesterday’s Rampur village cricket tournament final result.”",
    app: "Muse AI · Deep Web Research",
    heading: "Rampur Village Cricket Final — Result Found",
    img: "/assets/flow-gen-3.webp",
    logs: [
      "Panel 1 (Instant): Rampur XI won by 14 runs (128/6 in 12 overs)",
      "Panel 2 (Match Details): Man of the Match: A. Verma (54* off 26 balls)",
      "Panel 3 (Sources): Pulled from local tournament board & community updates",
    ],
  },
  {
    id: "ironman-email",
    title: "Ironman Mode: automate any app",
    desc: "Same hands-free power as Skydive. Reply to emails, fill forms, and navigate apps by voice — pausing before send.",
    voice: "“Open Gmail, reply to Grace and say Thursday at 15:30 works.”",
    app: "Working Mode (Ironman Mode) · Gmail",
    heading: "Draft ready for Grace Mwangi",
    img: "/assets/flow-hero-2.webp",
    logs: [
      "1. Opened Gmail and located thread “Your next session”",
      "2. Typed confirmation for Thursday 15:30",
      "3. Paused on Send — waiting for your tap or “Yes, send it”",
    ],
  },
  {
    id: "privacy-mode",
    title: "Study & browse in Privacy Mode",
    desc: "Flip on built-in Privacy Mode when working with personal notes, exams, or sensitive screens.",
    voice: "“Turn on Privacy Mode and summarize these private notes.”",
    app: "Privacy Mode · On-Device",
    heading: "Privacy Lock Active",
    img: "/assets/flow-fresh-1.webp",
    logs: [
      "1. Built-in Privacy Mode enabled (no history saved)",
      "2. Processed study notes cleanly in 4-panel view",
      "3. Zero external tracking or background logging",
    ],
  },
];

const FAQS = [
  {
    q: "What is the difference between Working Mode (Ironman Mode) and Muse Mode?",
    a: "Working Mode (Ironman Mode) is your hands-free action agent — just like Skydive, it taps, types, scrolls, and gets work done inside your apps. Muse Mode taps directly into Muse AI’s extreme knowledge for instant answers, live tough study Q&A, and deep internet research.",
  },
  {
    q: "How do the 4-panel output tabs work?",
    a: "Whenever you ask Reflex something, it opens 4 synchronized panels at once: Instant Answer, Live Tough Q&A, Deep Internet Research, and Screen Action — so students and enthusiasts get everything immediately without re-prompting.",
  },
  {
    q: "How smart is Reflex’s internet research?",
    a: "Reflex searches across the entire web in real time — from academic papers and coding docs to hyper-local facts like a tiny village cricket match tournament result.",
  },
  {
    q: "What does built-in Privacy Mode do?",
    a: "Built-in Privacy Mode keeps your sessions private, lets you pause or block screen capture on sensitive apps, and runs confirmation gates locally before any irreversible action.",
  },
  {
    q: "How does Reflex compare to OpenAI Skydive?",
    a: "Reflex gives you the same screen-and-voice automation as Skydive for $0/month, plus Muse AI’s 4-panel instant output, live tough study Q&A, Ironman & Muse modes, and built-in Privacy Mode.",
  },
];

export function ReflexLanding() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeState, setActiveState] = useState(COMPANION_STATES[0]);
  const [activeUseCase, setActiveUseCase] = useState(USE_CASES[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <>
      <Navbar />

      <main>
        {/* 1. HERO */}
        <section className="hero" id="top" aria-labelledby="hero-title">
          <video
            src="/assets/flow-hero-video.mp4"
            poster="/assets/flow-hero-1.webp"
            autoPlay
            loop
            muted
            playsInline
            className="hero-bg-img"
            aria-hidden="true"
          />
          <div className="hero-inner">
            <div>
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden="true" />
                <span>Bound with Muse AI · Ironman Mode + Muse Mode</span>
              </div>
              <h1 className="hero-title" id="hero-title">
                Talk. <em>It thinks &amp; acts.</em>
              </h1>
              <p className="hero-sub">
                Same hands-free power as Skydive, bound with{" "}
                <strong>Muse AI</strong>. Switch between{" "}
                <strong>Working Mode (Ironman Mode)</strong> and{" "}
                <strong>Muse Mode</strong> for 4-panel instant outputs, live
                tough study Q&amp;A, built-in Privacy Mode, and all-over-internet
                research.
              </p>
              <div className="hero-ctas">
                <a href="#install" className="btn btn-primary">
                  Download Reflex
                </a>
                <a href="#compare" className="btn btn-ghost">
                  Compare with Skydive
                </a>
              </div>
              <div className="hero-meta">
                <span>4-Panel Instant Output</span>
                <span>·</span>
                <span>Built-in Privacy Mode</span>
                <span>·</span>
                <span>Best for Students &amp; Enthusiasts</span>
              </div>
            </div>

            <HeroPhoneDemo />
          </div>
        </section>

        {/* 1.5 DEMO VIDEO BELOW HERO */}
        <section
          className="fs fs-first demo-sec"
          id="demo-video"
          aria-labelledby="demo-title"
        >
          <div className="container">
            <div className="demo-head">
              <div>
                <p className="eyebrow">Live product demo</p>
                <h2 className="h2" id="demo-title">
                  See Reflex in action
                </h2>
              </div>
              <span
                style={{
                  font: "500 13px/1 var(--font-mono)",
                  color: "var(--muted)",
                }}
              >
                Ironman Mode · Muse Mode · 4-Panel Output
              </span>
            </div>

            <div className="demo-video-frame">
              <video
                src="/assets/reflex-demo-v3.mp4"
                poster="/assets/flow-hero-1.webp"
                controls
                playsInline
                preload="metadata"
                className="demo-video"
              />
            </div>
          </div>
        </section>

        {/* 1.6 VEO PROMO VIDEO */}
        <section
          className="fs demo-sec"
          id="promo-video"
          aria-labelledby="promo-title"
        >
          <div className="container">
            <div className="demo-head">
              <div>
                <p className="eyebrow">Official promo</p>
                <h2 className="h2" id="promo-title">
                  Muse Reflex promo
                </h2>
              </div>
              <span
                style={{
                  font: "500 13px/1 var(--font-mono)",
                  color: "var(--muted)",
                }}
              >
                Veo Promo · Hands-Free Android Agent
              </span>
            </div>

            <div className="demo-video-frame">
              <video
                src="/assets/muse-reflex-veo-promo.mp4"
                poster="/assets/flow-hero-1.webp"
                controls
                playsInline
                preload="metadata"
                className="demo-video"
              />
            </div>
          </div>
        </section>

        {/* 2. TRUST / MODELS */}
        <section
          className="fs trust"
          aria-labelledby="trust-title"
        >
          <div className="container trust-in">
            <h2 className="trust-title" id="trust-title">
              Powered by Muse AI &amp; works with the model you pick
            </h2>
            <div className="trust-logos">
              {MODELS.map((model) => (
                <span key={model} className="model-pill">
                  <ModelLogo name={model} />
                  {model}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. TWO MODES & 4-PANEL WORKFLOW */}
        <section className="fs how" id="how" aria-labelledby="how-title">
          <div className="container how-panel">
            <div className="how-head">
              <div>
                <p className="eyebrow">Two modes · 4-panel instant output</p>
                <h2 className="h2" id="how-title">
                  Ironman Mode for action. Muse Mode for genius.
                </h2>
                <p className="lead">
                  Reflex opens its 4-panel tab view to deliver instant answers,
                  live tough questions while you study, deep web research, and
                  hands-free app actions — all with Privacy Mode built in.
                </p>
              </div>
              <a href="#use-cases" className="btn btn-ghost">
                See live examples
              </a>
            </div>

            <div className="steps">
              {HOW_STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <div
                    key={step.num}
                    className={`step ${isActive ? "is-active" : ""}`}
                    onClick={() => setActiveStep(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveStep(idx);
                      }
                    }}
                  >
                    <div className="step-in">
                      <div>
                        <img
                          src={step.img}
                          alt={step.title}
                          className="step-img"
                          style={{ marginBottom: 16 }}
                        />
                        <span className="step-num">PILLAR {step.num}</span>
                        <h3 className="step-title">{step.title}</h3>
                        <p className="step-desc">{step.desc}</p>
                      </div>
                      <ul className="step-bullets">
                        {step.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. THE COMPANION */}
        <section
          className="fs drop"
          id="companion"
          aria-labelledby="drop-title"
        >
          <div className="container">
            <p className="eyebrow">The companion</p>
            <h2 className="h2" id="drop-title">
              Always know what mode it’s in
            </h2>
            <p className="lead">
              Your Reflex companion stays on screen and switches seamlessly
              between Ironman Mode, Muse Mode, 4-Panel Output, Deep Research,
              and Privacy Mode.
            </p>

            <div className="drop-grid">
              <div
                className="drop-stage"
                style={{
                  background:
                    "radial-gradient(circle at 50% 42%, #d8e9fe 0%, #edf5ff 48%, #f5f3ee 100%)",
                }}
              >
                <div className="drop-mascot-wrap">
                  <div
                    className="drop-ring"
                    style={{ borderColor: activeState.color }}
                    aria-hidden="true"
                  />
                  <img
                    src="/assets/reflex-logo.png"
                    alt="Reflex companion mascot"
                    style={{
                      width: 116,
                      height: 116,
                      borderRadius: "50%",
                      objectFit: "cover",
                      boxShadow: `0 12px 32px -6px ${activeState.color}66`,
                      border: `3px solid ${activeState.color}`,
                    }}
                  />
                </div>

                <div className="drop-state-pill">
                  <span
                    className="drop-state-dot"
                    style={{ background: activeState.color }}
                  />
                  <span>{activeState.name}</span>
                </div>

                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "var(--ink-2)",
                    maxWidth: "34ch",
                  }}
                >
                  {activeState.caption}
                </p>
              </div>

              <div className="drop-states-list">
                {COMPANION_STATES.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    className={`drop-state-btn ${
                      activeState.id === st.id ? "is-active" : ""
                    }`}
                    onClick={() => setActiveState(st)}
                  >
                    <div className="drop-state-name">
                      <span
                        className="drop-state-dot"
                        style={{ background: st.color }}
                      />
                      <span>{st.name}</span>
                    </div>
                    <div className="drop-state-sub">{st.sub}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. USE CASES */}
        <section className="fs uc" id="use-cases" aria-labelledby="uc-title">
          <div className="container">
            <p className="eyebrow">Use cases</p>
            <h2 className="h2" id="uc-title">
              Built for students, enthusiasts &amp; power users
            </h2>
            <p className="lead">
              Instant 4-panel output for live study Q&amp;A, hyper-local web
              research (even tiny village cricket match results), and
              Ironman-style automation.
            </p>

            <div className="uc-grid">
              <div className="uc-tabs">
                {USE_CASES.map((uc) => (
                  <button
                    key={uc.id}
                    type="button"
                    className={`uc-tab ${
                      activeUseCase.id === uc.id ? "is-active" : ""
                    }`}
                    onClick={() => setActiveUseCase(uc)}
                  >
                    <div className="uc-tab-title">{uc.title}</div>
                    <div className="uc-tab-desc">{uc.desc}</div>
                  </button>
                ))}
              </div>

              <div className="uc-preview">
                <div className="uc-voice-bar">
                  <span className="reflex-orb" aria-hidden="true" />
                  <span>{activeUseCase.voice}</span>
                </div>

                <div className="uc-screen-card">
                  <img
                    src={activeUseCase.img}
                    alt={activeUseCase.title}
                    className="uc-thumb"
                  />
                  <div>
                    <div className="uc-app-tag">{activeUseCase.app}</div>
                    <h3
                      style={{
                        margin: "8px 0 0",
                        fontSize: 22,
                        fontWeight: 500,
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {activeUseCase.heading}
                    </h3>
                  </div>

                  <div className="uc-action-log">
                    {activeUseCase.logs.map((line) => (
                      <div key={line} className="uc-log-item">
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. ACCESSIBILITY / STUDENTS & ENTHUSIASTS */}
        <section
          className="stories"
          id="accessibility"
          aria-labelledby="st-title"
        >
          <div className="st-head">
            <p className="eyebrow">Who it’s for</p>
            <h2 className="h2" id="st-title">
              Best for students, enthusiasts &amp; hands-free speed.
            </h2>
            <p className="lead" style={{ marginInline: "auto" }}>
              Whether you’re preparing for tough exams in Muse Mode, researching
              hyper-local facts across the internet, or automating apps in
              Ironman Mode — Reflex gives instant output while keeping Privacy
              Mode on.
            </p>
          </div>

          <div className="st-grid">
            <article className="st-card">
              <img
                src="/assets/flow-gen-4.webp"
                alt="Student studying with Reflex 4-panel Muse AI output"
                className="st-card-img"
              />
              <div>
                <h3>Live tough Q&amp;A while you study</h3>
                <p>
                  Muse AI reads what you’re studying and creates tough,
                  exam-grade questions and instant answers in real time so you
                  actually master the material.
                </p>
              </div>
              <div className="st-chips">
                <span className="st-chip">Muse Mode</span>
                <span className="st-chip">4-Panel Output</span>
              </div>
            </article>

            <article className="st-card">
              <img
                src="/assets/flow-gen-2.webp"
                alt="Village cricket tournament researched across the internet"
                className="st-card-img"
              />
              <div>
                <h3>All-over-internet hyper-local research</h3>
                <p>
                  Need a research paper or a tiny village cricket match
                  tournament result? Reflex searches everywhere and delivers
                  structured facts in seconds.
                </p>
              </div>
              <div className="st-chips">
                <span className="st-chip">Instant Research</span>
                <span className="st-chip">Smarter Answers</span>
              </div>
            </article>

            <article className="st-card">
              <img
                src="/assets/flow-gen-1.webp"
                alt="Hands-free Ironman Mode with built-in Privacy Mode"
                className="st-card-img"
              />
              <div>
                <h3>Ironman Mode with Privacy built in</h3>
                <p>
                  Automate emails, forms, and workflows just like Skydive —
                  with built-in Privacy Mode and on-device confirmation before
                  anything is sent.
                </p>
              </div>
              <div className="st-chips">
                <span className="st-chip">Ironman Mode</span>
                <span className="st-chip">Privacy Mode</span>
              </div>
            </article>
          </div>
        </section>

        {/* 7. COMPARE WITH SKYDIVE */}
        <section
          className="fs fs-first"
          id="compare"
          aria-labelledby="cmp-title"
        >
          <div className="container">
            <p className="eyebrow">Compare</p>
            <h2 className="h2" id="cmp-title">
              Reflex or OpenAI Skydive?
            </h2>
            <p className="lead">
              Both let you talk and automate your apps. Reflex adds Muse AI’s
              mind, 4-panel instant output, live tough study Q&amp;A, and
              built-in Privacy Mode — at $0/month.
            </p>

            <div className="cmp-wrap">
              <div className="cmp-bars">
                <div
                  style={{
                    font: "600 13px/1.3 var(--font-mono)",
                    color: "var(--muted)",
                    marginBottom: 18,
                    textTransform: "uppercase",
                  }}
                >
                  Monthly plan you need before you start (USD / month)
                </div>

                <div className="cmp-bar-row">
                  <div className="cmp-bar-label">
                    <span>Reflex (with Muse AI)</span>
                    <strong style={{ color: "var(--ok-text)" }}>$0</strong>
                  </div>
                  <div className="cmp-bar-track">
                    <div className="cmp-bar-fill is-reflex" />
                  </div>
                </div>

                <div className="cmp-bar-row">
                  <div className="cmp-bar-label">
                    <span>Skydive · Pro 100</span>
                    <span>$100</span>
                  </div>
                  <div className="cmp-bar-track">
                    <div className="cmp-bar-fill" style={{ width: "22%" }} />
                  </div>
                </div>

                <div className="cmp-bar-row">
                  <div className="cmp-bar-label">
                    <span>Skydive · Pro 200</span>
                    <span>$200</span>
                  </div>
                  <div className="cmp-bar-track">
                    <div className="cmp-bar-fill" style={{ width: "44%" }} />
                  </div>
                </div>

                <div className="cmp-bar-row">
                  <div className="cmp-bar-label">
                    <span>Skydive · Pro 500</span>
                    <span>$500</span>
                  </div>
                  <div className="cmp-bar-track">
                    <div className="cmp-bar-fill" style={{ width: "100%" }} />
                  </div>
                </div>

                <p
                  style={{
                    fontSize: 13.5,
                    color: "var(--muted)",
                    margin: "18px 0 0",
                    lineHeight: 1.5,
                  }}
                >
                  Skydive requires a $100–$500/mo plan. Reflex has no
                  subscription plan — and gives you Ironman Mode, Muse Mode, and
                  4-panel instant outputs out of the box.
                </p>
              </div>

              <table className="cmp-table">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <img
                          src="/assets/reflex-logo.png"
                          alt=""
                          width={16}
                          height={16}
                          style={{ borderRadius: "50%" }}
                        />
                        Reflex
                      </span>
                    </th>
                    <th>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                        <img
                          src="/assets/skydive-icon.webp"
                          alt=""
                          width={16}
                          height={16}
                          style={{ borderRadius: 4 }}
                        />
                        OpenAI Skydive
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Screen &amp; voice automation</td>
                    <td>Yes (Working / Ironman Mode)</td>
                    <td>Yes</td>
                  </tr>
                  <tr>
                    <td>Muse AI + Muse Mode</td>
                    <td>Yes (Extreme mind &amp; knowledge)</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td>4-Panel Instant Output</td>
                    <td>Yes (4 live tabs at once)</td>
                    <td>Single stream</td>
                  </tr>
                  <tr>
                    <td>Live Tough Study Q&amp;A</td>
                    <td>Yes (Built for students)</td>
                    <td>No</td>
                  </tr>
                  <tr>
                    <td>Built-in Privacy Mode</td>
                    <td>Yes (One-tap privacy lock)</td>
                    <td>Cloud-managed</td>
                  </tr>
                  <tr>
                    <td>Hyper-local web research</td>
                    <td>Yes (Even village cricket scores)</td>
                    <td>Standard search</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 8. OPEN SOURCE */}
        <section
          className="fs os"
          id="open-source"
          aria-labelledby="os-title"
        >
          <div className="container">
            <p className="eyebrow">Open &amp; transparent</p>
            <h2 className="h2" id="os-title">
              Built in the open, powered by Muse AI
            </h2>
            <p className="lead">
              Read every line, customize your workflows, and keep Privacy Mode
              under your control on your own device.
            </p>

            <div className="os-card">
              <div>
                <div className="os-repo">Rafiul0008 / muse-reflex</div>
                <p style={{ margin: 0, color: "var(--ink-2)", lineHeight: 1.55 }}>
                  The #1 Skydive &amp; Freefall alternative for Android, bound
                  with Muse AI. Ironman Mode + Muse Mode, 4-panel instant
                  output, live tough study Q&amp;A, and built-in Privacy Mode.
                </p>
                <div className="os-tags">
                  <span className="os-tag">skydive-alternative</span>
                  <span className="os-tag">freefall-alternative</span>
                  <span className="os-tag">muse-ai</span>
                  <span className="os-tag">ironman-mode</span>
                  <span className="os-tag">privacy-mode</span>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <a
                  href="https://github.com/Rafiul0008/muse-reflex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  View on GitHub
                </a>
                <a
                  href="https://github.com/Rafiul0008/muse-reflex/releases/latest/download/Muse-Reflex.apk"
                  className="btn btn-ghost"
                >
                  Download Muse-Reflex.apk
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 9. FAQ */}
        <section className="fs" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <p className="eyebrow">FAQ</p>
            <h2 className="h2" id="faq-title">
              Questions, answered
            </h2>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className="faq-q"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <span style={{ fontFamily: "var(--font-mono)" }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && <div className="faq-a">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 10. INSTALL CTA */}
        <section
          className="fs fs-cta"
          id="install"
          aria-labelledby="final-title"
        >
          <div className="container">
            <p className="eyebrow">Get started</p>
            <h2 className="h2" id="final-title">
              Ironman Mode + Muse AI. Free.
            </h2>
            <p className="lead">
              Install Reflex, switch between Working Mode and Muse Mode, and get
              4-panel instant results.
            </p>

            <div className="install-grid">
              <div className="install-box">
                <h3 style={{ margin: "0 0 8px", fontSize: 20 }}>
                  Direct APK Install
                </h3>
                <p
                  style={{
                    margin: "0 0 18px",
                    fontSize: 14.5,
                    color: "var(--ink-2)",
                    lineHeight: 1.5,
                  }}
                >
                  Includes Ironman Mode, Muse Mode, 4-panel instant output, and
                  built-in Privacy Mode.
                </p>
                <a
                  href="https://github.com/Rafiul0008/muse-reflex/releases/latest/download/Muse-Reflex.apk"
                  className="btn btn-accent"
                >
                  Download Muse-Reflex.apk
                </a>
              </div>

              <div className="install-box">
                <h3 style={{ margin: "0 0 8px", fontSize: 20 }}>
                  One line via ADB / Termux
                </h3>
                <div className="code-line">
                  <code>adb install -r Reflex-latest.apk</code>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() =>
                      handleCopy("adb", "adb install -r Reflex-latest.apk")
                    }
                  >
                    {copiedKey === "adb" ? "Copied" : "Copy"}
                  </button>
                </div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13,
                    color: "var(--muted)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  Verifies SHA-256 checksum before installing.
                </p>
              </div>
            </div>

            <div className="coming-soon-bar">
              <div>
                <div
                  style={{
                    font: "600 12px/1 var(--font-mono)",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "var(--accent-text)",
                    marginBottom: 6,
                  }}
                >
                  Desktop Editions
                </div>
                <div style={{ fontSize: 16, fontWeight: 500, color: "var(--ink)" }}>
                  Coming soon on Mac, Windows &amp; Linux
                </div>
              </div>

              <div className="coming-soon-platforms">
                <span className="platform-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3Z" />
                  </svg>
                  <span>Mac</span>
                  <span className="platform-badge">Soon</span>
                </span>

                <span className="platform-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.25L21 2.8v8.7h-9.5V4.25ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21v8.7l-9.5-1.45V12.5Z" />
                  </svg>
                  <span>Windows</span>
                  <span className="platform-badge">Soon</span>
                </span>

                <span className="platform-pill">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2c-2.2 0-3.6 1.7-3.6 4.1 0 1.1.3 2.1.6 2.8-.9 1.3-2.3 3.5-2.3 5.8 0 1.4.4 2.5 1.1 3.3-.6.3-1.3.7-1.3 1.4 0 .7.8 1.1 2.1 1.1.8 0 1.5-.2 2-.4.5.2.9.4 1.4.4s.9-.2 1.4-.4c.5.2 1.2.4 2 .4 1.3 0 2.1-.4 2.1-1.1 0-.7-.7-1.1-1.3-1.4.7-.8 1.1-1.9 1.1-3.3 0-2.3-1.4-4.5-2.3-5.8.3-.7.6-1.7.6-2.8C15.6 3.7 14.2 2 12 2Zm-1.4 3.4c.3 0 .6.4.6.8s-.3.8-.6.8-.6-.4-.6-.8.3-.8.6-.8Zm2.8 0c.3 0 .6.4.6.8s-.3.8-.6.8-.6-.4-.6-.8.3-.8.6-.8Zm-1.4 2c.7 0 1.3.4 1.3.8 0 .5-.6.9-1.3.9s-1.3-.4-1.3-.9c0-.4.6-.8 1.3-.8Zm0 3c1.8 0 3.2 1.9 3.2 4.3 0 1.8-.9 3.3-3.2 3.3s-3.2-1.5-3.2-3.3c0-2.4 1.4-4.3 3.2-4.3Z" />
                  </svg>
                  <span>Linux</span>
                  <span className="platform-badge">Soon</span>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 11. FOOTER */}
      <footer className="foot">
        <div className="foot-card">
          <div className="foot-top">
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  marginBottom: 16,
                }}
              >
                <ReflexLogo size={28} />
                <span style={{ fontSize: 20, fontWeight: 600 }}>Reflex</span>
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 24,
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                }}
              >
                Talk. It thinks &amp; acts.
              </p>
              <p
                style={{
                  margin: "8px 0 0",
                  fontSize: 14,
                  color: "var(--night-ink-2)",
                }}
              >
                Bound with Muse AI · Ironman Mode &amp; Muse Mode.
              </p>
            </div>

            <div className="foot-cols">
              <nav className="foot-col" aria-label="Product">
                <h4>Product</h4>
                <ul>
                  <li>
                    <a href="#how">Modes</a>
                  </li>
                  <li>
                    <a href="#companion">The companion</a>
                  </li>
                  <li>
                    <a href="#use-cases">Use cases</a>
                  </li>
                  <li>
                    <a href="#accessibility">For Students</a>
                  </li>
                  <li>
                    <a href="#compare">vs Skydive</a>
                  </li>
                  <li>
                    <a href="#faq">FAQ</a>
                  </li>
                </ul>
              </nav>

              <nav className="foot-col" aria-label="Guides">
                <h4>Guides</h4>
                <ul>
                  <li>
                    <a href="#compare">Skydive Comparison</a>
                  </li>
                  <li>
                    <a href="#top">4-Panel Output</a>
                  </li>
                  <li>
                    <a href="#use-cases">Live Study Q&amp;A</a>
                  </li>
                </ul>
              </nav>

              <nav className="foot-col" aria-label="Project">
                <h4>Project</h4>
                <ul>
                  <li>
                    <a href="#open-source">Muse AI</a>
                  </li>
                  <li>
                    <a href="#how">Ironman Mode</a>
                  </li>
                  <li>
                    <a href="#faq">Privacy Mode</a>
                  </li>
                </ul>
              </nav>

              <nav className="foot-col" aria-label="Community">
                <h4>Community</h4>
                <ul>
                  <li>
                    <a href="#accessibility">Students &amp; Enthusiasts</a>
                  </li>
                  <li>
                    <a href="#install">Get Reflex</a>
                  </li>
                  <li>
                    <a href="mailto:ashique25032000@gmail.com">ashique25032000@gmail.com</a>
                  </li>
                  <li>
                    <a href="#open-source">License (MIT)</a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>

            <div className="foot-bottom">
            <span>Reflex × Muse AI · Android 11+ · Contact: <a href="mailto:ashique25032000@gmail.com" style={{ color: "#fff", textDecoration: "underline" }}>ashique25032000@gmail.com</a></span>
            <span>Ironman Mode · Muse Mode · 4-Panel Output · Privacy Mode</span>
          </div>
        </div>
      </footer>
    </>
  );
}
