"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24 border-b border-hairline">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[720px] mx-auto text-center"
        >
          <h1 className="text-[48px] font-bold leading-[1.1] -tracking-[0.02em] text-ink">
            Plan less. Do more.
          </h1>
          <p className="mt-6 text-lg leading-[1.5] text-ink-subtle max-w-[600px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-10">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
          <p className="mt-4 text-sm text-ink-subtle">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
