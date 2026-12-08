"use client";

import { Search, ArrowUpRight, Heart } from "lucide-react";

const categories = [
  "All",
  "Sofas",
  "Chairs",
  "Tables",
  "Lighting",
  "Rugs",
  "Decor",
];

const recommendations = [
  {
    id: 1,
    name: "Curved Linen Sofa",
    category: "Sofas",
    price: "$1,299",
    match: "94%",
    description:
      "Soft curves and natural texture for a warm, collected space.",
  },
  {
    id: 2,
    name: "Hand-Finished Oak Table",
    category: "Tables",
    price: "$849",
    match: "91%",
    description:
      "Warm oak tones that complement an organic, layered palette.",
  },
  {
    id: 3,
    name: "Sculptural Ceramic Lamp",
    category: "Lighting",
    price: "$285",
    match: "89%",
    description:
      "A subtle sculptural accent that adds character without visual clutter.",
  },
  {
    id: 4,
    name: "Handwoven Wool Rug",
    category: "Rugs",
    price: "$695",
    match: "87%",
    description:
      "Natural texture that grounds the room and softens hard surfaces.",
  },
];

export default function DiscoverScreen() {
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#F8F5EF",
        padding: "32px 20px 120px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Header */}

        <section style={{ marginBottom: "28px" }}>
          <p
            style={{
              margin: 0,
              marginBottom: "8px",
              fontSize: "11px",
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#B08D57",
              fontWeight: 600,
            }}
          >
            Discover
          </p>

          <h1
            style={{
              margin: 0,
              fontFamily: "Georgia, serif",
              fontSize: "clamp(34px, 7vw, 52px)",
              lineHeight: 1,
              fontWeight: 500,
              color: "#2D2A26",
            }}
          >
            Find pieces
            <br />
            that feel like you.
          </h1>

          <p
            style={{
              marginTop: "14px",
              maxWidth: "520px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#77736B",
            }}
          >
            Explore furniture and decor selected around
            your personal design direction.
          </p>
        </section>

        {/* Search */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "#FFFFFF",
            border: "1px solid #E8E2D8",
            borderRadius: "20px",
            padding: "15px 17px",
            boxShadow:
              "0 8px 25px rgba(45,42,38,0.05)",
            marginBottom: "18px",
          }}
        >
          <Search
            size={20}
            strokeWidth={1.7}
            color="#7E9587"
          />

          <input
            type="text"
            placeholder="Search furniture, lighting, decor..."
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              fontSize: "14px",
              color: "#2D2A26",
            }}
          />
        </div>

        {/* Categories */}

        <div
          style={{
            display: "flex",
            gap: "8px",
            overflowX: "auto",
            paddingBottom: "8px",
            marginBottom: "36px",
          }}
        >
          {categories.map((category, index) => (
            <button
              key={category}
              style={{
                flexShrink: 0,
                border: "1px solid #E8E2D8",
                background:
                  index === 0 ? "#2D2A26" : "#FFFFFF",
                color:
                  index === 0 ? "#FFFFFF" : "#5F5B53",
                borderRadius: "999px",
                padding: "9px 16px",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Recommendations */}

        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              marginBottom: "18px",
            }}
          >
            <div>
              <p
                style={{
                  margin: 0,
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#7E9587",
                  fontWeight: 600,
                }}
              >
                Curated for you
              </p>

              <h2
                style={{
                  margin: "5px 0 0",
                  fontFamily: "Georgia, serif",
                  fontSize: "28px",
                  fontWeight: 500,
                  color: "#2D2A26",
                }}
              >
                Recommended pieces
              </h2>
            </div>

            <button
              style={{
                border: "none",
                background: "transparent",
                color: "#7E9587",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              See all
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {recommendations.map((item) => (
              <article
                key={item.id}
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E8E2D8",
                  borderRadius: "24px",
                  overflow: "hidden",
                  boxShadow:
                    "0 8px 28px rgba(45,42,38,0.045)",
                }}
              >
                {/* Temporary image area */}

                <div
                  style={{
                    height: "220px",
                    background:
                      "linear-gradient(135deg, #E8E2D8, #F3F1EC)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#8A867E",
                    fontSize: "12px",
                  }}
                >
                  Product image
                </div>

                <div style={{ padding: "18px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                      gap: "10px",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "11px",
                          color: "#8A867E",
                        }}
                      >
                        {item.category}
                      </p>

                      <h3
                        style={{
                          margin: "5px 0",
                          fontSize: "15px",
                          fontWeight: 600,
                          color: "#2D2A26",
                        }}
                      >
                        {item.name}
                      </h3>
                    </div>

                    <button
                      aria-label="Save item"
                      style={{
                        border: "none",
                        background: "#F3F1EC",
                        width: "34px",
                        height: "34px",
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Heart
                        size={16}
                        strokeWidth={1.7}
                        color="#7E9587"
                      />
                    </button>
                  </div>

                  <p
                    style={{
                      fontSize: "12px",
                      lineHeight: 1.5,
                      color: "#77736B",
                      margin: "10px 0 14px",
                    }}
                  >
                    {item.description}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <strong
                      style={{
                        fontSize: "14px",
                        color: "#2D2A26",
                      }}
                    >
                      {item.price}
                    </strong>

                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 600,
                        color: "#B08D57",
                      }}
                    >
                      {item.match} match
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Recently searched */}

        <section style={{ marginTop: "42px" }}>
          <p
            style={{
              margin: 0,
              fontSize: "11px",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#7E9587",
              fontWeight: 600,
            }}
          >
            Your activity
          </p>

          <h2
            style={{
              margin: "5px 0 18px",
              fontFamily: "Georgia, serif",
              fontSize: "28px",
              fontWeight: 500,
              color: "#2D2A26",
            }}
          >
            Recently searched
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "9px",
            }}
          >
            {[
              "warm oak coffee table",
              "cream boucle sofa",
              "brass lighting",
            ].map((search) => (
              <button
                key={search}
                style={{
                  border: "1px solid #E8E2D8",
                  background: "#FFFFFF",
                  borderRadius: "999px",
                  padding: "10px 15px",
                  color: "#5F5B53",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {search}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}