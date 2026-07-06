"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[720px] mx-auto text-center"
        >
          <h1 className="text-[40px] sm:text-[48px] font-bold leading-[1.2] text-ink -tracking-[0.4px]">
            Plan less. Do more.
          </h1>
          <p className="mt-4 text-lg leading-[1.55] text-ink-secondary max-w-[600px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-8">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
          <p className="mt-3 text-sm leading-[1.4] text-ink-muted">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
