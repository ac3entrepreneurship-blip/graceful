"use client";

import { useState } from "react";
import {
  Home, Users, PawPrint, PartyPopper, Laptop, Sparkles, DollarSign,
  Sofa, Sun, Layers, ArrowRight, ArrowLeft, Loader2, CheckCircle2,
  Compass, Ruler, LampCeiling, RefreshCw
} from "lucide-react";

const TOKENS = {
  paper: "#FAF6ED",
  paperDim: "#F1EBDD",
  ink: "#23211D",
  inkSoft: "#5B584F",
  blue: "#1F3A5F",
  blueSoft: "#4B6C8C",
  brass: "#A9782E",
  sage: "#6F7F5C",
  line: "rgba(31,58,95,0.18)",
  lineFaint: "rgba(31,58,95,0.09)",
  card: "#FFFFFF",
};

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');`;

const QUESTIONS = [
  {
    key: "household",
    label: "Who lives here?",
    icon: Users,
    options: ["Just me", "Partner or spouse", "Family with kids", "Multi-generational household"],
  },
  {
    key: "pets",
    label: "Any pets sharing the space?",
    icon: PawPrint,
    options: ["No pets", "Dog(s)", "Cat(s)", "Both, or something more exotic"],
  },
  {
    key: "entertaining",
    label: "How often do you host people?",
    icon: PartyPopper,
    options: ["Rarely", "A few times a year", "Monthly", "Weekly or more"],
  },
  {
    key: "wfh",
    label: "Working from home?",
    icon: Laptop,
    options: ["Never", "A couple days a week", "Full-time"],
  },
  {
    key: "maintenance",
    label: "Maintenance appetite?",
    icon: Sparkles,
    options: ["Low — wipe and go", "Medium — I'll tidy up", "High — I enjoy upkeep"],
  },
  {
    key: "budget",
    label: "Budget for this project?",
    icon: DollarSign,
    options: ["Starter ($)", "Mid-range ($$)", "Investment ($$$)"],
  },
  {
    key: "style",
    label: "Which style pulls you in most?",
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
    <div className="flex items-center gap-2">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === current ? 20 : 6,
            height: 6,
            borderRadius: 4,
            background: i <= current ? TOKENS.blue : TOKENS.lineFaint,
            transition: "all 0.25s ease",
          }}
        />
      ))}
    </div>
  );
}

function OptionButton({ label, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left w-full px-5 py-4 rounded-sm transition-all"
      style={{
        border: `1px solid ${selected ? TOKENS.blue : TOKENS.line}`,
        background: selected ? TOKENS.blue : TOKENS.card,
        color: selected ? TOKENS.paper : TOKENS.ink,
        fontFamily: "Inter, sans-serif",
        fontSize: 15,
        fontWeight: 500,
        cursor: "pointer",
        boxShadow: selected ? "0 2px 10px rgba(31,58,95,0.2)" : "none",
      }}
    >
      {label}
    </button>
  );
}

export default function HouseDNAConsultant() {
  const [phase, setPhase] = useState("intro");
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [room, setRoom] = useState(null);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const currentQ = QUESTIONS[qIndex];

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
    if (phase === "dna") { setPhase("questions"); return; }
    if (qIndex > 0) setQIndex(qIndex - 1);
    else setPhase("intro");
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
  "palette": [ { "name": string, "hex": string } ] (5 items, a cohesive palette named with material/plant/mineral names, not generic color words),
  "phased_plan": [ { "phase": number, "title": string, "actions": [string, string, string] } ] (3 phases, phase 1 = low cost/immediate, phase 3 = full investment, actions are short imperative phrases),
  "key_pieces": [ { "item": string, "reason": string (1 sentence tying to the lifestyle answers), "price_range": string } ] (4 items)
}
Keep every string field concise. Ground every "point" and "reason" in the specific household details given, not generic design advice.`;

    const userPrompt = `Client details:
- Household: ${answers.household}
- Pets: ${answers.pets}
- Entertaining frequency: ${answers.entertaining}
- Works from home: ${answers.wfh}
- Maintenance appetite: ${answers.maintenance}
- Budget tier: ${answers.budget}
- Style leaning: ${answers.style}

Room to design: ${ROOMS.find(r => r.key === room)?.label}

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
    } catch (err) {
      setErrorMsg("The consultation couldn't be generated. This sometimes happens with a slow connection.");
      setPhase("error");
    }
  }

  function restart() {
    setQIndex(0);
    setAnswers({});
    setRoom(null);
    setResult(null);
    setPhase("intro");
  }

  return (
    <div style={{ background: TOKENS.paper, minHeight: "100%", fontFamily: "Inter, sans-serif" }}>
      <style>{FONT_IMPORT}</style>
      <div className="max-w-2xl mx-auto px-6 py-10">

        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-2">
            <div style={{
              width: 30, height: 30, borderRadius: 6, background: TOKENS.blue,
              display: "flex", alignItems: "center", justifyContent: "center"
            }}>
              <Home size={16} color={TOKENS.paper} />
            </div>
            <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, letterSpacing: 1, color: TOKENS.inkSoft, textTransform: "uppercase" }}>
              House DNA · Consultation
            </span>
          </div>
          {phase !== "intro" && phase !== "loading" && (
            <button onClick={restart} style={{ color: TOKENS.inkSoft, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 13 }}>
              <RefreshCw size={13} /> Start over
            </button>
          )}
        </div>

        {phase === "intro" && (
          <div>
            <h1 style={{ fontFamily: "Fraunces, serif", fontSize: 40, lineHeight: 1.1, color: TOKENS.ink, fontWeight: 500 }}>
              A design consultant that shows its work.
            </h1>
            <p style={{ color: TOKENS.inkSoft, fontSize: 16, marginTop: 16, lineHeight: 1.6 }}>
              Answer a few questions about how you actually live. We&apos;ll build your home&apos;s design profile — its &quot;House DNA&quot; — and generate a room concept with the reasoning behind every choice: flow, light, scale, and architecture.
            </p>
            <button
              onClick={() => setPhase("questions")}
              className="mt-8 flex items-center gap-2 px-6 py-3 rounded-sm"
              style={{ background: TOKENS.blue, color: TOKENS.paper, fontWeight: 500, border: "none", cursor: "pointer" }}
            >
              Begin walkthrough <ArrowRight size={16} />
            </button>
          </div>
        )}

        {phase === "questions" && currentQ && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <StepDots total={QUESTIONS.length} current={qIndex} />
              <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.inkSoft }}>
                {String(qIndex + 1).padStart(2, "0")} / {String(QUESTIONS.length).padStart(2, "0")}
              </span>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <currentQ.icon size={20} color={TOKENS.blue} />
              <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 26, color: TOKENS.ink, fontWeight: 500 }}>
                {currentQ.label}
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              {currentQ.options.map((opt) => (
                <OptionButton
                  key={opt}
                  label={opt}
                  selected={answers[currentQ.key] === opt}
                  onClick={() => selectAnswer(opt)}
                />
              ))}
            </div>
            <button onClick={goBack} className="mt-8 flex items-center gap-2" style={{ color: TOKENS.inkSoft, background: "none", border: "none", cursor: "pointer", fontSize: 14 }}>
              <ArrowLeft size={14} /> Back
            </button>
          </div>
        )}

        {phase === "dna" && (
          <div>
            <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.brass, letterSpacing: 1, textTransform: "uppercase" }}>
              Profile compiled
            </span>
            <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 30, color: TOKENS.ink, marginTop: 8, fontWeight: 500 }}>
              Your House DNA
            </h2>
            <div className="mt-6 rounded-sm overflow-hidden" style={{ border: `1px solid ${TOKENS.line}`, background: TOKENS.card }}>
              {QUESTIONS.map((q, i) => (
                <div
                  key={q.key}
                  className="flex items-center justify-between px-5 py-3"
                  style={{ borderBottom: i < QUESTIONS.length - 1 ? `1px solid ${TOKENS.lineFaint}` : "none" }}
                >
                  <div className="flex items-center gap-2">
                    <q.icon size={14} color={TOKENS.blueSoft} />
                    <span style={{ fontSize: 13, color: TOKENS.inkSoft }}>{q.label.replace("?", "")}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 500, color: TOKENS.ink, fontFamily: "IBM Plex Mono, monospace" }}>
                    {answers[q.key]}
                  </span>
                </div>
              ))}
            </div>
            <p style={{ color: TOKENS.inkSoft, fontSize: 14, marginTop: 16, lineHeight: 1.6 }}>
              This profile stays anonymous by design — it describes how the home is lived in, not who lives there. Now pick a room and we&apos;ll generate the concept.
            </p>
            <button
              onClick={() => setPhase("room")}
              className="mt-6 flex items-center gap-2 px-6 py-3 rounded-sm"
              style={{ background: TOKENS.blue, color: TOKENS.paper, fontWeight: 500, border: "none", cursor: "pointer" }}
            >
              Choose a room <ArrowRight size={16} />
            </button>
          </div>
        )}

        {phase === "room" && (
          <div>
            <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 28, color: TOKENS.ink, fontWeight: 500 }}>
              Which room first?
            </h2>
            <p style={{ color: TOKENS.inkSoft, fontSize: 14, marginTop: 6 }}>
              We&apos;ll design this one in depth. Others follow the same DNA once this one is set.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-6">
              {ROOMS.map((r) => (
                <OptionButton key={r.key} label={r.label} selected={room === r.key} onClick={() => setRoom(r.key)} />
              ))}
            </div>
            <button
              disabled={!room}
              onClick={runConsultation}
              className="mt-8 flex items-center gap-2 px-6 py-3 rounded-sm"
              style={{
                background: room ? TOKENS.blue : TOKENS.lineFaint,
                color: room ? TOKENS.paper : TOKENS.inkSoft,
                fontWeight: 500, border: "none",
                cursor: room ? "pointer" : "not-allowed",
              }}
            >
              Generate consultation <ArrowRight size={16} />
            </button>
          </div>
        )}

        {phase === "loading" && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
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
              onClick={runConsultation}
              className="mt-6 flex items-center gap-2 px-5 py-2.5 rounded-sm"
              style={{ background: TOKENS.blue, color: TOKENS.paper, border: "none", cursor: "pointer" }}
            >
              <RefreshCw size={14} /> Try again
            </button>
          </div>
        )}

        {phase === "result" && result && (
          <div>
            <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.brass, letterSpacing: 1, textTransform: "uppercase" }}>
              {ROOMS.find(r => r.key === room)?.label} — Concept
            </span>
            <h2 style={{ fontFamily: "Fraunces, serif", fontSize: 34, color: TOKENS.ink, marginTop: 8, fontWeight: 500 }}>
              {result.concept_name}
            </h2>
            <p style={{ color: TOKENS.inkSoft, fontSize: 15, marginTop: 10, lineHeight: 1.6 }}>
              {result.concept_summary}
            </p>

            <div className="mt-8">
              <div className="flex items-center gap-2 mb-4">
                <LampCeiling size={15} color={TOKENS.blue} />
                <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: TOKENS.blue }}>
                  Why it works
                </span>
              </div>
              <div className="flex flex-col gap-0" style={{ borderLeft: `2px solid ${TOKENS.line}` }}>
                {result.why_it_works?.map((w, i) => {
                  const meta = CATEGORY_META[w.category] || CATEGORY_META.lifestyle;
                  const Icon = meta.icon;
                  return (
                    <div key={i} className="relative pl-6 pb-5" style={{ marginLeft: -1 }}>
                      <div style={{
                        position: "absolute", left: -7, top: 2, width: 12, height: 12, borderRadius: "50%",
                        background: TOKENS.paper, border: `2px solid ${meta.color}`
                      }} />
                      <div className="flex items-center gap-2 mb-1">
                        <Icon size={13} color={meta.color} />
                        <span style={{ fontSize: 11, fontFamily: "IBM Plex Mono, monospace", letterSpacing: 0.5, textTransform: "uppercase", color: meta.color }}>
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
              <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: TOKENS.blue }}>
                Palette
              </span>
              <div className="flex gap-3 mt-3 flex-wrap">
                {result.palette?.map((p, i) => (
                  <div key={i} className="flex flex-col items-center gap-1.5" style={{ width: 76 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 6, background: p.hex, border: `1px solid ${TOKENS.line}` }} />
                    <span style={{ fontSize: 10.5, color: TOKENS.inkSoft, textAlign: "center", lineHeight: 1.3 }}>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9">
              <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: TOKENS.blue }}>
                Phased plan
              </span>
              <div className="flex flex-col gap-3 mt-3">
                {result.phased_plan?.map((planPhase, i) => (
                  <div key={i} className="rounded-sm p-4" style={{ background: TOKENS.card, border: `1px solid ${TOKENS.line}` }}>
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{
                        width: 22, height: 22, borderRadius: "50%", background: TOKENS.blue, color: TOKENS.paper,
                        fontSize: 11, fontFamily: "IBM Plex Mono, monospace", display: "flex", alignItems: "center", justifyContent: "center"
                      }}>
                        {planPhase.phase}
                      </span>
                      <span style={{ fontWeight: 600, fontSize: 15, color: TOKENS.ink }}>{planPhase.title}</span>
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                      {planPhase.actions?.map((a, j) => (
                        <li key={j} style={{ fontSize: 13.5, color: TOKENS.inkSoft, marginBottom: 3 }}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Sofa size={15} color={TOKENS.blue} />
                <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, letterSpacing: 1, textTransform: "uppercase", color: TOKENS.blue }}>
                  Key pieces
                </span>
              </div>
              <div className="flex flex-col gap-3">
                {result.key_pieces?.map((k, i) => (
                  <div key={i} className="flex items-start justify-between gap-4 px-4 py-3 rounded-sm" style={{ background: TOKENS.paperDim }}>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: TOKENS.ink }}>{k.item}</div>
                      <div style={{ fontSize: 12.5, color: TOKENS.inkSoft, marginTop: 2 }}>{k.reason}</div>
                    </div>
                    <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 12, color: TOKENS.brass, whiteSpace: "nowrap" }}>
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
    </div>
  );
}
