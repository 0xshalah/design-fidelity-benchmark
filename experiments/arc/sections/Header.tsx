"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-16">
      <Container className="flex items-center justify-between h-full">
        <div className="flex items-center w-full bg-canvas-white/70 backdrop-blur-[20px] saturate-[180%] border border-hairline rounded-[20px] px-3 py-2 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
          <a href="/" className="text-lg font-semibold text-ink">
            Flowboard
          </a>

          <nav className="hidden md:flex items-center gap-8 ml-auto mr-6">
            <a
              href="#features"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              Pricing
            </a>
            <a
              href="/docs"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              Docs
            </a>
            <a
              href="/login"
              className="text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
            >
              Sign in
            </a>
            <Button href="/signup" size="sm">
              Start free
            </Button>
          </nav>

          <button
            className="md:hidden ml-auto p-2 text-ink"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {open && (
        <div className="md:hidden bg-canvas-white/90 backdrop-blur-[20px] border-b border-hairline px-6 pb-6 pt-2 space-y-4 mt-2 mx-6 rounded-[16px] shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
          <a
            href="#features"
            className="block text-[13px] font-medium text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-[13px] font-medium text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-[13px] font-medium text-ink-secondary"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-[13px] font-medium text-ink-secondary"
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
