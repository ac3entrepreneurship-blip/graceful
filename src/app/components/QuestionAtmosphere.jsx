"use client";

import {
  Home,
  Building2,
  Users,
  PawPrint,
  BriefcaseBusiness,
  Sparkles,
  Sofa,
  Palette,
  Ruler,
  DollarSign,
} from "lucide-react";

const atmosphereMap = {
  household: {
    icon: Users,
    label: "LIFE",
  },

  pets: {
    icon: PawPrint,
    label: "COMPANIONS",
  },

  work: {
    icon: BriefcaseBusiness,
    label: "WORK",
  },

  wfh: {
    icon: BriefcaseBusiness,
    label: "WORK",
  },

  entertaining: {
    icon: Users,
    label: "GATHER",
  },

  architecture: {
    icon: Building2,
    label: "ARCHITECTURE",
  },

  style: {
    icon: Sparkles,
    label: "AESTHETIC",
  },

  room: {
    icon: Sofa,
    label: "SPACE",
  },

  budget: {
    icon: DollarSign,
    label: "INVESTMENT",
  },

  maintenance: {
    icon: Ruler,
    label: "LIFESTYLE",
  },
};

export default function QuestionAtmosphere({ questionKey }) {
  const config = atmosphereMap[questionKey] || {
    icon: Home,
    label: "HOUSE DNA",
  };

  const Icon = config.icon;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Large artistic background icon */}
      <Icon
        size={420}
        strokeWidth={0.55}
        style={{
          position: "absolute",
          right: "-90px",
          top: "50%",
          transform: "translateY(-50%)",
          color: "rgba(176, 141, 87, 0.10)",
        }}
      />

      {/* Soft atmospheric circle */}
      <div
        style={{
          position: "absolute",
          width: "520px",
          height: "520px",
          right: "-180px",
          top: "50%",
          transform: "translateY(-50%)",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(176,141,87,0.07) 0%, rgba(176,141,87,0) 70%)",
        }}
      />

      {/* Editorial label */}
      <div
        style={{
          position: "absolute",
          right: "34px",
          bottom: "38px",
          fontFamily: "IBM Plex Mono, monospace",
          fontSize: "9px",
          letterSpacing: "0.24em",
          color: "rgba(45, 42, 38, 0.22)",
          writingMode: "vertical-rl",
        }}
      >
        {config.label}
      </div>
    </div>
  );
}