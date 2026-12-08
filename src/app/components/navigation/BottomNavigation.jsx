"use client";

import {
  Home,
  Search,
  Sparkles,
  Settings
} from "lucide-react";

export default function BottomNavigation({
  currentTab,
  setCurrentTab,
}) {
  const tabs = [
    {
      id: "home",
      icon: Home,
      label: "Home",
    },
    {
      id: "discover",
      icon: Search,
      label: "Discover",
    },
    {
      id: "design",
      icon: Sparkles,
      label: "Design",
    },
    {
      id: "settings",
      icon: Settings,
      label: "Settings",
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg">

      <div className="max-w-md mx-auto flex justify-around py-3">

        {tabs.map((tab) => {

          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex flex-col items-center transition-all ${
                currentTab === tab.id
                  ? "text-[#B08D57]"
                  : "text-gray-400"
              }`}
            >
              <Icon size={24} />

              <span className="text-xs mt-1">
                {tab.label}
              </span>

            </button>
          );
        })}

      </div>

    </div>
  );
}