"use client";

import { Mail, Zap, Layers, Trash2, Settings, Link as LinkIcon } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";

export function FeaturesSection() {
  const features = [
    {
      icon: Mail,
      title: "Multiple Accounts",
      description: "Manage multiple Gmail and Outlook accounts in one unified app.",
      delay: 0.05,
    },
    {
      icon: Zap,
      title: "Auto Categorization",
      description: "Smart AI automatically categorizes emails into Tech, Jobs, Social, and more.",
      delay: 0.1,
    },
    {
      icon: Layers,
      title: "Redesigned Mail Thread UI",
      description: "Clean, modern interface makes reading and managing conversations effortless.",
      delay: 0.15,
    },
    {
      icon: Trash2,
      title: "Bulk Unsubscribe",
      description: "Unsubscribe from 1000+ emails in just one click.",
      delay: 0.2,
    },
    {
      icon: Settings,
      title: "Smart Cleanup",
      description: "Intelligent cleanup based on customizable parameters and rules.",
      delay: 0.25,
    },
    {
      icon: LinkIcon,
      title: "Inbox Integration",
      description: "Works seamlessly with Gmail and Outlook without disrupting your workflow.",
      delay: 0.3,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24 dark:bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center" delay={0}>
          <h2 className="text-4xl font-extrabold text-foreground sm:text-6xl">
            Powerful Features
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-xl font-medium text-muted">
            Everything you need to take control of your inbox and boost productivity.
          </p>
        </AnimatedSection>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <AnimatedSection
                key={index}
                className="group relative rounded-[2rem] border border-accent-light bg-white p-8 shadow-sm transition-all hover:shadow-lg hover:border-accent dark:bg-foreground/5 dark:border-accent-light/10"
                delay={feature.delay}
              >
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-accent/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative z-10">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-accent-light text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-foreground">{feature.title}</h3>
                  <p className="mt-4 text-base font-medium text-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
