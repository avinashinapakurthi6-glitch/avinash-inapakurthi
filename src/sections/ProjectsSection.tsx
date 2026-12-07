import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

const Github: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);


gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl: string;
  github: string;
}

export const ProjectsSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const projects: Project[] = [
    {
      id: 1,
      title: "ISRO Geostationary Space Weather Center",
      description:
        "An interactive space weather simulator that demonstrates geostationary satellite environments and space weather phenomena through visual simulations. Designed to make complex space science concepts easier to explore and understand.",
      image: "/images/project-isro-space-weather.png",
      tech: ["Space Science", "ML Forecasting", "TFT / XGBoost", "Telemetry"],
      liveUrl: "https://isro-geostationary-space-weather-ce.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
    {
      id: 2,
      title: "FinAura AI",
      description:
        "A smart financial platform designed to make wealth management and advisory services more accessible. It analyzes customers' investment behaviour and spending habits to provide personalized, timely, and data-driven financial insights and recommendations.",
      image: "/images/project-finaura.png",
      tech: ["FinTech", "AI", "Financial Analytics"],
      liveUrl: "https://finaura-rho.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
    {
      id: 3,
      title: "SafeLink Pro",
      description:
        "A women’s safety platform that enables real-time location tracking and instant safety alerts to parents or trusted contacts. Designed to improve personal security through live monitoring and emergency notifications.",
      image: "/images/project-safelink-pro.png",
      tech: ["Safety Tech", "Live GPS", "SOS Alerts", "Voice Guard"],
      liveUrl: "https://safelink-pro-gamma.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
    {
      id: 4,
      title: "AI Code Review Assistant",
      description:
        "An AI-powered code review platform that analyzes source code, identifies potential bugs, detects coding issues, and provides intelligent suggestions to improve code quality, readability, and performance.",
      image: "/images/project-ai-code-review.png",
      tech: ["AI", "Static Analysis", "Git Diff", "Code Quality"],
      liveUrl: "https://ai-code-review-assistant-rho-smoky.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
    {
      id: 5,
      title: "KSP-Sahayak",
      description:
        "An intelligent crime analytics platform designed to support law enforcement through conversational AI, criminal network analysis, crime pattern detection, and predictive insights. It helps investigators explore crime data, identify relationships, and make data-driven decisions for proactive crime prevention.",
      image: "/images/project-ksp-sahayak.png",
      tech: ["Crime Analytics", "Conversational AI", "Network Analysis", "Predictive Insights"],
      liveUrl: "https://ksp-sahayak-hack.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
    {
      id: 6,
      title: "Spam Email Detector using NLP",
      description:
        "An NLP-based application that analyzes email content and identifies whether a message is spam or legitimate. It uses natural language processing techniques to detect suspicious patterns and improve email security.",
      image: "/images/project-spam-detector.png",
      tech: ["NLP", "Naive Bayes", "TF-IDF", "Email Security"],
      liveUrl: "https://spam-email-detector-using-nlp.vercel.app/",
      github: "https://github.com/avinashinapakurthi6-glitch",
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const nextSlide = () => {
    setActiveIdx((prev) => (prev + 1) % projects.length);
  };

  const prevSlide = () => {
    setActiveIdx((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 text-cyber-cyan text-sm mb-4">
            Deployed Systems
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore a collection of live AI platforms, interactive simulations, and data-driven web applications.
          </p>
        </div>

        {/* Carousel Frame */}
        <div className="project-card relative max-w-5xl mx-auto glass rounded-2xl border border-cyber-border overflow-hidden cyber-border">
          <div className="grid lg:grid-cols-2 min-h-[420px]">
            {/* Visual Panel */}
            <a
              href={projects[activeIdx].liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${projects[activeIdx].title} live application`}
              className="group relative overflow-hidden h-64 sm:h-80 lg:h-auto bg-cyber-void border-b lg:border-b-0 lg:border-r border-cyber-border flex items-center justify-center"
            >
              <img
                src={projects[activeIdx].image}
                alt={`${projects[activeIdx].title} screenshot`}
                className="w-full h-full object-cover object-top transition-transform duration-700 scale-100 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-void/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-0 scanline opacity-20 pointer-events-none" />
            </a>

            {/* Details Panel */}
            <div className="p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-cyber-cyan uppercase tracking-widest mb-2 block">
                  Project {projects[activeIdx].id} of {projects.length}
                </span>
                <h3 className="text-3xl font-heading font-bold text-white mb-4 tracking-wide">
                  {projects[activeIdx].title}
                </h3>
                <p className="text-gray-400 text-base leading-relaxed mb-8">
                  {projects[activeIdx].description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {projects[activeIdx].tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/20 text-cyber-cyan text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action and Navigation button rows */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-cyber-border/50 pt-6">
                {/* Action links */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={projects[activeIdx].liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-cyber-cyan/15 border border-cyber-cyan/50 text-cyber-cyan hover:bg-cyber-cyan hover:text-cyber-void font-medium transition-colors cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={projects[activeIdx].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyber-navy border border-cyber-border text-gray-300 hover:border-cyber-cyan/40 hover:text-cyber-cyan transition-colors cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <button
                    onClick={prevSlide}
                    aria-label="Previous project"
                    className="p-2 rounded-lg bg-cyber-navy border border-cyber-border text-gray-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next project"
                    className="p-2 rounded-lg bg-cyber-navy border border-cyber-border text-gray-400 hover:text-cyber-cyan hover:border-cyber-cyan/50 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex justify-center gap-2 mt-6">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setActiveIdx(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIdx ? "w-8 bg-cyber-cyan" : "bg-cyber-cyan/30 hover:bg-cyber-cyan/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
