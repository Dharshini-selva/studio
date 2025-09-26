"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Hand, Languages } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/lessons", label: "Lessons" },
  { href: "/translator", label: "Translator" },
  { href: "/progress", label: "Progress" },
  { href: "/settings", label: "Settings" },
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 hidden w-full border-b bg-background/95 backdrop-blur-sm md:block">
      <div className="container flex h-16 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Hand className="h-6 w-6 text-primary" />
          <span className="font-bold">SignSpeak AI</span>
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-foreground/80",
                pathname === item.href
                  ? "text-foreground"
                  : "text-foreground/60"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
