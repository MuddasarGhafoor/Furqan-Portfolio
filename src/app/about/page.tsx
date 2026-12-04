import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageTransition } from "@/components/motion";
import { PageHeader } from "@/components/section";
import { Principles } from "@/components/sections/principles";
import { Story } from "@/components/sections/story";
import { Toolkit } from "@/components/sections/toolkit";
import { about } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Who Furqan Arshad is, how he works, and the tools he uses to build fast, dependable web products.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About"
        title="A developer who sweats the details"
        intro={about.statement}
        ribbon={["Detail-minded", "Performance first", "Accessible by default", "Design and code, together"]}
      />
      <Story index="01" />
      <Principles index="02" />
      <Toolkit index="03" />
      <CtaBand title="Sound like a good fit?" />
    </PageTransition>
  );
}
