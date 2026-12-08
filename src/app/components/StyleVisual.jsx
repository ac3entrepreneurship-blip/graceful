"use client";

const styles = {
  modern: {
    name: "Modern",
    description: "Clean lines · intentional simplicity",
    visual: (
      <div className="style-visual modern-visual">
        <div className="modern-window" />
        <div className="modern-sofa" />
        <div className="modern-table" />
        <div className="modern-plant" />
      </div>
    ),
  },

  traditional: {
    name: "Traditional",
    description: "Timeless · refined · layered",
    visual: (
      <div className="style-visual traditional-visual">
        <div className="traditional-frame" />
        <div className="traditional-sofa" />
        <div className="traditional-lamp" />
        <div className="traditional-rug" />
      </div>
    ),
  },

  eclectic: {
    name: "Eclectic",
    description: "Collected · expressive · personal",
    visual: (
      <div className="style-visual eclectic-visual">
        <div className="eclectic-circle" />
        <div className="eclectic-square" />
        <div className="eclectic-arch" />
        <div className="eclectic-object" />
      </div>
    ),
  },

  minimalist: {
    name: "Minimalist",
    description: "Quiet · intentional · uncluttered",
    visual: (
      <div className="style-visual minimalist-visual">
        <div className="minimal-window" />
        <div className="minimal-bench" />
        <div className="minimal-line" />
      </div>
    ),
  },

  contemporary: {
    name: "Contemporary",
    description: "Current · sophisticated · balanced",
    visual: (
      <div className="style-visual contemporary-visual">
        <div className="contemporary-window" />
        <div className="contemporary-chair" />
        <div className="contemporary-table" />
      </div>
    ),
  },

  rustic: {
    name: "Rustic",
    description: "Natural · warm · grounded",
    visual: (
      <div className="style-visual rustic-visual">
        <div className="rustic-window" />
        <div className="rustic-table" />
        <div className="rustic-plant" />
        <div className="rustic-rug" />
      </div>
    ),
  },
};

export const STYLE_OPTIONS = [
  {
    key: "traditional",
    label: "Warm & traditional",
    description: styles.traditional.description,
  },
  {
    key: "modern",
    label: "Clean & modern",
    description: styles.modern.description,
  },
  {
    key: "eclectic",
    label: "Eclectic & layered",
    description: styles.eclectic.description,
  },
  {
    key: "minimalist",
    label: "Minimal & calm",
    description: styles.minimalist.description,
  },
];

export default function StyleVisual({ style }) {
  return styles[style]?.visual || null;
}