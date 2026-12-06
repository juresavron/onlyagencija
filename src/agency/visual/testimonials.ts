import type { VisualMarketId } from "./copy";
import { latinTestimonials } from "./testimonials-latin.ts";
import { europeTestimonials } from "./testimonials-europe.ts";
import type { TestimonialId, TestimonialsCopy } from "./testimonials-types";

/** Operator-supplied feedback; public attribution is restricted to initials. */
export const TESTIMONIALS: readonly {
  id: TestimonialId;
  initials: string;
}[] = [
  { id: "ml", initials: "M. L." },
  { id: "sb", initials: "S. B." },
  { id: "cm", initials: "C. M." },
  { id: "eb", initials: "E. B." },
  { id: "am", initials: "A. M." },
];

const english: TestimonialsCopy = {
  title: "What creators say",
  attributionLabel: "Creator initials",
  translationNote: "",
  photoNote: "The photographs do not identify the testimonial authors.",
  creditLabel: "Photography credits",
  quotes: {
    ml: "I had plenty of ideas but no clear plan. Having a team help me organise my content made the whole process feel more manageable.",
    sb: "What I appreciated most was being able to say what I was comfortable with. I felt listened to from the first conversation.",
    cm: "The feedback was specific and useful. I came away knowing what to work on next, instead of trying to change everything at once.",
    eb: "Communication has been straightforward. I know who to contact, and I can ask questions without feeling awkward.",
    am: "I wanted support while keeping my own style. The suggestions felt tailored to me, and I still felt involved in every decision.",
  },
};

const testimonialsCopy: Record<VisualMarketId, TestimonialsCopy> = {
  ...latinTestimonials,
  ...europeTestimonials,
  "united-kingdom": english,
};

export function getTestimonialsCopy(marketId: string): TestimonialsCopy {
  if (!Object.hasOwn(testimonialsCopy, marketId)) {
    throw new Error("Unknown agency testimonial market.");
  }
  return testimonialsCopy[marketId as VisualMarketId];
}
