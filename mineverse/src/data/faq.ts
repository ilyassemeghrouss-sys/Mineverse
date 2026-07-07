export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "How do I access resources?",
    answer:
      "Click any \"Get Instant Access\" button on the page. You'll be guided through a short, quick process to unlock the full resource library.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes — access to the resource library is free. Just follow the steps shown after clicking the access button.",
  },
  {
    question: "How often is it updated?",
    answer:
      "New mods, texture packs, and maps are added regularly as they're released and tested by the community.",
  },
  {
    question: "Do I need Java or Bedrock?",
    answer:
      "Most resources are available for both editions. Each resource page notes which edition(s) it supports so you can grab the right version.",
  },
];
