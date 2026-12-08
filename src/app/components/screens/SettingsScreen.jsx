"use client";

import {
  User,
  Palette,
  House,
  Bell,
  SlidersHorizontal,
  Shield,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const sections = [
  {
    title: "Your Design Profile",
    items: [
      {
        icon: User,
        label: "Personal Profile",
        description: "Your design preferences and lifestyle",
      },
      {
        icon: Palette,
        label: "Design Preferences",
        description: "Styles, colors, materials and finishes",
      },
    ],
  },
  {
    title: "Your Home",
    items: [
      {
        icon: House,
        label: "House DNA",
        description: "Update your home and lifestyle profile",
      },
    ],
  },
  {
    title: "App Preferences",
    items: [
      {
        icon: Bell,
        label: "Notifications",
        description: "Manage consultation and recommendation updates",
      },
      {
        icon: SlidersHorizontal,
        label: "Preferences",
        description: "Customize how Graceful works for you",
      },
      {
        icon: Shield,
        label: "Privacy & Data",
        description: "Manage your saved consultations and photos",
      },
    ],
  },
];

export default function SettingsScreen({ onOpenHouseDNA }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "32px 20px 120px",
        maxWidth: "720px",
        margin: "0 auto",
      }}
    >
      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "10px",
            color: "#A97845",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          <Sparkles size={14} />
          Graceful
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: "32px",
            fontWeight: 500,
            letterSpacing: "-0.03em",
            color: "#2D2A26",
          }}
        >
          Settings
        </h1>

        <p
          style={{
            marginTop: "8px",
            marginBottom: 0,
            fontSize: "15px",
            lineHeight: 1.6,
            color: "#7A766E",
          }}
        >
          Personalize your Graceful experience.
        </p>
      </div>

      {/* Profile Card */}
      <div
        style={{
          background: "#FFFFFF",
          border: "1px solid rgba(45,42,38,0.08)",
          borderRadius: "24px",
          padding: "20px",
          marginBottom: "30px",
          boxShadow: "0 10px 35px rgba(45,42,38,0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              background: "#F3EDE3",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#A97845",
            }}
          >
            <User size={21} />
          </div>

          <div>
            <div
              style={{
                fontSize: "15px",
                fontWeight: 600,
                color: "#2D2A26",
              }}
            >
              Your Design Profile
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#8A867E",
                marginTop: "3px",
              }}
            >
              Personalize your recommendations
            </div>
          </div>
        </div>

        <ChevronRight size={18} color="#A39D94" />
      </div>

      {/* Settings Sections */}
      {sections.map((section) => (
        <div key={section.title} style={{ marginBottom: "28px" }}>
          <h2
            style={{
              margin: "0 0 10px 4px",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#9A958C",
            }}
          >
            {section.title}
          </h2>

          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid rgba(45,42,38,0.08)",
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow: "0 8px 30px rgba(45,42,38,0.04)",
            }}
          >
            {section.items.map((item, index) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={
                    item.label === "House DNA"
                      ? onOpenHouseDNA
                      : undefined
                  }
                  style={{
                    width: "100%",
                    border: "none",
                    borderBottom:
                      index !== section.items.length - 1
                        ? "1px solid rgba(45,42,38,0.07)"
                        : "none",
                    background: "transparent",
                    padding: "18px",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "14px",
                      background: "#F5F1EA",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "#A97845",
                    }}
                  >
                    <Icon size={18} strokeWidth={1.8} />
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: 600,
                        color: "#2D2A26",
                        marginBottom: "4px",
                      }}
                    >
                      {item.label}
                    </div>

                    <div
                      style={{
                        fontSize: "12px",
                        lineHeight: 1.45,
                        color: "#8A867E",
                      }}
                    >
                      {item.description}
                    </div>
                  </div>

                  <ChevronRight
                    size={17}
                    color="#AAA49A"
                    strokeWidth={1.8}
                  />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* About */}
      <div
        style={{
          textAlign: "center",
          paddingTop: "8px",
          color: "#9A958C",
          fontSize: "12px",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "6px",
          }}
        >
          Graceful
        </div>

        <div>
          Your home, thoughtfully considered.
        </div>
      </div>
    </div>
  );
}