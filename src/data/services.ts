export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDefinition {
  slug: string;
  href: string;
  number: string;
  title: string;
  shortTitle: string;
  introduction: string;
  isSpecialistOption?: boolean;
  specialistLabel?: string;
  whoItIsFor: string;
  jobToBeDone: string;
  included: string[];
  notIncluded: string[];
  deliverables: string[];
  clientSupplies: string[];
  howCarriedOut: string[];
  howMeasured: string;
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "product-discovery",
    href: "/services/product-discovery/",
    number: "01",
    title: "Product discovery and technical planning",
    shortTitle: "Product discovery",
    introduction:
      "Decide what the software must do, for whom, and how the first release will be judged before build work starts.",
    whoItIsFor:
      "Product and engineering leads who have a goal and still need a written scope, a constraint list, and a way to tell a first release from a later one.",
    jobToBeDone:
      "Implementation drifts when the workflow, the data, and the acceptance checks are still verbal. Planning makes those choices readable.",
    included: [
      "A problem statement and the user jobs in scope.",
      "Constraints, including systems that must stay as they are.",
      "A first-release boundary and a later-release list.",
      "Technical risks and open questions in plain language.",
    ],
    notIncluded: [
      "Production code, which is scheduled as a separate service if the client wants it built.",
      "A launch date published on this website as a promise.",
      "A revenue forecast or a market-size claim.",
    ],
    deliverables: [
      "Discovery note.",
      "Scope boundary for the first release.",
      "Risk and question log.",
      "Suggested sequence for later engineering.",
    ],
    clientSupplies: [
      "The people who can describe the workflow.",
      "Existing product material they are willing to share.",
      "Decisions that are already settled, including claims the product must avoid.",
    ],
    howCarriedOut: [
      "Interview the people who will use or run the software.",
      "Write the jobs, the constraints, and the non-goals.",
      "Mark technical risks that would change the plan.",
      "Review the note with decision makers before build work is scheduled.",
    ],
    howMeasured:
      "The plan is useful when the team can point to what is in the first release, what is out, and which risks remain open. It is not scored as predicted revenue.",
    relatedSlugs: ["web-applications", "apis-integrations", "cloud-operations"],
    faqs: [
      {
        question: "Is discovery the same as a build?",
        answer:
          "No. Discovery produces the plan. A build is a later service, and only after the plan is accepted.",
      },
      {
        question: "Do you publish a standard turnaround for a plan?",
        answer:
          "No. Length depends on how much of the workflow is already documented. This site does not advertise a clock time.",
      },
    ],
  },
  {
    slug: "web-applications",
    href: "/services/web-applications/",
    number: "02",
    title: "Web application engineering",
    shortTitle: "Web applications",
    introduction:
      "Design and build a web application against an accepted scope, with acceptance notes the team can retest.",
    whoItIsFor:
      "Teams that need a browser-based product or internal tool and have a person who can accept the work.",
    jobToBeDone:
      "A web build drifts when pages, roles, and data rules are invented during implementation.",
    included: [
      "Application structure for the agreed workflows.",
      "Interface behavior tied to those workflows.",
      "Role and permission notes for the accounts in scope.",
      "Acceptance checks the client can run again.",
    ],
    notIncluded: [
      "Native mobile store releases, which are a separate service.",
      "A promised search ranking or traffic result.",
      "Copy or claims the client has not approved.",
    ],
    deliverables: [
      "Web application for the agreed scope.",
      "Acceptance checklist.",
      "Handover notes for the people who will run it.",
      "A list of known limits.",
    ],
    clientSupplies: [
      "The accepted scope, or the decisions still required to accept one.",
      "Accounts, content, and brand rules they want used.",
      "A person who can accept or reject the checklist.",
    ],
    howCarriedOut: [
      "Confirm the scope and the acceptance checks.",
      "Build the workflows inside that scope.",
      "Review the application against the checklist.",
      "Hand over the notes and the known limits.",
    ],
    howMeasured:
      "Progress is the set of agreed checks that pass and the list of checks still open. Traffic and revenue are not the measure of this service.",
    relatedSlugs: ["product-discovery", "apis-integrations", "cloud-operations"],
    faqs: [
      {
        question: "Can one engagement also include a mobile app?",
        answer:
          "Only when the mobile work is written into the scope. Mobile apps are a separate service, and store ranking is not part of either promise.",
      },
      {
        question: "Will you attach a performance number to the build?",
        answer:
          "Only as a written target with a test method, when you ask for one. A target is not a production commitment and not a result already achieved.",
      },
    ],
  },
  {
    slug: "apis-integrations",
    href: "/services/apis-integrations/",
    number: "03",
    title: "APIs and integrations",
    shortTitle: "APIs & integrations",
    introduction:
      "Specify and build the interfaces that let an agreed set of systems exchange data.",
    whoItIsFor:
      "Teams connecting a product they control to a payment, operations, or data system they are allowed to use.",
    jobToBeDone:
      "Integrations fail when the contract, the errors, and the owner of each field are still implied.",
    included: [
      "An API or integration contract for the systems in scope.",
      "Field definitions, error cases, and retry expectations.",
      "Implementation of the agreed contract.",
      "A test plan the client can repeat.",
    ],
    notIncluded: [
      "Access to a third party that has not approved the client.",
      "Reading data from systems the client does not control.",
      "A latency or availability figure treated as a production commitment.",
    ],
    deliverables: [
      "Interface contract.",
      "Implementation for the agreed flows.",
      "Test plan.",
      "Notes on failures the contract does not cover.",
    ],
    clientSupplies: [
      "Documentation or access for each system they are allowed to connect.",
      "Sample records that are safe to use in a test.",
      "The owner for each field that has a business meaning.",
    ],
    howCarriedOut: [
      "List the systems and the flows.",
      "Write the contract, including the error cases.",
      "Implement the flows the contract names.",
      "Run the test plan and record what is still open.",
    ],
    howMeasured:
      "The record that matters is which contract cases pass in the agreed test. A passing test is not a production commitment and not a description of live traffic.",
    relatedSlugs: ["web-applications", "cloud-operations", "product-discovery"],
    faqs: [
      {
        question: "Will you connect any vendor we name?",
        answer:
          "Only when you have the right to use that system and the work is in scope. Naming an integration is not a partnership with that vendor.",
      },
      {
        question: "Can the contract include a latency target?",
        answer:
          "It can, if the target and the test method are both written down. The work page shows a fictional target and explains the arithmetic. That example is not a delivered outcome.",
      },
    ],
  },
  {
    slug: "mobile-apps",
    href: "/services/mobile-apps/",
    number: "04",
    title: "Mobile apps",
    shortTitle: "Mobile apps",
    introduction:
      "Plan and build a mobile app for the platforms named in the scope, with no guaranteed store ranking.",
    whoItIsFor:
      "Teams that need an iOS app, an Android app, or both, and can provide the store accounts and the product decisions.",
    jobToBeDone:
      "Mobile projects stall when platform scope, device coverage, and store responsibilities wait until the upload.",
    included: [
      "App scope for the named platforms.",
      "The agreed screens and device behaviors.",
      "A test plan for the devices both sides agree to cover.",
      "Release notes for a build the client can submit from their own store account.",
    ],
    notIncluded: [
      "A guaranteed store ranking, feature placement, or review outcome.",
      "Publication under a store account the client's organization does not control.",
      "A claim that every device on the market was covered.",
    ],
    deliverables: [
      "App build for the agreed scope.",
      "Device test plan and the results of that plan.",
      "Release notes.",
      "Store steps that remain with the client's account holder.",
    ],
    clientSupplies: [
      "Store accounts they control.",
      "The platforms that are in scope.",
      "Reviewers who can accept the app behavior.",
    ],
    howCarriedOut: [
      "Name the platforms, roles, and store owner.",
      "Build the agreed flows.",
      "Run the device test plan.",
      "Prepare release notes and the store steps the account holder still takes.",
    ],
    howMeasured:
      "Judgement is whether the agreed device checks passed and whether each store step has an owner. Store ranking is not a measure, and none is promised.",
    relatedSlugs: ["apis-integrations", "product-discovery", "cloud-operations"],
    faqs: [
      {
        question: "Can you promise a high store ranking?",
        answer:
          "No. There is no guaranteed store ranking, feature placement, or review outcome.",
      },
      {
        question: "Do you publish the app under a Harborline account?",
        answer:
          "No. Submission stays on an account your organization controls, unless a written agreement names another arrangement.",
      },
    ],
  },
  {
    slug: "cloud-operations",
    href: "/services/cloud-operations/",
    number: "05",
    title: "Cloud, DevOps, and operations",
    shortTitle: "Cloud & operations",
    introduction:
      "Set up the environments, the release path, and the operating checks for software you are putting into use.",
    whoItIsFor:
      "Teams that can describe where the software should run and who will watch it after release.",
    jobToBeDone:
      "A build is hard to run when environments, releases, and alerts have no owner and no written check.",
    included: [
      "Environment and release design for the systems in scope.",
      "A staged deployment plan.",
      "Monitoring checks and the person meant to see them.",
      "Handover notes for routine operation.",
    ],
    notIncluded: [
      "An uptime commitment or any promised availability figure.",
      "A cloud-vendor certification or partnership badge.",
      "A staffing model, which this site does not publish.",
    ],
    deliverables: [
      "Environment notes.",
      "Staged deployment plan.",
      "Monitoring checklist.",
      "Handover notes.",
    ],
    clientSupplies: [
      "Cloud accounts they control.",
      "The environments they want kept separate.",
      "The people who will respond when a check fails.",
    ],
    howCarriedOut: [
      "Confirm accounts, environments, and owners.",
      "Write the release path.",
      "Add the monitoring checks the client agrees to watch.",
      "Walk through one staged release in the plan before the handover is called done.",
    ],
    howMeasured:
      "The work is complete when the deployment plan and monitoring checklist exist and name an owner. Those documents are not an uptime promise.",
    relatedSlugs: ["web-applications", "apis-integrations", "product-discovery"],
    faqs: [
      {
        question: "Do you offer an uptime commitment?",
        answer:
          "No. Harborline does not publish an uptime commitment or a production availability promise.",
      },
      {
        question: "Are you a certified partner of a cloud vendor?",
        answer: "No certification or partner status is claimed on this site.",
      },
    ],
  },
  {
    slug: "blockchain-web3",
    href: "/services/blockchain-web3/",
    number: "06",
    title: "Blockchain and Web3 engineering",
    shortTitle: "Blockchain & Web3",
    isSpecialistOption: true,
    specialistLabel: "Labeled specialist capability",
    introduction:
      "Build a site, a documentation hub, or integration tooling for a blockchain or Web3 subject, and only when the engagement includes that work.",
    whoItIsFor:
      "Teams that already know they need a public site, a documentation hub, or a specific integration, and want that slice named apart from the rest of the engineering.",
    jobToBeDone:
      "Web3 language gets attached to an entire engineering practice when the actual need is a site, a set of docs, or one integration.",
    included: [
      "A site that explains a product the client is willing to describe in public.",
      "A documentation hub the client can keep updating.",
      "Integration tooling for a system the client is allowed to connect.",
      "A written boundary that keeps this slice inside the engagement that named it.",
    ],
    notIncluded: [
      "Engagements that do not include this work.",
      "Community marketing.",
      "Token promotion.",
      "Claims that Harborline runs a community.",
      "Certification.",
      "Statements about token value.",
      "Promises of network availability.",
    ],
    deliverables: [
      "The site, documentation hub, or integration tooling named in the scope.",
      "An information architecture or interface contract for that slice.",
      "A boundary note stating what was left out.",
      "Handover notes for the people who will maintain it.",
    ],
    clientSupplies: [
      "The facts that may be published.",
      "Rights and access for any system the integration must touch.",
      "Written confirmation that this work is part of the engagement.",
    ],
    howCarriedOut: [
      "Confirm that the engagement includes this labelled option.",
      "Write the boundary: site, documentation hub, integration tooling, or the combination named in the scope.",
      "Build only inside that boundary.",
      "Review the result against the boundary note before handover.",
    ],
    howMeasured:
      "The slice is done when the named artifact matches the boundary note. Harborline does not measure this service with community size, token price, or network availability.",
    relatedSlugs: ["web-applications", "apis-integrations", "product-discovery"],
    faqs: [
      {
        question: "Is Harborline a blockchain company?",
        answer:
          "No. The practice is software, mobile, cloud, and digital engineering. Blockchain and Web3 engineering is one labelled capability, and it is only offered when the engagement includes that work.",
      },
      {
        question: "Do you run community marketing?",
        answer: "No. Community marketing is not a Harborline service.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
