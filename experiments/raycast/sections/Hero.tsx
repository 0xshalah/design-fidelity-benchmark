"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20">
      <div
        className="absolute inset-0 top-0 h-[50vh] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(255,99,99,0.2) 0%, rgba(255,99,99,0.05) 40%, transparent 70%)",
          filter: "blur(60px)",
          transform: "scale(1.2)",
        }}
      />
      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h1 className="text-[36px] sm:text-[44px] font-semibold leading-[1.15] text-ink -tracking-[0.3px]">
            Plan less. Do more.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.4] text-ink-secondary max-w-[500px] mx-auto">
            Flowboard brings your projects, docs, and team into one fast
            workspace. No setup. No overhead. Just work.
          </p>
          <div className="mt-6">
            <Button href="/signup" size="md">
              Start free trial
            </Button>
          </div>
          <p className="mt-2 text-[12px] text-ink-mute">
            Free 14-day trial. No credit card required.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
