import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
import { PageHeader } from "@/components/section";
import { Principles } from "@/components/sections/principles";
import { Story } from "@/components/sections/story";
import { Toolkit } from "@/components/sections/toolkit";
import { about, profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Who Furqan Arshad is, how he works, and the tools he uses to build fast, dependable web products.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        crumb="About · Furqan Arshad"
        title="A developer who sweats the details"
        intro={about.statement}
        tag={{ title: "About", lines: [profile.location, "3+ years building", "BS Software Engineering"] }}
      />
      <Story />
      <Principles />
      <Toolkit />
      <CtaBand title="Sound like a good fit?" />
    </PageTransition>
  );
}
