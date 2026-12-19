"use client";

import { useState } from "react";

type Mode = "ironman" | "muse";

const PANELS = [
  {
    id: 0,
    label: "1 · Answer",
    title: "Instant Muse AI Output",
    badge: "0.4s · Muse AI",
    body: "Full automation sequence engaged — explains & acts across your phone in one voice command.",
  },
  {
    id: 1,
    label: "2 · Tough Q&A",
    title: "Live Study Challenge",
    badge: "Tough Q&A",
    body: "Q: Why does sympathetic activation raise pulse pressure? A: Higher stroke volume widens the gap.",
  },
  {
    id: 2,
    label: "3 · Research",
    title: "All-Over Internet Search",
    badge: "Hyper-local",
    body: "Rampur Village Cricket Final: Rampur XI won by 14 runs (128/6 in 12 overs).",
  },
  {
    id: 3,
    label: "4 · Action",
    title: "Working Mode (Ironman)",
    badge: "Auto-tap",
    body: "Opened Notes, pasted summary, and paused before sending your group message.",
  },
];

export function HeroPhoneDemo() {
  const [mode, setMode] = useState<Mode>("ironman");
  const [privacy, setPrivacy] = useState(true);
  const [activePanel, setActivePanel] = useState(0);

  const panel = PANELS[activePanel];

  return (
    <div className="phone-stage">
      <div className="phone-frame" aria-label="Interactive Reflex mobile frame">
        <div
          className="phone-screen"
          style={{
            background: "#0b1322",
            position: "relative",
          }}
        >
          {/* Full-bleed Google Flow 9:16 visual inside the mobile frame */}
          <img
            src={
              mode === "ironman"
                ? "/assets/flow-ironman-1.webp"
                : "/assets/flow-ironman-2.webp"
            }
            alt="Reflex Ironman Mode voice automation"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />

          {/* Subtle top & bottom gradient scrims so UI overlays stay crisp */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(7,26,49,0.72) 0%, rgba(7,26,49,0.08) 28%, rgba(7,26,49,0.18) 54%, rgba(7,26,49,0.92) 86%, rgba(7,26,49,0.98) 100%)",
            }}
          />

          {/* Top Bar */}
          <div style={{ position: "relative", zIndex: 2 }}>
            <div
              className="phone-statusbar"
              style={{
                background: "transparent",
                color: "#fcfbf8",
                borderBottom: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <span>9:41</span>
              <span
                className="phone-pill-cam"
                style={{ background: "#000" }}
                aria-hidden="true"
              />
              <span>{privacy ? "🔒 Privacy" : "5G · 94%"}</span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 6,
                padding: "8px 12px",
              }}
            >
              <div style={{ display: "flex", gap: 6 }}>
                <button
                  type="button"
                  onClick={() => setMode("ironman")}
                  style={{
                    padding: "5px 10px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.28)",
                    background:
                      mode === "ironman"
                        ? "var(--accent)"
                        : "rgba(7,26,49,0.65)",
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: "pointer",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  ⚡ Ironman
                </button>
                <button
                  type="button"
                  onClick={() => setMode("muse")}
                  style={{
                    padding: "5px 10px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,0.28)",
                    background:
                      mode === "muse" ? "#1e5ea7" : "rgba(7,26,49,0.65)",
                    color: "#fff",
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: "pointer",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  🧠 Muse
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPrivacy((p) => !p)}
                style={{
                  padding: "5px 9px",
                  borderRadius: 999,
                  border: "1px solid rgba(255,255,255,0.25)",
                  background: privacy
                    ? "rgba(31, 169, 113, 0.85)"
                    : "rgba(7,26,49,0.65)",
                  color: "#fff",
                  fontSize: 10.5,
                  fontWeight: 600,
                  cursor: "pointer",
                  backdropFilter: "blur(8px)",
                }}
              >
                {privacy ? "Privacy On" : "Standard"}
              </button>
            </div>
          </div>

          {/* Spacer pushing 4-panel glass overlay to bottom of phone */}
          <div style={{ flex: 1, minHeight: 190 }} />

          {/* Bottom 4-Panel Instant Output + Floating Reflex Pill */}
          <div
            style={{
              position: "relative",
              zIndex: 2,
              padding: "0 12px 12px",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
              }}
            >
              {PANELS.map((p) => {
                const isSel = activePanel === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePanel(p.id)}
                    style={{
                      textAlign: "left",
                      padding: "7px 9px",
                      borderRadius: 10,
                      border: "1px solid",
                      borderColor: isSel
                        ? "var(--accent)"
                        : "rgba(255,255,255,0.2)",
                      background: isSel
                        ? "var(--accent)"
                        : "rgba(7, 26, 49, 0.72)",
                      color: "#fff",
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: "pointer",
                      backdropFilter: "blur(10px)",
                    }}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                background: "rgba(252, 251, 248, 0.94)",
                backdropFilter: "blur(12px)",
                borderRadius: 14,
                padding: "10px 12px",
                color: "var(--ink)",
                boxShadow: "var(--sh-md)",
              }}
            >
              <div className="mail-row-top">
                <span className="mail-sender">{panel.title}</span>
                <span className="mail-time">{panel.badge}</span>
              </div>
              <div className="mail-snippet" style={{ color: "var(--ink-2)" }}>
                {panel.body}
              </div>
            </div>

            <div
              className="reflex-overlay-pill"
              style={{ margin: 0, border: "1px solid rgba(255,255,255,0.16)" }}
              role="button"
              tabIndex={0}
              onClick={() => setActivePanel((i) => (i + 1) % PANELS.length)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActivePanel((i) => (i + 1) % PANELS.length);
                }
              }}
              title="Tap to cycle 4-panel output"
            >
              <div className="reflex-overlay-left">
                <span className="reflex-orb" aria-hidden="true" />
                <span>
                  {mode === "ironman" ? "Ironman Mode" : "Muse Mode"} · Instant
                </span>
              </div>
              <span className="reflex-step-tag">Panel {activePanel + 1}/4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
