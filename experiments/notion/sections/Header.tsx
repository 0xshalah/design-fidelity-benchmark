"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-[45px] bg-white border-b border-divider">
      <Container className="flex items-center justify-between h-full">
        <a href="/" className="text-sm text-ink">
          Flowboard
        </a>

        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#features"
            className="text-sm text-ink-secondary hover:text-ink transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm text-ink-secondary hover:text-ink transition-colors"
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="text-sm text-ink-secondary hover:text-ink transition-colors"
          >
            Docs
          </a>
          <a
            href="/login"
            className="text-sm text-ink-secondary hover:text-ink transition-colors"
          >
            Sign in
          </a>
          <Button href="/signup" size="sm">
            Start free
          </Button>
        </nav>

        <button
          className="md:hidden p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-white border-b border-divider px-6 pb-4 pt-2 space-y-3">
          <a
            href="#features"
            className="block text-sm text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-sm text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-sm text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-sm text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Sign in
          </a>
          <Button href="/signup" size="sm" className="w-full">
            Start free
          </Button>
        </div>
      )}
    </header>
  );
}
