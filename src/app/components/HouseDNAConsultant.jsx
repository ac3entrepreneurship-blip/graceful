"use client";
import QuestionVisual from "./QuestionVisual";
import StyleVisual, { STYLE_OPTIONS } from "./StyleVisual";
import QuestionAtmosphere from "./QuestionAtmosphere";
import { useState } from "react";
import {
  Home,
  Users,
  PawPrint,
  PartyPopper,
  Laptop,
  Sparkles,
  DollarSign,
  Sofa,
  Sun,
  Layers,
  ArrowRight,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  Compass,
  Ruler,
  LampCeiling,
  RefreshCw,
} from "lucide-react";

  const TOKENS = {
    paper: "#F7F5F0",
    paperWarm: "#EFEBE3",
    card: "rgba(255, 255, 255, 0.72)",
    cardSolid: "#FCFBF8",
  
    ink: "#292722",
    inkSoft: "#777168",
    inkFaint: "#A9A297",
  
    line: "rgba(70, 62, 50, 0.13)",
    lineStrong: "rgba(70, 62, 50, 0.22)",
  
    gold: "#B49A6C",
    goldSoft: "#D8C8A8",
  
    sage: "#AAB3A0",
    sageSoft: "#DDE2D6",
  
    clay: "#C8A995",
    rose: "#D7C2B8",
  
    shadow: "0 18px 60px rgba(55, 45, 30, 0.08)",
  };

const QUESTIONS = [
  {
    key: "household",
    label: "Who lives here?",
    description:
      "Your space should support the people and routines that make it home.",
    icon: Users,
    options: ["Just me", "Partner or spouse", "Family with kids", "Multi-generational household"],
  },
  {
    key: "pets",
    label: "Any pets sharing the space?",
    description:
      "Furry friends or not, pets can bring a lot of personality to a space.",
    icon: PawPrint,
    options: ["No pets", "Dog(s)", "Cat(s)", "Both, or something more exotic"],
  },
  {
    key: "entertaining",
    label: "How often do you host people?",
    description:
      "Whether it's for dinner parties or just hanging out, your space should feel warm and inviting when guests are around.",
    icon: PartyPopper,
    options: ["Rarely", "A few times a year", "Monthly", "Weekly or more"],
  },
  {
    key: "wfh",
    label: "Working from home?",
    description:
      "Working from home can be a great way to balance work and life, but it's important to create a space that supports your productivity and comfort.",
    icon: Laptop,
    options: ["Never", "A couple days a week", "Full-time"],
  },
  {
    key: "maintenance",
    label: "Maintenance appetite?",
    description:
      "Maintaining a space can be a lot of work, but it's important to find a balance that works for you.",
    icon: Sparkles,
    options: ["Low — wipe and go", "Medium — I'll tidy up", "High — I enjoy upkeep"],
  },
  {
    key: "budget",
    label: "Budget for this project?",
    description:
      "Your budget will help us determine the best design solutions for your space.",
    icon: DollarSign,
    options: ["Starter ($)", "Mid-range ($$)", "Investment ($$$)"],
  },
  {
    key: "style",
    label: "Which style pulls you in most?",
    description:
      "Your style will help us determine the best design solutions for your space.",
    icon: Compass,
    options: ["Warm & traditional", "Clean & modern", "Eclectic & layered", "Minimal & calm"],
  },
];

const ROOMS = [
  { key: "living_room", label: "Living Room" },
  { key: "primary_bedroom", label: "Primary Bedroom" },
  { key: "kitchen", label: "Kitchen" },
  { key: "home_office", label: "Home Office" },
];

const CATEGORY_META = {
  traffic_flow: { label: "Traffic Flow", icon: Compass, color: TOKENS.blue },
  lighting: { label: "Lighting", icon: Sun, color: TOKENS.brass },
  scale: { label: "Scale & Proportion", icon: Ruler, color: TOKENS.sage },
  architecture: { label: "Architecture", icon: Home, color: TOKENS.blueSoft },
  lifestyle: { label: "Lifestyle Fit", icon: Layers, color: TOKENS.ink },
};

function StepDots({ total, current }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        flex: 1,
      }}
      aria-label={`Question ${current + 1} of ${total}`}
    >
      {Array.from({ length: total }).map((_, index) => {
        const isComplete = index < current;
        const isCurrent = index === current;

        return (
          <div
            key={index}
            style={{
              height: isCurrent ? "5px" : "4px",
              flex: isCurrent ? 1.7 : 1,
              maxWidth: isCurrent ? "46px" : "22px",
              borderRadius: "999px",
              background: isComplete
                ? TOKENS.gold
                : isCurrent
                ? TOKENS.ink
                : "rgba(41, 39, 34, 0.12)",
              opacity: isComplete || isCurrent ? 1 : 0.8,
              transition:
                "flex 350ms ease, background 350ms ease, opacity 350ms ease",
            }}
          />
        );
      })}
    </div>
  );
}

function StyleOptionButton({ label, description, styleKey, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left transition-all rounded-sm overflow-hidden"
      style={{
        border: `1px solid ${selected ? TOKENS.blue : TOKENS.line}`,
        background: selected ? TOKENS.card : TOKENS.card,
        color: TOKENS.ink,
        cursor: "pointer",
        boxShadow: selected ? "0 4px 16px rgba(45,42,38,0.12)" : "none",
      }}
    >
      <StyleVisual style={styleKey} />
      <div style={{ padding: "14px 16px 16px" }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: TOKENS.ink }}>{label}</div>
        <div style={{ fontSize: 12.5, color: TOKENS.inkSoft, marginTop: 4 }}>{description}</div>
        
      </div>
    </button>
  );
}

function OptionButton({ label, selected, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "16px",
        padding: "18px 20px",
        borderRadius: "18px",
        border: selected
          ? `1px solid ${TOKENS.gold}`
          : `1px solid ${TOKENS.line}`,
        background: selected
          ? "linear-gradient(135deg, rgba(216, 200, 168, 0.34), rgba(255, 255, 255, 0.72))"
          : "rgba(255, 255, 255, 0.54)",
        color: TOKENS.ink,
        textAlign: "left",
        cursor: "pointer",
        boxShadow: selected
          ? "0 8px 24px rgba(120, 95, 55, 0.10)"
          : "0 4px 16px rgba(55, 45, 30, 0.025)",
        transform: selected ? "translateY(-1px)" : "translateY(0)",
        transition:
          "background 220ms ease, border 220ms ease, box-shadow 220ms ease, transform 220ms ease",
        WebkitTapHighlightColor: "transparent",
      }}
      onMouseEnter={(event) => {
        if (!selected) {
          event.currentTarget.style.background =
            "rgba(255, 255, 255, 0.88)";
          event.currentTarget.style.borderColor = TOKENS.lineStrong;
          event.currentTarget.style.transform = "translateY(-1px)";
        }
      }}
      onMouseLeave={(event) => {
        if (!selected) {
          event.currentTarget.style.background =
            "rgba(255, 255, 255, 0.54)";
          event.currentTarget.style.borderColor = TOKENS.line;
          event.currentTarget.style.transform = "translateY(0)";
        }
      }}
    >
      <span
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          minWidth: 0,
        }}
      >
        <span
          style={{
            width: "10px",
            height: "10px",
            flexShrink: 0,
            borderRadius: "50%",
            border: selected
              ? `3px solid ${TOKENS.gold}`
              : `1px solid ${TOKENS.inkFaint}`,
            background: selected ? TOKENS.gold : "transparent",
            boxShadow: selected
              ? "0 0 0 4px rgba(180, 154, 108, 0.14)"
              : "none",
            transition:
              "background 220ms ease, border 220ms ease, box-shadow 220ms ease",
          }}
        />

        <span
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "15px",
            lineHeight: 1.45,
            fontWeight: selected ? 600 : 450,
            letterSpacing: "-0.01em",
          }}
        >
          {label}
        </span>
      </span>

      <span
        style={{
          width: "24px",
          height: "24px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: selected ? TOKENS.gold : "transparent",
          color: selected ? "#FFFFFF" : "transparent",
          fontSize: "13px",
          fontWeight: 700,
          transition: "all 220ms ease",
        }}
      >
        ✓
      </span>
    </button>
  );
}

export default function HouseDNAConsultant() {
  const [phase, setPhase] = useState("questions");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showReview, setShowReview] = useState(false);
  const [room, setRoom] = useState(null);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const currentQ = QUESTIONS[qIndex];
  const QuestionIcon = currentQ?.icon;

  function selectAnswer(value) {
    const next = { ...answers, [currentQ.key]: value };
    setAnswers(next);
    if (qIndex < QUESTIONS.length - 1) {
      setTimeout(() => setQIndex(qIndex + 1), 150);
    } else {
      setTimeout(() => setPhase("dna"), 150);
    }
  }

  function goBack() {
    if (phase === "dna") {
      setPhase("questions");
      return;
    }
    if (phase === "room") {
      setPhase("dna");
      return;
    }
    if (qIndex > 0) setQIndex(qIndex - 1);
  }

  async function runConsultation() {
    setPhase("loading");
    setErrorMsg("");
    const systemPrompt = `You are a senior residential interior designer with 20 years of experience, known for explaining the reasoning behind every decision rather than just describing looks. You think in terms of traffic flow, natural and artificial lighting, furniture scale relative to room proportions, and the home's architectural character. You never recommend something purely because it is trendy; every recommendation ties back to how the client actually lives.

Respond with ONLY a raw JSON object, no markdown fences, no preamble, matching exactly this shape:
{
  "concept_name": string (a short evocative name for this design direction, 2-5 words),
  "concept_summary": string (2 sentences max, plain and concrete, no fluff),
  "why_it_works": [ { "category": "traffic_flow" | "lighting" | "scale" | "architecture" | "lifestyle", "point": string (1 sentence, specific and concrete) } ] (exactly 5 items, one per category),
  "palette": [ { "name": string, "hex": string } ] (5 items),
  "phased_plan": [ { "phase": number, "title": string, "actions": [string, string, string] } ] (3 phases),
  "key_pieces": [ { "item": string, "reason": string, "price_range": string } ] (4 items)
}
Keep every string field concise. Ground every "point" and "reason" in the specific household details given.`;

    const userPrompt = `Client details:
- Household: ${answers.household}
- Pets: ${answers.pets}
- Entertaining frequency: ${answers.entertaining}
- Works from home: ${answers.wfh}
- Maintenance appetite: ${answers.maintenance}
- Budget tier: ${answers.budget}
- Style leaning: ${answers.style}

Room to design: ${ROOMS.find((r) => r.key === room)?.label}

Produce the JSON design consultation now.`;

    try {
      const response = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ systemPrompt, userPrompt }),
      });
      if (!response.ok) {
        throw new Error("Consultation request failed");
      }
      const data = await response.json();
      const text = data.text || "";
      const cleaned = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleaned);
      setResult(parsed);
      setPhase("result");
    } catch {
      setErrorMsg("The consultation couldn't be generated. This sometimes happens with a slow connection.");
      setPhase("error");
    }
  }

  function restart() {
    setQIndex(0);
    setAnswers({});
    setRoom(null);
    setResult(null);
    setErrorMsg("");
    setPhase("questions");
  }

  return (
    <div style={{ background: TOKENS.paper, minHeight: "100%", fontFamily: "Inter, sans-serif" }}>
      <div className="graceful-app">
      <div
        className="graceful-main-content"
        style={{
          width: "100%",
          maxWidth: 720,
          margin: "0 auto",
          paddingTop: "32px",
          paddingLeft: "24px",
          paddingRight: "24px",
          boxSizing: "border-box",
        }}
      >
        {/* House DNA header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 6,
                background: TOKENS.blue,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Home size={16} color={TOKENS.paper} />
            </div>
            <span
              style={{
                fontFamily: "IBM Plex Mono, monospace",
                fontSize: 12,
                letterSpacing: 1,
                color: TOKENS.inkSoft,
                textTransform: "uppercase",
              }}
            >
              House DNA · Consultation
            </span>
          </div>
          {phase !== "loading" && (
            <button
              type="button"
              onClick={restart}
              style={{
                color: TOKENS.inkSoft,
                background: "none",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontSize: 13,
              }}
            >
              <RefreshCw size={13} /> Start over
            </button>
          )}
        </div>

        {phase === "questions" && currentQ && (
          <div
            style={{
              position: "relative",
              minHeight: "calc(100vh - 180px)",
              overflow: "hidden",
            }}
          >
            {currentQ.key !== "style" && (
              <>
                <QuestionVisual questionKey={currentQ.key} />
                <QuestionAtmosphere questionKey={currentQ.key} />
              </>
            )}

            <div
              style={{
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                key={qIndex}
                className="graceful-question-transition"
              >
                <div className="flex items-center justify-between mb-10">
                  <StepDots total={QUESTIONS.length} current={qIndex} />
                  <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.inkSoft }}>
                    {String(qIndex + 1).padStart(2, "0")} / {String(QUESTIONS.length).padStart(2, "0")}
                  </span>
                  <button
  type="button"
  onClick={() => setShowReview(true)}
  style={{
    border: "none",
    background: "transparent",
    padding: "6px 0",
    color: TOKENS.inkSoft,
    fontFamily: "IBM Plex Mono, monospace",
    fontSize: "9px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    cursor: "pointer",
  }}
>
  Review answers
</button>
                </div>
                <div
  style={{
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
    marginBottom: "22px",
  }}
>
  <div
    style={{
      width: "42px",
      height: "42px",
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "14px",
      background: "linear-gradient(145deg, #E5DED0, #F3EFE7)",
      border: `1px solid ${TOKENS.line}`,
      boxShadow: "0 6px 18px rgba(70, 55, 35, 0.05)",
    }}
  >
    <currentQ.icon
      size={19}
      strokeWidth={1.6}
      color={TOKENS.gold}
    />
  </div>

  <div style={{ flex: 1 }}>
    <div
      style={{
        marginBottom: "7px",
        fontFamily: "IBM Plex Mono, monospace",
        fontSize: "10px",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        color: TOKENS.inkSoft,
      }}
    >
      House DNA
    </div>

    <h2
      style={{
        margin: 0,
        fontFamily: "Fraunces, serif",
        fontSize: "clamp(28px, 5vw, 40px)",
        lineHeight: 1.08,
        fontWeight: 500,
        letterSpacing: "-0.035em",
        color: TOKENS.ink,
      }}
    >
      {currentQ.label}
    </h2>
    {currentQ.description && (
      <p
        style={{
          margin: "14px 0 0",
          maxWidth: "480px",
          fontFamily: "Inter, sans-serif",
          fontSize: "14px",
          lineHeight: 1.65,
          color: TOKENS.inkSoft,
        }}
      >
        {currentQ.description}
      </p>
    )}
  </div>
</div>
                <div className="flex flex-col gap-3">
                  {currentQ.key === "style"
                    ? STYLE_OPTIONS.map((opt) => (
                        <StyleOptionButton
                          key={opt.key}
                          label={opt.label}
                          description={opt.description}
                          styleKey={opt.key}
                          selected={answers[currentQ.key] === opt.label}
                          onClick={() => selectAnswer(opt.label)}
                        />
                      ))
                    : currentQ.options.map((opt) => (
                        <OptionButton
                          key={opt}
                          label={opt}
                          selected={answers[currentQ.key] === opt}
                          onClick={() => selectAnswer(opt)}
                        />
                      ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "28px",
                  }}
                >
                  {qIndex > 0 ? (
                    <button
                      type="button"
                      onClick={() => setQIndex((prev) => prev - 1)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        padding: "10px 14px",
                        border: "none",
                        background: "transparent",
                        color: TOKENS.inkSoft,
                        fontSize: "13px",
                        cursor: "pointer",
                        borderRadius: "10px",
                        transition: "all 180ms ease",
                      }}
                    >
                      ← Previous
                    </button>
                  ) : (
                    <div />
                  )}

                  <span
                    style={{
                      fontFamily: "IBM Plex Mono, monospace",
                      fontSize: "10px",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: TOKENS.inkSoft,
                      opacity: 0.6,
                    }}
                  >
                    {qIndex === 0
                      ? "Beginning of your House DNA"
                      : "Edit your previous answer"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {phase === "dna" && (
          <div className="graceful-question-transition">
            <span
              style={{
                fontFamily: "IBM Plex Mono, monospace",
                fontSize: 12,
                color: TOKENS.brass,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Profile compiled
            </span>
            <h2
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: 30,
                color: TOKENS.ink,
                marginTop: 8,
                fontWeight: 500,
              }}
            >
              Your House DNA
            </h2>
            <div className="mt-6 overflow-hidden rounded-sm" style={{ border: `1px solid ${TOKENS.line}`, background: TOKENS.card }}>
              {QUESTIONS.map((q, i) => {
                const Icon = q.icon;
                return (
                  <div
                    key={q.key}
                    className="flex items-center justify-between px-5 py-3"
                    style={{ borderBottom: i < QUESTIONS.length - 1 ? `1px solid ${TOKENS.lineFaint}` : "none" }}
                  >
                    <div className="flex items-center gap-2">
                      <Icon size={14} color={TOKENS.blueSoft} />
                      <span style={{ fontSize: 13, color: TOKENS.inkSoft }}>{q.label.replace("?", "")}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 500, color: TOKENS.ink, fontFamily: "IBM Plex Mono, monospace" }}>
                      {answers[q.key]}
                    </span>
                  </div>
                );
              })}
            </div>
            <p style={{ color: TOKENS.inkSoft, fontSize: 14, marginTop: 16, lineHeight: 1.6 }}>
              This profile stays anonymous by design — it describes how the home is lived in, not who lives there. Now pick a room and we&apos;ll generate the concept.
            </p>
            <button
              type="button"
              onClick={() => setPhase("room")}
              className="flex items-center gap-2 px-6 py-3 mt-6 rounded-sm"
              style={{ background: TOKENS.blue, color: TOKENS.paper, fontWeight: 500, border: "none", cursor: "pointer" }}
            >
              Choose a room <ArrowRight size={16} />
            </button>
          </div>
        )}

        {phase === "room" && (
          <div
            style={{
              position: "relative",
              minHeight: "420px",
              overflow: "hidden",
            }}
          >
            <QuestionVisual questionKey="room" />
            <QuestionAtmosphere questionKey="room" />

            <div
              className="graceful-question-transition"
              style={{ position: "relative", zIndex: 1 }}
            >
            <h2
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: 28,
                color: TOKENS.ink,
                fontWeight: 500,
              }}
            >
              Which room first?
            </h2>
            <p style={{ color: TOKENS.inkSoft, fontSize: 14, marginTop: 6 }}>
              We&apos;ll design this one in depth. Others follow the same DNA once this one is set.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {ROOMS.map((r) => (
                <OptionButton
                  key={r.key}
                  label={r.label}
                  selected={room === r.key}
                  onClick={() => setRoom(r.key)}
                />
              ))}
            </div>
            <div className="flex items-center gap-4 mt-8">
              <button
                type="button"
                onClick={goBack}
                className="flex items-center gap-2"
                style={{ color: TOKENS.inkSoft, background: "none", border: "none", cursor: "pointer", fontSize: 14 }}
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                type="button"
                disabled={!room}
                onClick={runConsultation}
                className="flex items-center gap-2 px-6 py-3 rounded-sm"
                style={{
                  background: room ? TOKENS.blue : TOKENS.lineFaint,
                  color: room ? TOKENS.paper : TOKENS.inkSoft,
                  fontWeight: 500,
                  border: "none",
                  cursor: room ? "pointer" : "not-allowed",
                }}
              >
                Generate consultation <ArrowRight size={16} />
              </button>
            </div>
            </div>
          </div>
        )}

        {phase === "loading" && (
          <div className="flex flex-col items-center justify-center gap-4 py-24">
            <Loader2 className="animate-spin" size={28} color={TOKENS.blue} />
            <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 13, color: TOKENS.inkSoft }}>
              Reading the room: flow, light, scale, architecture...
            </span>
          </div>
        )}

        {phase === "error" && (
          <div className="py-16">
            <p style={{ color: TOKENS.ink, fontSize: 15 }}>{errorMsg}</p>
            <button
              type="button"
              onClick={runConsultation}
              className="flex items-center gap-2 px-5 py-2.5 mt-6 rounded-sm"
              style={{ background: TOKENS.blue, color: TOKENS.paper, border: "none", cursor: "pointer" }}
            >
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {phase === "result" && result && (
          <div className="graceful-question-transition">
            <span
              style={{
                fontFamily: "IBM Plex Mono, monospace",
                fontSize: 12,
                color: TOKENS.brass,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              {ROOMS.find((r) => r.key === room)?.label} — Concept
            </span>
            <h2
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontSize: 34,
                color: TOKENS.ink,
                marginTop: 8,
                fontWeight: 500,
              }}
            >
              {result.concept_name}
            </h2>
            <p style={{ color: TOKENS.inkSoft, fontSize: 15, marginTop: 10, lineHeight: 1.6 }}>
              {result.concept_summary}
            </p>

            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <LampCeiling size={15} color={TOKENS.blue} />
                <span
                  style={{
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: 12,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    color: TOKENS.blue,
                  }}
                >
                  Why it works
                </span>
              </div>
              <div className="flex flex-col gap-0" style={{ borderLeft: `2px solid ${TOKENS.line}` }}>
                {result.why_it_works?.map((w, i) => {
                  const meta = CATEGORY_META[w.category] || CATEGORY_META.lifestyle;
                  const Icon = meta.icon;
                  return (
                    <div key={i} className="relative pb-5 pl-6" style={{ marginLeft: -1 }}>
                      <div
                        style={{
                          position: "absolute",
                          left: -7,
                          top: 2,
                          width: 12,
                          height: 12,
                          borderRadius: "50%",
                          background: TOKENS.paper,
                          border: `2px solid ${meta.color}`,
                        }}
                      />
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={13} color={meta.color} />
                        <span
                          style={{
                            fontSize: 11,
                            fontFamily: "IBM Plex Mono, monospace",
                            letterSpacing: 0.5,
                            textTransform: "uppercase",
                            color: meta.color,
                          }}
                        >
                          {meta.label}
                        </span>
                      </div>
                      <p style={{ fontSize: 14.5, color: TOKENS.ink, lineHeight: 1.5 }}>{w.point}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <span
                style={{
                  fontFamily: "IBM Plex Mono, monospace",
                  fontSize: 12,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: TOKENS.blue,
                }}
              >
                Palette
              </span>
              <div className="flex flex-wrap gap-3 mt-3">
                {result.palette?.map((p, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5" style={{ width: 76 }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 6,
                        background: p.hex,
                        border: `1px solid ${TOKENS.line}`,
                      }}
                    />
                    <span style={{ fontSize: 10.5, color: TOKENS.inkSoft, textAlign: "center", lineHeight: 1.3 }}>
                      {p.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <span
                style={{
                  fontFamily: "IBM Plex Mono, monospace",
                  fontSize: 12,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: TOKENS.blue,
                }}
              >
                Phased plan
              </span>
              <div className="flex flex-col gap-3 mt-3">
                {result.phased_plan?.map((planPhase, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-sm"
                    style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          background: TOKENS.blue,
                          color: TOKENS.paper,
                          fontSize: 11,
                          fontFamily: "IBM Plex Mono, monospace",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {planPhase.phase}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: 15, color: TOKENS.ink }}>{planPhase.title}</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      {planPhase.actions?.map((a, j) => (
                        <li key={j} style={{ fontSize: 13.5, color: TOKENS.inkSoft, marginBottom: 3 }}>
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Sofa size={15} color={TOKENS.blue} />
                <span
                  style={{
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: 12,
                    letterSpacing: 1,
                    textTransform: "uppercase",
                    color: TOKENS.blue,
                  }}
                >
                  Key pieces
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {result.key_pieces?.map((k, i) => (
                  <div
                    key={i}
                    className="flex items-start justify-between gap-4 px-4 py-3 rounded-sm"
                    style={{ background: TOKENS.paperDim }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: TOKENS.ink }}>{k.item}</div>
                      <div style={{ fontSize: 12.5, color: TOKENS.inkSoft, marginTop: 2 }}>{k.reason}</div>
                    </div>
                    <span
                      style={{
                        fontFamily: "IBM Plex Mono, monospace",
                        fontSize: 12,
                        color: TOKENS.brass,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {k.price_range}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 mt-4 mb-8" style={{ color: TOKENS.sage }}>
              <CheckCircle2 size={16} />
              <span style={{ fontSize: 13 }}>Concept saved to this room&apos;s House DNA profile.</span>
            </div>
          </div>
        )}
      </div>
      {showReview && (
        <div
          onClick={() => setShowReview(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            background: "rgba(35, 31, 25, 0.24)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            padding: "18px",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "min(100%, 560px)",
              maxHeight: "82vh",
              overflowY: "auto",
              borderRadius: "28px",
              background: "rgba(252, 251, 248, 0.97)",
              border: `1px solid ${TOKENS.line}`,
              boxShadow: "0 -12px 60px rgba(40, 32, 20, 0.16)",
              padding: "26px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: "20px",
                marginBottom: "24px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: "10px",
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: TOKENS.inkSoft,
                    marginBottom: "8px",
                  }}
                >
                  Your progress
                </div>

                <h3
                  style={{
                    margin: 0,
                    fontFamily: "Fraunces, serif",
                    fontSize: "30px",
                    lineHeight: 1.1,
                    fontWeight: 500,
                    color: TOKENS.ink,
                  }}
                >
                  Your House DNA
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowReview(false)}
                aria-label="Close review answers"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "50%",
                  border: `1px solid ${TOKENS.line}`,
                  background: TOKENS.paperWarm,
                  color: TOKENS.ink,
                  cursor: "pointer",
                  fontSize: "18px",
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              {QUESTIONS.map((question, index) => {
                const answer = answers[question.key];

                return (
                  <button
                    key={question.key}
                    type="button"
                    onClick={() => {
                      setQIndex(index);
                      setShowReview(false);
                      setPhase("questions");
                    }}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "16px",
                      borderRadius: "16px",
                      border: `1px solid ${TOKENS.line}`,
                      background: answer
                        ? "rgba(221, 226, 214, 0.35)"
                        : "rgba(247, 245, 240, 0.8)",
                      textAlign: "left",
                      cursor: "pointer",
                    }}
                  >
                    <span style={{ minWidth: 0 }}>
                      <span
                        style={{
                          display: "block",
                          marginBottom: "5px",
                          fontFamily: "IBM Plex Mono, monospace",
                          fontSize: "9px",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: TOKENS.inkFaint,
                        }}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span
                        style={{
                          display: "block",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "14px",
                          fontWeight: 600,
                          color: TOKENS.ink,
                        }}
                      >
                        {question.label}
                      </span>

                      <span
                        style={{
                          display: "block",
                          marginTop: "5px",
                          fontFamily: "Inter, sans-serif",
                          fontSize: "13px",
                          color: answer ? TOKENS.inkSoft : TOKENS.inkFaint,
                        }}
                      >
                        {answer || "Not answered yet"}
                      </span>
                    </span>

                    <span
                      style={{
                        flexShrink: 0,
                        color: TOKENS.gold,
                        fontSize: "18px",
                      }}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowReview(false)}
              style={{
                width: "100%",
                marginTop: "22px",
                padding: "15px",
                border: "none",
                borderRadius: "15px",
                background: TOKENS.ink,
                color: "#FFFFFF",
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Continue walkthrough
            </button>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
