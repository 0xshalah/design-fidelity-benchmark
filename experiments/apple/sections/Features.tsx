"use client";

import { motion } from "framer-motion";
import { Columns3, FileText, CalendarDays, BarChart3 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const features = [
  {
    icon: Columns3,
    title: "Drag-and-drop boards",
    description:
      "Move tasks across columns in one click. Customize stages, add labels, and set due dates without leaving the board.",
  },
  {
    icon: FileText,
    title: "Live docs",
    description:
      "Write, edit, and comment together. Every change saves instantly and stays in history.",
  },
  {
    icon: CalendarDays,
    title: "Timeline view",
    description:
      "See how work fits together. Drag to adjust dates and spot blockers before they happen.",
  },
  {
    icon: BarChart3,
    title: "Built-in reports",
    description:
      "Track velocity, burndown, and cycle time. Share charts with one click.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

export function Features() {
  return (
    <section id="features" className="py-20 bg-canvas">
      <Container>
        <SectionHeader
          headline="Everything your team needs to ship"
          subheadline="Kanban boards, docs, timelines, and reports — all synced in real time."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              className="bg-canvas border border-hairline rounded-[18px] p-6"
            >
              <feature.icon
                size={24}
                className="text-primary mb-4"
                strokeWidth={1.5}
              />
              <h3
                className="text-[17px] font-semibold leading-[1.24] text-ink"
                style={{ letterSpacing: "-0.374px" }}
              >
                {feature.title}
              </h3>
              <p
                className="mt-2 text-[17px] leading-[1.47] text-ink-muted-80"
                style={{ letterSpacing: "-0.374px" }}
              >
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
