import { Card, CardContent } from "@/components/ui/card";
import type { TranslationType } from "@/lib/translations";
import { useEffect, useRef, useState } from "react";

interface ExperienceProps {
  isDark: boolean;
  t: TranslationType;
}

export default function Experience({ isDark, t }: ExperienceProps) {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const experienceRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Initialize refs array
  useEffect(() => {
    experienceRefs.current = experienceRefs.current.slice(
      0,
      t.experience.items.length
    );
  }, [t.experience.items.length]);

  // Set up intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = experienceRefs.current.findIndex(
              (ref) => ref === entry.target
            );
            if (index !== -1 && !visibleItems.includes(index)) {
              setVisibleItems((prev) => [...prev, index]);
            }
          }
        });
      },
      { threshold: 0.2 }
    );

    experienceRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      experienceRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [visibleItems, t.experience.items.length]);

  // Helper function to set refs
  const setExperienceRef = (index: number) => (el: HTMLDivElement | null) => {
    experienceRefs.current[index] = el;
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className={`min-h-screen flex items-center py-20 px-4 relative overflow-hidden ${
        isDark
          ? "bg-gradient-to-br from-[#0B132B] to-[#1C2541]"
          : "bg-gradient-to-br from-gray-50 to-gray-100"
      }`}
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-[90%] opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#6FFFE9] rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <h2
          className={`text-4xl font-bold text-center mb-14 ${
            isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
          }`}
        >
          {t.experience.title}
        </h2>

        <div className="relative">
          {/* Modern timeline line with gradient */}
          <div
            className={`absolute left-4 md:left-1/2 top-0 bottom-0 w-1 transform md:-translate-x-1/2 ${
              isDark
                ? "bg-gradient-to-b from-[#5BC0BE] to-[#6FFFE9]"
                : "bg-gradient-to-b from-[#3A506B] to-[#5BC0BE]"
            }`}
          />

          <div className="space-y-6">
            {t.experience.items.map((item, index) => (
              <div
                key={index}
                ref={setExperienceRef(index)}
                className={`relative transition-all duration-1000 ${
                  index % 2 === 0 ? "md:pr-8 md:pl-0" : "md:pl-8"
                } ${
                  visibleItems.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Timeline dot with pulse animation when visible */}
                <div
                  className={`absolute left-4 md:left-1/2 top-6 w-6 h-6 rounded-full flex items-center justify-center transform md:-translate-x-1/2 z-10 ${
                    isDark ? "bg-[#1C2541]" : "bg-white"
                  }`}
                >
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      isDark ? "bg-[#6FFFE9]" : "bg-[#3A506B]"
                    } ${visibleItems.includes(index) ? "animate-ping" : ""}`}
                  ></div>
                </div>

                {/* Content card with hover effects */}
                <div
                  className={`ml-12 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"
                  }`}
                >
                  <Card
                    className={`relative overflow-hidden group ${
                      isDark
                        ? "bg-gradient-to-br from-[#0B132B] to-[#1C2541] border-[#3A506B]"
                        : "bg-white border-gray-200"
                    } border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
                  >
                    {/* Shine effect on hover */}
                    <div className="absolute inset-0 h-full w-full scale-125 opacity-0 transition duration-300 group-hover:opacity-30 group-hover:scale-100">
                      <div
                        className={`absolute top-0 left-0 h-full w-2 bg-gradient-to-r ${
                          isDark
                            ? "from-[#6FFFE9]/30 to-transparent"
                            : "from-[#5BC0BE]/30 to-transparent"
                        }`}
                      ></div>
                    </div>

                    <CardContent className="p-6 relative z-10">
                      <div
                        className={`flex flex-col md:flex-row justify-between items-start mb-4 gap-4 ${
                          index % 2 === 0 ? "md:flex-row-reverse" : ""
                        }`}
                      >
                        <div className="flex-1">
                          <h3
                            className={`text-xl font-bold mb-1 ${
                              isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
                            }`}
                          >
                            {item.title}
                          </h3>
                          <p
                            className={`font-medium ${
                              isDark ? "text-[#5BC0BE]" : "text-[#3A506B]"
                            }`}
                          >
                            {item.company}
                          </p>
                        </div>
                        <span
                          className={`text-sm px-3 py-1 rounded-full whitespace-nowrap ${
                            isDark
                              ? "bg-[#3A506B] text-[#6FFFE9]"
                              : "bg-[#5BC0BE] text-[#0B132B]"
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>
                      <p
                        className={`${
                          isDark ? "text-gray-300" : "text-gray-600"
                        } leading-relaxed`}
                      >
                        {item.description}
                      </p>

                      {/* Decorative corner accents */}
                      <div
                        className={`absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 ${
                          isDark ? "border-[#6FFFE9]" : "border-[#5BC0BE]"
                        } rounded-tr-lg`}
                      ></div>
                      <div
                        className={`absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 ${
                          isDark ? "border-[#6FFFE9]" : "border-[#5BC0BE]"
                        } rounded-bl-lg`}
                      ></div>
                    </CardContent>
                  </Card>

                  {/* Connector line for mobile */}
                  <div
                    className={`absolute -left-8 top-6 w-8 h-0.5 ${
                      isDark ? "bg-[#3A506B]" : "bg-gray-300"
                    } md:hidden`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center ${
          isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
        }`}
      >
        <div className="w-6 h-10 border-2 rounded-full flex justify-center">
          <div
            className={`w-1 h-3 mt-2 rounded-full ${
              isDark ? "bg-[#6FFFE9]" : "bg-[#0B132B]"
            } animate-bounce`}
          ></div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% {
            transform: scale(1);
          }
          33% {
            transform: scale(1.2);
          }
          66% {
            transform: scale(0.8);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
