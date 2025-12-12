import React, { useRef, useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import skillCategories from "../lib/skillCategories";
import type { TranslationType } from "@/lib/translations";

interface SkillsProps {
  isDark: boolean;
  t: TranslationType;
}

export default function Skills({ isDark, t }: SkillsProps) {
  const myDivRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("all");
  const [isExpanded, setIsExpanded] = useState(false);
  const [itemsToShow, setItemsToShow] = useState(14); // Default 7x2 for large screens

  // Calculate items to show based on screen size
  useEffect(() => {
    const calculateItemsToShow = () => {
      if (typeof window === "undefined") return 14;

      const width = window.innerWidth;
      if (width < 640) return 4; // 2x2 for mobile
      if (width < 768) return 6; // 3x2 for small
      if (width < 1024) return 10; // 5x2 for medium
      return 14; // 7x2 for large
    };

    const handleResize = () => {
      if (!isExpanded) {
        setItemsToShow(calculateItemsToShow());
      }
    };

    // Set initial value
    setItemsToShow(calculateItemsToShow());

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Clean up
    return () => window.removeEventListener("resize", handleResize);
  }, [isExpanded]);

  // Get filtered skills with global index for animation
  const getFilteredSkills = () => {
    let globalIndex = 0;
    const allSkills = skillCategories
      .map((category) =>
        category.data
          .filter((skill) => activeTab === "all" || category.key === activeTab)
          .map((skill) => ({
            ...skill,
            categoryKey: category.key,
            globalIndex: globalIndex++,
          }))
      )
      .flat();
    return allSkills;
  };

  const filteredSkills = getFilteredSkills();
  const hasMoreSkills = filteredSkills.length > itemsToShow;
  const hiddenSkillsCount = filteredSkills.length - itemsToShow;
  const skillsToDisplay = isExpanded
    ? filteredSkills
    : filteredSkills.slice(0, itemsToShow);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <section
        id="skills"
        className="min-h-screen flex items-start justify-center py-20 px-4"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className="flex justify-center align-center gap-10">
            <h2
              className={`text-4xl font-bold text-center mb-8 ${
                isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
              }`}
            >
              {t.skills.title}
            </h2>
          </div>

          <div className="flex justify-between mb-2 flex-wrap">
            {["all", "frontend", "backend", "wordpress", "design"].map(
              (tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tab);
                    setIsExpanded(false);
                  }}
                  className={`px-12 py-2 w-[18%] rounded-md capitalize transition-all duration-200 ${
                    activeTab === tab
                      ? isDark
                        ? "bg-[#6FFFE9] text-black font-semibold"
                        : "bg-[#0B132B] text-white font-semibold"
                      : isDark
                      ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {tab}
                </button>
              )
            )}
          </div>

          {/* Skills Grid */}
          <div ref={myDivRef} className="w-full flex justify-center">
            <Card
              className={`w-full max-w-[1400px] mx-auto ${
                isDark
                  ? "bg-gray-900 border-[#3A506B]"
                  : "bg-white border-gray-200"
              } transition-all duration-300 border shadow-sm rounded-lg`}
            >
              <CardContent
                className={`py-8 ${
                  isDark
                    ? "bg-slate-900"
                    : "bg-gray-50 shadow-[3px_0px_10px_2px_rgba(0,0,0,0.1),0px_0px_10px_1px_rgba(45,78,255,0.15)] rounded-lg"
                }`}
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:gap-y-7 xl:grid-cols-7 gap-y-5 gap-x-7 justify-items-center">
                  {skillsToDisplay.map((skill) => (
                    <div
                      key={`${skill.categoryKey}-${skill.name}`}
                      style={{ animationDelay: `${skill.globalIndex * 0.1}s` }}
                      className={`flex flex-col-reverse items-center justify-center
                        py-6
                        rounded-md
                        w-full max-w-[130px] sm:max-w-[150px] md:max-w-[160px] lg:max-w-[170px]
                        h-[120px] sm:h-[130px] md:h-[140px] lg:h-[150px]
                        text-sm sm:text-base md:text-lg lg:text-xl
                        gap-2 sm:gap-3 md:gap-4 lg:gap-2
                        opacity-90 hover:opacity-100
                        shadow-[6px_0px_5px_10px_rgba(0,0,0,0.1),0px_0px_10px_2px_rgba(45,78,255,0.15)]
                        hover:scale-105 hover:font-semibold hover:text-black transition-all duration-200 hover:bg-[#82fceabc] hover:cursor-pointer
                        ${
                          isDark
                            ? "bg-gray-800"
                            : "bg-white ring ring-gray-900/10"
                        }
                      `}
                    >
                      <span className="text-center">{skill.name}</span>
                      <img
                        src={skill.icon}
                        alt={skill.alt}
                        className="w-16 h-16 object-contain"
                        width="64"
                        height="64"
                        onError={(e) => {
                          // Fallback agar SVG yuklanmasa
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          target.nextElementSibling?.classList.remove("hidden");
                        }}
                      />
                      <div className="hidden w-16 h-16 bg-gray-300 rounded-lg flex items-center justify-center text-gray-600">
                        {skill.name.charAt(0)}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Expand/Collapse Button */}
                {hasMoreSkills && (
                  <div className="flex justify-start mt-10">
                    <button
                      onClick={toggleExpand}
                      className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                        isDark
                          ? "bg-gray-800 hover:bg-gray-700 text-[#6FFFE9]"
                          : "bg-gray-100 hover:bg-gray-200 text-[#0B132B]"
                      } hover:shadow-md`}
                    >
                      <span>
                        {isExpanded
                          ? t.skills.showLess || "Show Less"
                          : `${
                              t.skills.showMore || "Show"
                            } ${hiddenSkillsCount} ${
                              t.skills.moreSkills || "More"
                            }`}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
