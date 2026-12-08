"use client";

import { useState } from "react";

import HomeScreen from "./components/screens/HomeScreen";
import DiscoverScreen from "./components/screens/DiscoverScreen";
import SettingsScreen from "./components/screens/SettingsScreen";

import HouseDNAConsultant from "./components/HouseDNAConsultant";
import PageTransition from "./components/PageTransition";
import BottomNavigation from "./components/BottomNavigation";
import WalkthroughScreen from "./components/screens/WalkthroughScreen";

export default function Page() {
  const [currentTab, setCurrentTab] = useState("walkthrough");
  const [walkthroughStarted, setWalkthroughStarted] = useState(false);

  return (
    <div
      className="min-h-screen bg-ivory"
      style={{
        paddingBottom: "150px",
      }}
    >
      {currentTab === "home" && (
        <PageTransition key="home">
          <HomeScreen
            onStartDesign={() => {
              setWalkthroughStarted(false);
              setCurrentTab("walkthrough");
            }}
          />
        </PageTransition>
      )}

      {currentTab === "search" && (
        <PageTransition key="search">
          <DiscoverScreen />
        </PageTransition>
      )}

      {currentTab === "walkthrough" && !walkthroughStarted && (
        <PageTransition key="walkthrough-intro">
          <WalkthroughScreen onBegin={() => setWalkthroughStarted(true)} />
        </PageTransition>
      )}

      {walkthroughStarted && (
        <div
          style={{
            display: currentTab === "walkthrough" ? "block" : "none",
          }}
        >
          <HouseDNAConsultant />
        </div>
      )}

      {currentTab === "settings" && (
        <PageTransition key="settings">
          <SettingsScreen
            onOpenHouseDNA={() => {
              setWalkthroughStarted(false);
              setCurrentTab("walkthrough");
            }}
          />
        </PageTransition>
      )}

      <BottomNavigation
        activeTab={currentTab}
        onChange={setCurrentTab}
      />
    </div>
  );
}
