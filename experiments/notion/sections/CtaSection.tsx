"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="py-24 bg-white border-t border-divider">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h2 className="text-[32px] font-semibold leading-[1.25] text-ink -tracking-[0.3px]">
            Start moving work today
          </h2>
          <p className="mt-3 text-lg leading-[1.5] text-ink-secondary">
            Join thousands of teams already using Flowboard. Free for 14 days.
          </p>
          <div className="mt-8">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
