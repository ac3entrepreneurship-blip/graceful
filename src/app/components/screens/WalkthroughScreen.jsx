"use client";

import { useState } from "react";
import {
  Compass,
  ArrowRight,
  Home,
  Sparkles,
  Heart,
  Camera,
} from "lucide-react";

export default function WalkthroughScreen({ onBegin }) {
  const [isStarting, setIsStarting] = useState(false);

  const handleBegin = () => {
    setIsStarting(true);

    setTimeout(() => {
      onBegin();
    }, 350);
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 140px)",
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px 120px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "760px",
          textAlign: "center",
        }}
      >
        {/* Small eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "24px",
            padding: "8px 14px",
            borderRadius: "999px",
            background: "#F3F1EC",
            color: "#7A766E",
            fontSize: "11px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <Compass size={14} strokeWidth={1.8} />
          Your Design Journey
        </div>

        {/* Main heading */}
        <h1
          style={{
            margin: "0 auto",
            maxWidth: "680px",
            color: "#2D2A26",
            fontSize: "clamp(38px, 7vw, 68px)",
            lineHeight: 1.02,
            fontWeight: 500,
            letterSpacing: "-0.045em",
          }}
        >
          Let's discover
          <br />
          <span style={{ color: "#B08D57" }}>your home.</span>
        </h1>

        {/* Description */}
        <p
          style={{
            maxWidth: "560px",
            margin: "26px auto 0",
            color: "#7A766E",
            fontSize: "16px",
            lineHeight: 1.7,
          }}
        >
          Before we design your space, we want to understand how you live,
          what you love, and what makes a home feel like yours.
        </p>

        {/* Journey cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
            gap: "10px",
            marginTop: "42px",
          }}
        >
          {[
            {
              icon: Home,
              title: "Your Home",
            },
            {
              icon: Heart,
              title: "Your Life",
            },
            {
              icon: Sparkles,
              title: "Your Taste",
            },
            {
              icon: Camera,
              title: "Your Room",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                style={{
                  padding: "18px 10px",
                  borderRadius: "18px",
                  background: "#FFFFFF",
                  border: "1px solid rgba(45,42,38,0.08)",
                  boxShadow: "0 8px 28px rgba(45,42,38,0.05)",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    margin: "0 auto 10px",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: index === 0 ? "#F3F1EC" : "#F8F6F1",
                    color: "#B08D57",
                  }}
                >
                  <Icon size={18} strokeWidth={1.7} />
                </div>

                <div
                  style={{
                    color: "#2D2A26",
                    fontSize: "11px",
                    fontWeight: 600,
                  }}
                >
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>

        {/* Start button */}
        <button
          onClick={handleBegin}
          disabled={isStarting}
          style={{
            marginTop: "42px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            minWidth: "220px",
            padding: "15px 22px",
            border: "none",
            borderRadius: "18px",
            background: "#2D2A26",
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: 600,
            cursor: isStarting ? "default" : "pointer",
            opacity: isStarting ? 0.75 : 1,
            transition: "all 180ms ease",
            boxShadow: "0 12px 28px rgba(45,42,38,0.16)",
          }}
        >
          {isStarting ? "Preparing your journey..." : "Begin my walkthrough"}

          {!isStarting && (
            <ArrowRight size={17} strokeWidth={2} />
          )}
        </button>

        {/* Small reassurance */}
        <p
          style={{
            marginTop: "16px",
            color: "#9A958B",
            fontSize: "11px",
          }}
        >
          There are no wrong answers. This is about your home, your way.
        </p>
      </div>
    </div>
  );
}