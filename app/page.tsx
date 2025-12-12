"use client";

import { useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import { translations } from "@/lib/translations";

export default function Portfolio() {
  const [isDark, setIsDark] = useState<boolean | undefined>(undefined);
  const [language, setLanguage] = useState<"en" | "ru" | "uz" | undefined>(
    undefined
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);

  const t = translations[language || "en"];

  const toggleTheme = () => setIsDark((prev) => !prev);

  const scrollToSection = (section: string) => {
    setActiveSection(section);
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Load theme + language
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      setIsDark(savedTheme === "dark");
      const savedLang = localStorage.getItem("language");
      setLanguage((savedLang as "en" | "ru" | "uz") || "en");
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && isDark !== undefined) {
      document.documentElement.classList.toggle("dark", isDark);
      localStorage.setItem("theme", isDark ? "dark" : "light");
    }
  }, [isDark]);

  useEffect(() => {
    if (typeof window !== "undefined" && language !== undefined) {
      localStorage.setItem("language", language);
    }
  }, [language]);

  // scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (isDark === undefined || language === undefined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B132B] text-white text-2xl">
        {t.loading.loadings}
      </div>
    );
  }

  

  // 🎬 Animation variants
  const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 90 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.4, 0, 0.2, 1] },
    },
  };

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "dark bg-[#0B132B]" : "bg-white"
      }`}
    >
      <ScrollProgress scrollProgress={scrollProgress} />

      <Navigation
        isDark={isDark}
        language={language}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        toggleTheme={toggleTheme}
        setLanguage={setLanguage}
        scrollToSection={scrollToSection}
        t={t}
      />

      {/* Each section wrapped in motion.section */}
      <motion.section
        id="home"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <Hero isDark={isDark} t={t} scrollToSection={scrollToSection} />
      </motion.section>

      <motion.section
        id="about"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <About isDark={isDark} t={t} />
      </motion.section>

      <motion.section
        id="skills"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <Skills isDark={isDark} t={t} />
      </motion.section>

      <motion.section
        id="experience"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <Experience isDark={isDark} t={t} />
      </motion.section>

      <motion.section
        id="projects"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <Projects isDark={isDark} t={t} />
      </motion.section>

      <motion.section
        id="testimonials"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={{
          hidden: { opacity: 0, y: 40 },
          visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
          },
        }}
      >
        <Testimonials isDark={isDark} t={t} />
      </motion.section>

      <motion.section
        id="contact"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={fadeInUp}
      >
        <Contact isDark={isDark} t={t} />
      </motion.section>

      <Footer isDark={isDark} t={t} />
    </div>
  );
}
