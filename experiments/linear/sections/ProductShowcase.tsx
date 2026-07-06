"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

const items = [
  {
    title: "Visual project tracking",
    description:
      "See every task, deadline, and dependency at a glance. Drag to reprioritize. Filter by assignee, label, or status in one click.",
    image: null,
  },
  {
    title: "Real-time collaboration",
    description:
      "Edit docs together, comment on tasks, and mention teammates. Notifications surface what matters — nothing else.",
    image: null,
  },
];

export function ProductShowcase() {
  return (
    <section className="py-24 bg-surface-alt">
      <Container>
        <div className="space-y-24">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12`}
            >
              <div className="flex-1">
                <h3 className="text-[36px] font-semibold leading-[1.2] -tracking-[0.01em] text-text-primary mb-4">
                  {item.title}
                </h3>
                <p className="text-[18px] leading-[1.6] text-text-secondary">
                  {item.description}
                </p>
              </div>
              <div className="flex-1 w-full">
                <div className="aspect-[4/3] bg-muted rounded-lg border border-border flex items-center justify-center">
                  <span className="text-sm text-text-secondary">
                    Product screenshot
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
