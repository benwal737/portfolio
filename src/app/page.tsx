"use client";

import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SiLinkedin } from "react-icons/si";
import Link from "next/link";
import { useEffect, useState } from "react";

const TECH = [
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "GraphQL",
  "React",
  "Next.js",
  "Git",
];

export default function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="min-h-[calc(100vh-56px)] flex flex-col">
      <div
        className={`flex-1 flex flex-col justify-center max-w-[1200px] mx-auto w-full px-8 py-[72px] pb-12 transition-all duration-[600ms] ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* Overline */}
        <div className="text-[11px] tracking-[0.18em] uppercase text-primary font-medium mb-7">
          Software Engineer
        </div>

        {/* Name */}
        <h1
          className="font-bold leading-[0.92] tracking-[-0.04em] mb-9"
          style={{ fontSize: "clamp(52px, 10vw, 120px)" }}
        >
          Ben
          <br />
          <span className="text-primary">Wald</span>erman
          <span className="text-primary">.</span>
        </h1>

        {/* Tagline */}
        <p
          className="text-muted-foreground max-w-[520px] leading-[1.65] font-light italic mb-11"
          style={{ fontSize: "clamp(14px, 2vw, 18px)" }}
        >
          Building scalable backend systems and full-stack applications.
        </p>

        {/* CTA Row */}
        <div className="flex flex-wrap gap-3 items-center mb-14">
          <Link href="/projects">
            <Button className="px-5 py-2 h-auto text-xs tracking-[0.05em] rounded-md">
              View my work →
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="outline"
              className="px-5 py-2 h-auto text-xs tracking-[0.05em] rounded-md"
            >
              Get in touch
            </Button>
          </Link>
          <div className="flex gap-2 ml-2">
            <a
              href="mailto:benlwalderman@gmail.com"
              className="flex items-center justify-center w-9 h-9 border border-border rounded-md text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/in/benwalderman"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-9 h-9 border border-border rounded-md text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              title="LinkedIn"
            >
              <SiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/benwal737"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-9 h-9 border border-border rounded-md text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
              title="GitHub"
            >
              <FaGithub className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Stack Section */}
        <div className="border-t border-border pt-8">
          <div className="text-[10px] tracking-[0.16em] uppercase text-muted-foreground mb-4">
            Stack
          </div>
          <div className="flex flex-wrap gap-2">
            {TECH.map((tech) => (
              <span
                key={tech}
                className="text-[11px] px-2.5 py-0.5 border border-border rounded-full text-muted-foreground tracking-[0.04em]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
