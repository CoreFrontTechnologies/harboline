export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const GLOBAL_FAQS: FAQItem[] = [
  {
    id: "what-does-harborline-do",
    category: "Practice & Scope",
    question: "What does Harborline do?",
    answer:
      "Software, mobile, cloud, and digital engineering: discovery and technical planning, web applications, APIs and integrations, mobile apps, and cloud operations. Blockchain and Web3 engineering is a labeled option for sites, documentation hubs, and integration tooling.",
  },
  {
    id: "is-blockchain-whole-practice",
    category: "Practice & Scope",
    question: "Is blockchain engineering the whole practice?",
    answer:
      "No. It is one labeled capability, and it is only offered when the engagement includes that work. Community marketing is not offered.",
  },
  {
    id: "guarantees-ranking-uptime-latency",
    category: "Commitments & Limits",
    question: "Do you guarantee store ranking, uptime, or a latency result?",
    answer:
      "No. There is no guaranteed store ranking, no uptime commitment, and no production latency promise. A fictional target on the work page is labeled as a target.",
  },
  {
    id: "logos-testimonials-certifications-headcount",
    category: "Evidence & Claims",
    question: "Do you publish logos, testimonials, certifications, or a headcount?",
    answer:
      "No. None of those are established for this site, and this site does not invent them.",
  },
  {
    id: "legal-entity",
    category: "Company & Legal",
    question: "Who is the legal entity?",
    answer:
      "Harborline is a brand of Nxtfluencez LLC, a limited liability company registered in Delaware, United States. The company address is on this site and is not described as a visitor office.",
  },
  {
    id: "how-to-start",
    category: "Getting Started",
    question: "How do I start?",
    answer:
      "Use the contact page to draft a note. The form does not send email until an inbox is connected, and the page says so. A first note is not a free audit, and this site does not promise a proposal on a fixed clock.",
  },
];
