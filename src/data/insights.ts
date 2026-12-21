export interface InsightArticle {
  slug: string;
  href: string;
  tag: string;
  title: string;
  openingStatement: string;
  summary: string;
  readingNote: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  keyTakeaways: string[];
  relatedSlug: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: "contract-before-latency",
    href: "/insights/contract-before-latency/",
    tag: "APIs & Specifications",
    title: "Write the API contract before you set a latency target.",
    openingStatement:
      "A latency number needs a named call, a baseline, and a test method, or it is only a preference.",
    summary:
      "Why teams should specify the interface, inputs, and error cases before attaching latency numbers — and how to keep a target separate from a delivered outcome.",
    readingNote: "Engineering note",
    sections: [
      {
        heading: "Complaints about speed start without a named call",
        paragraphs: [
          "Teams often start with a complaint that a product feels slow. In conversation, that complaint sounds clear, yet two engineers may be thinking of different endpoints, different payloads, or different failure paths.",
          "The more useful first document names the call, inputs, and error cases under discussion. Without an interface contract, a speed goal has nothing concrete to attach to.",
        ],
      },
      {
        heading: "Three separate pieces of information",
        paragraphs: [
          "A target belongs beside a baseline and a test method. These are three separate pieces of information: what was measured before, what the test is aiming for, and how the test is run.",
          "Folding them into one sentence is how a target gets retold as an outcome. Once a number is quoted without its test method, readers naturally assume it describes live production traffic.",
        ],
      },
      {
        heading: "Why the Harborline Work page stays fictional",
        paragraphs: [
          "The Work page uses a controlled fictional test to show the distinction between a baseline (800 ms) and a target (500 ms). The 300 ms difference and the 37.5 percent relative gap are arithmetic on that fictional pair.",
          "The calculation is not a success rate or production commitment. A real latency result would require the export, dates, and permission to publish. Until that evidence exists, the public example stays fictional.",
        ],
      },
    ],
    keyTakeaways: [
      "Name the API call, inputs, and error cases before setting a target.",
      "Keep the baseline, the target, and the test method as three separate fields.",
      "Never treat a test target or arithmetic gap as a production SLA or delivered result.",
    ],
    relatedSlug: "web3-has-a-boundary",
  },
  {
    slug: "web3-has-a-boundary",
    href: "/insights/web3-has-a-boundary/",
    tag: "Scope & Boundaries",
    title: "Keep blockchain work inside a named boundary.",
    openingStatement:
      "A site, a documentation hub, or integration tooling can be in scope without turning the whole practice into a blockchain shop.",
    summary:
      "How Harborline isolates blockchain and Web3 engineering as a clearly labeled capability rather than letting it define the entire practice.",
    readingNote: "Scope discipline note",
    sections: [
      {
        heading: "A broader engineering practice, not a blockchain-only shop",
        paragraphs: [
          "Harborline's broader work is software, mobile, cloud, and digital engineering. Teams come to an engineering practice for product discovery, web applications, APIs, mobile apps, and operational checklists.",
          "Blockchain and Web3 engineering is one labelled capability within that practice. It is not the description of the whole company, and it is never assumed for engagements that do not ask for it.",
        ],
      },
      {
        heading: "What is actually in scope when requested",
        paragraphs: [
          "When an engagement explicitly includes this work, the actual Web3 scope may be a public site explaining a product the client is willing to describe, a documentation hub the team can maintain, or integration tooling for a system the client is allowed to connect.",
          "The engagement must explicitly include that work in writing. Naming the artifact keeps the engineering concrete and testable.",
        ],
      },
      {
        heading: "What remains outside the boundary",
        paragraphs: [
          "Community marketing is outside the service boundary. Token-value claims, network availability promises, and certification claims are not offered.",
          "Writing the boundary down is the method, not evidence that a particular network project has been delivered. Both sides know what is being built and what is explicitly left out.",
        ],
      },
    ],
    keyTakeaways: [
      "Blockchain and Web3 engineering is offered only when explicitly included in the engagement.",
      "Scope is limited to named deliverables: a public site, a documentation hub, or integration tooling.",
      "Community marketing, token promotion, and network availability promises are excluded.",
    ],
    relatedSlug: "contract-before-latency",
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return INSIGHTS.find((article) => article.slug === slug);
}
