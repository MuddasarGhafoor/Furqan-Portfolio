/*
 * PLACEHOLDER quotes, written as examples of the tone to aim for.
 * Replace every one with a real quote (and permission) before the site goes live.
 */

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Furqan rebuilt our dashboard in six weeks, and it's the first version our customers actually complimented. He asked the right questions early and never missed a demo.",
    name: "Sarah Mitchell",
    role: "Head of Product, B2B SaaS startup",
  },
  {
    quote:
      "Clear communication, clean code and a real eye for detail. Our new store loads in under a second and the team edits it without help.",
    name: "Ahmed Raza",
    role: "Founder, e-commerce brand",
  },
  {
    quote:
      "He picked up our codebase quickly and left it better than he found it: typed, tested and documented. I'd happily work with him again.",
    name: "Daniel Okafor",
    role: "Engineering lead, digital agency",
  },
];
