"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-11 bg-surface-black text-white">
      <Container className="flex items-center justify-between h-full">
        <a href="/" className="text-[12px] font-normal text-white">
          Flowboard
        </a>

        <nav className="hidden md:flex items-center gap-5">
          <a
            href="#features"
            className="text-[12px] font-normal text-white/80 hover:text-white transition-colors duration-150"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-[12px] font-normal text-white/80 hover:text-white transition-colors duration-150"
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="text-[12px] font-normal text-white/80 hover:text-white transition-colors duration-150"
          >
            Docs
          </a>
          <a
            href="/login"
            className="text-[12px] font-normal text-white/80 hover:text-white transition-colors duration-150"
          >
            Sign in
          </a>
          <Button href="/signup" variant="dark" size="sm">
            Start free
          </Button>
        </nav>

        <button
          className="md:hidden p-2 text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </Container>

      {open && (
        <div className="md:hidden bg-surface-black px-6 pb-6 pt-2 space-y-4">
          <a
            href="#features"
            className="block text-[12px] font-normal text-white/80 hover:text-white"
            onClick={() => setOpen(false)}
          >
            Features
          </a>
          <a
            href="#pricing"
            className="block text-[12px] font-normal text-white/80 hover:text-white"
            onClick={() => setOpen(false)}
          >
            Pricing
          </a>
          <a
            href="/docs"
            className="block text-[12px] font-normal text-white/80 hover:text-white"
            onClick={() => setOpen(false)}
          >
            Docs
          </a>
          <a
            href="/login"
            className="block text-[12px] font-normal text-white/80 hover:text-white"
            onClick={() => setOpen(false)}
          >
            Sign in
          </a>
          <Button href="/signup" variant="dark" size="sm" className="w-full">
            Start free
          </Button>
        </div>
      )}
    </header>
  );
}
