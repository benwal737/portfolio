"use client";

import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";
import Link from "next/link";
import Carousel from "@/components/Carousel";
import { FaGithub } from "react-icons/fa";
import { useState, useEffect } from "react";

const projects = [
  {
    num: "01",
    title: "SlugTrail",
    subtitle: "Parking Solutions Platform",
    period: "Apr – Jun 2025",
    category: "Full Stack",
    award: "1st place, UCSC capstone",
    description:
      "Microservices-based parking management system with 9 GraphQL services, each with dedicated PostgreSQL databases. Includes role-specific applications for drivers, enforcement officers, and administrators.",
    bullets: [
      "Permit management and vehicle registration",
      "Automated license plate recognition (OCR)",
      "Ticket processing and Stripe payments",
      "Zone-based pricing management",
      "9 GraphQL microservices with dedicated PostgreSQL DBs",
      "CI/CD pipelines with Docker and GitLab",
      "Deployed to Oracle Cloud with nginx, 99% test coverage",
    ],
    images: [
      { src: "/landing.png", alt: "Landing", id: 1 },
      { src: "/admin.png", alt: "Admin", id: 2 },
      { src: "/action.png", alt: "Action", id: 3 },
      { src: "/assistant.png", alt: "Assistant", id: 4 },
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "GraphQL",
      "Docker",
      "Oracle Cloud",
      "Next.js",
      "React",
      "Stripe",
    ],
    demo: "https://slugtrail.link",
    github: null,
  },
  {
    num: "02",
    title: "Rep Radar",
    subtitle: "Workout Tracking Platform",
    period: "",
    category: "Web App",
    award: null,
    description:
      "Fitness tracking app with customizable workout templates, live set logging, and progress analytics.",
    bullets: [
      "Live workout sessions with on-the-fly weight/rep adjustments",
      "Smart rest timer with haptic feedback and quick presets",
      "Reusable workout templates with exercise blocks",
      "Progress dashboard with streaks and workout history",
      "PostgreSQL database with Prisma ORM",
      "Clerk authentication with webhook-based user onboarding",
    ],
    images: [
      { src: "/rep-radar-landing.png", alt: "Landing", id: 1 },
      { src: "/rep-radar-workout.png", alt: "Workout", id: 2 },
      { src: "/rep-radar-progress.png", alt: "Progress", id: 3 },
    ],
    technologies: [
      "TypeScript",
      "PostgreSQL",
      "Clerk",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
    demo: "https://rep-radar-jet.vercel.app/",
    github: "https://github.com/benwal737/rep-radar",
  },
  {
    num: "03",
    title: "Werewolf",
    subtitle: "Multiplayer Web Game",
    period: "Jun – Aug 2025",
    category: "Web App",
    award: null,
    description:
      "Browser-based social deduction game with real-time multiplayer gameplay and role-driven mechanics.",
    bullets: [
      "Real-time multiplayer with synchronized game state",
      "Dynamic UI that adapts to player roles and game phases",
      "Live game chat and player actions",
      "Socket.IO WebSocket backend managing 20+ concurrent connections",
      "Real-time state synchronization across all players",
    ],
    images: [
      { src: "/werewolf-home.png", alt: "Home", id: 1 },
      { src: "/lobby.png", alt: "Lobby", id: 2 },
    ],
    technologies: [
      "TypeScript",
      "Node.js",
      "Socket.IO",
      "Next.js",
      "React",
      "Tailwind CSS",
    ],
    demo: "https://playwerewolf.online",
    github: "https://github.com/benwal737/werewolf",
  },
];

export default function Projects() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-[calc(100vh-56px)] pt-0">
      <div
        className={`max-w-[1200px] mx-auto px-8 py-16 pb-24 transition-all duration-500 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        {/* Header */}
        <div className="mb-16">
          <div className="text-[11px] tracking-[0.18em] uppercase text-primary font-medium mb-3">
            Work
          </div>
          <h1
            className="font-bold tracking-[-0.04em] leading-none"
            style={{ fontSize: "clamp(36px, 6vw, 72px)" }}
          >
            Projects.
          </h1>
        </div>

        {/* Project List */}
        <div className="flex flex-col">
          {projects.map((project, index) => {
            const isOpen = expanded === index;
            return (
              <div
                key={index}
                className="border-t border-border py-8"
              >
                {/* Collapsed Row */}
                <div
                  onClick={() => setExpanded(isOpen ? null : index)}
                  className="group grid grid-cols-[60px_1fr_auto] gap-6 items-start cursor-pointer"
                >
                  {/* Number */}
                  <div className="text-[11px] text-muted-foreground tracking-[0.1em] pt-1">
                    {project.num}
                  </div>

                  {/* Title + Tech */}
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3 mb-1.5">
                      <h2
                        className="font-bold tracking-[-0.03em] group-hover:text-primary transition-colors"
                        style={{ fontSize: "clamp(22px, 3.5vw, 38px)" }}
                      >
                        {project.title}
                      </h2>
                      <span className="text-[13px] text-muted-foreground font-light italic">
                        {project.subtitle}
                      </span>
                      {project.award && (
                        <span className="text-[10px] px-2.5 py-0.5 border border-primary rounded-full text-primary tracking-[0.04em]">
                          {project.award}
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2.5 py-0.5 border border-border rounded-full text-muted-foreground tracking-[0.04em]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right side info */}
                  <div className="flex flex-col items-end gap-2 pt-1">
                    {project.period && (
                      <span className="text-[11px] text-muted-foreground tracking-[0.04em] whitespace-nowrap">
                        {project.period}
                      </span>
                    )}
                    <span className="text-[11px] text-muted-foreground tracking-[0.04em]">
                      {project.category}
                    </span>
                    <span
                      className={`text-xl text-muted-foreground leading-none transition-all duration-200 group-hover:text-primary ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </div>
                </div>

                {/* Expanded Content */}
                <div
                  className={`overflow-hidden transition-all duration-[450ms] ease-out ${
                    isOpen ? "max-h-[9000px] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="pt-8 grid grid-cols-[60px_1fr] gap-6">
                    <div />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                      {/* Carousel */}
                      <div>
                        <Carousel
                          items={project.images}
                          baseWidth={600}
                          autoplay={false}
                          loop={true}
                        />
                      </div>

                      {/* Description */}
                      <div>
                        <p className="text-sm text-muted-foreground leading-[1.8] font-light mb-5">
                          {project.description}
                        </p>
                        <ul className="list-none p-0 mb-7 space-y-1.5">
                          {project.bullets.map((bullet, bi) => (
                            <li
                              key={bi}
                              className="text-[13px] text-muted-foreground leading-[1.7] flex gap-2.5 items-start"
                            >
                              <span className="text-primary shrink-0 mt-0.5">
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-2.5">
                          {project.demo && (
                            <Button
                              asChild
                              className="px-5 py-2 h-auto text-xs tracking-[0.05em] rounded-md"
                            >
                              <Link
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                Live Demo
                              </Link>
                            </Button>
                          )}
                          {project.github && (
                            <Button
                              asChild
                              variant="outline"
                              className="px-5 py-2 h-auto text-xs tracking-[0.05em] rounded-md"
                            >
                              <Link
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <FaGithub className="w-3.5 h-3.5" />
                                View Code
                              </Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* Closing border */}
          <div className="border-t border-border" />
        </div>
      </div>
    </div>
  );
}
