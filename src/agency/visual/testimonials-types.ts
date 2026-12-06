export type TestimonialId = "ml" | "sb" | "cm" | "eb" | "am";

export type TestimonialsCopy = {
  title: string;
  attributionLabel: string;
  translationNote: string;
  photoNote: string;
  creditLabel: string;
  quotes: Record<TestimonialId, string>;
};
