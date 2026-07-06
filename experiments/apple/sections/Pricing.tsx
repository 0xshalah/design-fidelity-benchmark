"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

const plans = [
  {
    name: "Starter",
    price: "Free",
    suffix: "",
    description: "Up to 3 projects, 5 team members, basic boards and docs.",
    cta: "Get started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$12",
    suffix: "/seat/month",
    description:
      "Unlimited projects, timelines, reports, and 50 GB storage.",
    cta: "Start trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Contact us",
    suffix: "",
    description: "SSO, dedicated support, custom roles, and on-premise option.",
    cta: "Talk to sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-canvas-parchment">
      <Container>
        <SectionHeader
          headline="Simple pricing. No surprises."
          subheadline="Start free. Upgrade when you grow."
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[960px] mx-auto"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, ease: "easeOut" },
                },
              }}
              className={`p-8 border flex flex-col ${
                plan.featured
                  ? "bg-primary text-white border-transparent shadow-product"
                  : "bg-canvas text-ink border-hairline rounded-[18px]"
              }`}
            >
              {plan.featured && (
                <span
                  className="text-[14px] font-semibold leading-[1.29] text-white/70 mb-2 uppercase tracking-[0.05em]"
                  style={{ letterSpacing: "-0.224px" }}
                >
                  Most popular
                </span>
              )}
              <h3
                className="text-[21px] font-semibold leading-[1.19]"
                style={{ letterSpacing: "0.231px" }}
              >
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span
                  className="text-[34px] font-semibold leading-[1.47]"
                  style={{ letterSpacing: "-0.374px" }}
                >
                  {plan.price}
                </span>
                {plan.suffix && (
                  <span
                    className="text-[14px] leading-[1.43] opacity-70"
                    style={{ letterSpacing: "-0.224px" }}
                  >
                    {plan.suffix}
                  </span>
                )}
              </div>
              <p
                className="mt-4 text-[17px] leading-[1.47] opacity-80 flex-1"
                style={{ letterSpacing: "-0.374px" }}
              >
                {plan.description}
              </p>
              <div className="mt-8">
                <Button
                  variant={plan.featured ? "dark" : "primary"}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
