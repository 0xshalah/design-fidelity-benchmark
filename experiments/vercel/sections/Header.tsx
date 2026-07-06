"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 bg-canvas border-b border-hairline">
      <Container className="flex items-center justify-between h-full">
        <a href="/" className="text-lg font-semibold text-ink">
          Flowboard
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            Docs
          </a>
          <a
            href="/login"
            className="text-sm font-medium text-ink-secondary hover:text-ink transition-colors duration-150"
          >
            Sign in
          </a>
          <Button href="/signup" variant="primary" size="sm">
            Start free
          </Button>
        </nav>

        <button
          className="md:hidden p-2 text-ink"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-canvas border-b border-hairline px-6 pb-6 pt-2 space-y-4">
          <a
            href="#features"
            className="block text-sm font-medium text-ink-secondary hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-sm font-medium text-ink-secondary hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-sm font-medium text-ink-secondary hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-sm font-medium text-ink-secondary hover:text-ink"
            onClick={() => setOpen(false)}
          >
            Sign in
          </a>
          <Button href="/signup" variant="primary" size="sm" className="w-full">
            Start free
          </Button>
        </div>
      )}
    </header>
  );
}
