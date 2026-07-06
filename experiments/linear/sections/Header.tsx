"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16 bg-white/80 backdrop-blur-md border-b border-border">
      <Container className="flex items-center justify-between h-full">
        <a href="/" className="text-lg font-semibold text-text-primary">
          Flowboard
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Docs
          </a>
          <a
            href="/login"
            className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            Sign in
          </a>
          <Button href="/signup" size="sm">
            Start free
          </Button>
        </nav>

        <button
          className="md:hidden p-2 text-text-primary"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-white border-b border-border px-6 pb-6 pt-2 space-y-4">
          <a
            href="#features"
            className="block text-sm font-medium text-text-secondary"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-sm font-medium text-text-secondary"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-sm font-medium text-text-secondary"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-sm font-medium text-text-secondary"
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
