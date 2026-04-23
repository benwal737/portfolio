"use client";

import React from "react";
import { ModeToggle } from "./mode-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="px-5 md:px-8 flex h-14 items-center justify-between gap-4 border-b border-border w-full bg-background z-50 sticky top-0">
      <Link href="/" className="shrink-0">
        <span className="text-[15px] font-bold tracking-tight">
          Ben Walderman<span className="text-primary">.</span>
        </span>
      </Link>
      <nav className="hidden md:flex items-center gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3 py-1.5 text-xs font-medium uppercase tracking-[0.06em] transition-colors ${
                isActive
                  ? "text-foreground underline underline-offset-4"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center">
        <ModeToggle />
      </div>
    </header>
  );
};

export default Header;
