




import { useState } from "react";
import TabButton from "./TabButton";

export default function AboutMeWidget() {
  const [activeTab, setActiveTab] = useState("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <>
            <p className="text-[#d1d4dc] leading-relaxed ml-6 mr-3">
              Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
              working at this awesome company for 3 years now.
            </p>
            <p className="text-[#a7abb5] mt-4 leading-relaxed ml-6 mr-3">
              I was born and raised in Albany, NY & have been living in Santa
              Carla for the past 10 years with my wife Tiffany and 4-year-old
              twin daughters — Emma and Ella. Both of them are just starting
              school, so my calendar is usually blocked between 9–10 AM.
            </p>
          </>
        );
      case "experience":
        return (
          <p className="text-[#cfd2da] leading-relaxed ml-6 mr-3">
            I have 8+ years of experience in sales, managing CRM integrations
            and enterprise-level accounts successfully.
          </p>
        );
      case "recommended":
        return (
          <p className="text-[#cfd2da] leading-relaxed ml-6 mr-3">
            Dave is highly recommended for his client-first approach, strong
            communication, and leadership skills.
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-[#22252e] rounded-2xl p-6 w-full border border-[#2d3038]/70 
                    shadow-[6px_6px_16px_#0e1015,-6px_-6px_16px_#2e323c]
                    transition-all duration-300">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-5">
        {/* Left window icon */}
        <div className="flex items-center gap-3">
          <img
            src="/images/window.png"
            alt="window"
            className="w-5 opacity-90 translate-x-[-2px]"
          />
        </div>

        {/* Tabs */}
        <div
          className="flex justify-between bg-[#1a1d25] rounded-2xl p-2 
             shadow-[inset_3px_3px_6px_#0c0e13,inset_-3px_-3px_6px_#2b2e38]
             w-[92%] mx-auto"
        >
          <TabButton
            label="About Me"
            active={activeTab === "about"}
            onClick={() => setActiveTab("about")}
          />
          <TabButton
            label="Experiences"
            active={activeTab === "experience"}
            onClick={() => setActiveTab("experience")}
          />
          <TabButton
            label="Recommended"
            active={activeTab === "recommended"}
            onClick={() => setActiveTab("recommended")}
          />
        </div>
      </div>

      {/* Content */}
      <div className="h-40 overflow-y-auto text-sm no-scrollbar">
        {renderContent()}
      </div>
    </div>
  );
}







