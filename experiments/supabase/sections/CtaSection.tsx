"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaSection() {
  return (
    <section className="py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-[640px] mx-auto text-center"
        >
          <h2
            className="text-[36px] sm:text-[48px] font-medium leading-[1.1] text-ink"
            style={{ letterSpacing: "-1.44px" }}
          >
            Start moving work today
          </h2>
          <p className="mt-4 text-lg font-normal leading-[1.55] text-ink-mute">
            Join thousands of teams already using Flowboard. Free for 14 days.
          </p>
          <div className="mt-10">
            <Button href="/signup" size="lg">
              Start free trial
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
