"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-14 bg-canvas/95 backdrop-blur-sm border-b border-hairline">
      <Container className="flex items-center justify-between h-full">
        <a href="/" className="text-lg font-bold tracking-tight text-ink">
          Flowboard
        </a>

        <nav className="hidden md:flex items-center gap-6">
          <a
            href="#features"
            className="text-sm font-medium text-ink-subtle hover:text-ink transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-ink-subtle hover:text-ink transition-colors"
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="text-sm font-medium text-ink-subtle hover:text-ink transition-colors"
          >
            Docs
          </a>
          <a
            href="/login"
            className="text-sm font-medium text-ink-subtle hover:text-ink transition-colors"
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
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-canvas border-b border-hairline px-6 pb-6 pt-2 space-y-4">
          <a
            href="#features"
            className="block text-sm font-medium text-ink-subtle"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-sm font-medium text-ink-subtle"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-sm font-medium text-ink-subtle"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-sm font-medium text-ink-subtle"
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
