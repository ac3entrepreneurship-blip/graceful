"use client";

import {
  Home,
  Search,
  Compass,
  Settings,
} from "lucide-react";

const tabs = [
  {
    id: "home",
    label: "Home",
    icon: Home,
  },
  {
    id: "search",
    label:"Discover",
    icon: Search,
  },
  {
    id: "walkthrough",
    label: "Walkthrough",
    icon: Compass,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
  },
];

export default function BottomNavigation({
  activeTab,
  onChange,
}) {
  return (
    <nav
      style={{
        position: "fixed",
        left: "50%",
        bottom: "calc(18px + env(safe-area-inset-bottom))",
        transform: "translateX(-50%)",
        width: "min(92%, 520px)",
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          alignItems: "center",
          gap: "4px",
          padding: "7px",
          background: "rgba(248, 245, 239, 0.72)",
          backdropFilter: "blur(24px) saturate(140%)",
          WebkitBackdropFilter: "blur(24px) saturate(140%)",
          border: "1px solid rgba(255, 255, 255, 0.55)",
          borderRadius: "26px",
          boxShadow: "0 8px 30px rgba(45, 42, 38, 0.08)",
        }}
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const selected = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange(tab.id)}
              aria-label={tab.label}
              style={{
                position: "relative",
                border: "none",
                background: selected
                ? "rgba(255, 255, 255, 0.58)"
                : "transparent",
                color: selected
                ? "#2D2A26"
                : "#8A857B",
                borderRadius: "20px",
                padding: "11px 5px 10px",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                minHeight: "62px",
                transition:
                  "background 180ms ease, color 180ms ease, transform 180ms ease",
              }}
              onMouseDown={(event) => {
                event.currentTarget.style.transform =
                  "scale(0.94)";
              }}
              onMouseUp={(event) => {
                event.currentTarget.style.transform =
                  "scale(1)";
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform =
                  "scale(1)";
              }}
            >
              <Icon
                size={19}
                strokeWidth={selected ? 2.1 : 1.7}
              />

              <span
                style={{
                  fontSize: "10px",
                  fontWeight: selected ? 600 : 500,
                  letterSpacing: "0.025em",
                }}
              >
                {tab.label}
              </span>

              {selected && (
                <span
                  style={{
                    position: "absolute",
                    bottom: "5px",
                    width: "4px",
                    height: "4px",
                    borderRadius: "50%",
                    background: "#B08D57",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
