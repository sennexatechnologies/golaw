export const firm = {
  name: "G.A. Okumu & Co. Advocates",
  wordmark: "G.A. Okumu & Co.",
  city: "Mombasa, Kenya",
  address: ["5th Floor, TSS Building", "Nkrumah Road, Mombasa", "Kenya"],
  hours: "Monday–Friday, 8.00 am–5.00 pm",
  email: "graceokumu2@gmail.com",
  phones: [
    { label: "+254 722 829 168", href: "tel:+254722829168" },
    { label: "+254 735 515 291", href: "tel:+254735515291" },
  ],
  directions:
    "https://www.google.com/maps/search/?api=1&query=TSS%20Building%2C%20Nkrumah%20Road%2C%20Mombasa%2C%20Kenya",
  homepage: {
    headline: "Clarity in complexity.",
    emphasis: "Counsel with purpose.",
    intro:
      "Legal advice and representation for individuals, families and businesses. Based in Mombasa, grounded in Kenyan law.",
    firmHeading: "Good counsel starts with understanding.",
    firmIntro:
      "G.A. Okumu & Co. Advocates is a Mombasa law firm advising individuals, families and businesses. We help clients understand their legal position and make informed decisions about what to do next.",
  },
};

export const navigation = [
  { label: "The Firm", href: "/about-us/" },
  { label: "Our People", href: "/our-people/" },
  { label: "Practice Areas", href: "/practice-areas/" },
  { label: "Insights", href: "/insights/" },
  { label: "Contact", href: "/contact-us/" },
];

export type Practice = {
  slug: string;
  name: string;
  icon: "family" | "property" | "business" | "disputes" | "banking" | "immigration";
  summary: string;
  overview: string;
  concerns: { title: string; text: string }[];
  related: string;
};

// The six practice names match the firm's public site. Review the expanded descriptions before launch.
export const practices: Practice[] = [
  {
    slug: "family-law",
    name: "Family Law",
    icon: "family",
    summary: "Legal guidance when family circumstances change.",
    overview:
      "Family matters can be deeply personal. Start by identifying the decision you need to make, what is already agreed, and where you need advice. The firm can discuss your circumstances and explain which questions to address first.",
    concerns: [
      {
        title: "Changes in a relationship",
        text: "Ask about the legal questions that arise when a couple separates or when arrangements between family members need to change.",
      },
      {
        title: "Arrangements for children",
        text: "Explain the practical arrangements in place and where you need guidance on making, reviewing or formalising them.",
      },
      {
        title: "Family property and finances",
        text: "Bring a general description of the assets, obligations or financial arrangements that are relevant to your enquiry.",
      },
    ],
    related: "preparing-for-your-first-legal-conversation",
  },
  {
    slug: "property-law",
    name: "Property Law",
    icon: "property",
    summary: "Advice on property transactions, ownership and leases.",
    overview:
      "Whether you are acquiring, selling or leasing property, it is worth understanding what you are agreeing to before committing. The firm advises on property matters for individuals and businesses in Kenya.",
    concerns: [
      {
        title: "Buying or selling",
        text: "Discuss the property, your stage in the transaction and the key checks and documents the matter may call for.",
      },
      {
        title: "Ownership and interests in land",
        text: "Ask what records or agreements may be relevant to understanding an ownership or title issue.",
      },
      {
        title: "Leases and occupation",
        text: "Bring any proposed or existing lease and identify the terms, deadlines or obligations you would like to discuss.",
      },
    ],
    related: "before-you-commit-to-a-property-transaction",
  },
  {
    slug: "corporate-law",
    name: "Corporate Law",
    icon: "business",
    summary: "Counsel for businesses on company and commercial matters.",
    overview:
      "A commercial decision often has legal consequences that outlast the deal itself. The firm advises businesses on company matters and reviews agreements in light of the practical aims of a transaction.",
    concerns: [
      {
        title: "Company structure and governance",
        text: "Discuss how your business is organised, how decisions are made and what needs to change.",
      },
      {
        title: "Commercial agreements",
        text: "Identify the purpose of the agreement and ask about the allocation of obligations, risk and responsibility.",
      },
      {
        title: "Business transactions",
        text: "Outline the parties, expected timetable and main commercial terms so the scope of advice can be agreed.",
      },
    ],
    related: "questions-before-signing-a-commercial-agreement",
  },
  {
    slug: "civil-law",
    name: "Civil Law",
    icon: "disputes",
    summary: "Advice and representation in civil disputes.",
    overview:
      "A dispute is easier to assess when the facts, documents and desired outcomes are clear. The firm advises on civil matters and can discuss possible next steps based on the nature and stage of a disagreement.",
    concerns: [
      {
        title: "Assessing a dispute",
        text: "Prepare a brief chronology, identify the parties and keep any correspondence or notices that bear on the dispute.",
      },
      {
        title: "Exploring resolution",
        text: "Discuss the practical outcome you are seeking and whether there is room for a negotiated resolution.",
      },
      {
        title: "Existing proceedings",
        text: "Tell the firm promptly if there is a hearing date, a deadline or a document that requires a response.",
      },
    ],
    related: "preparing-for-your-first-legal-conversation",
  },
  {
    slug: "banking-finance",
    name: "Banking & Finance",
    icon: "banking",
    summary: "Legal advice on financing arrangements and documents.",
    overview:
      "Financing documents define how money is made available, what it costs and what happens if obligations are not met. The firm advises on banking and finance matters and can help you identify what needs closer review.",
    concerns: [
      {
        title: "Financing arrangements",
        text: "Identify the purpose of the financing, the parties involved and whether proposed terms have already been issued.",
      },
      {
        title: "Security and guarantees",
        text: "Explain whether any assets or guarantees are proposed and who would be undertaking the obligations.",
      },
      {
        title: "Document review",
        text: "Ask about the terms that matter most to your circumstances, including conditions, repayment and changes to the arrangement.",
      },
    ],
    related: "questions-before-signing-a-commercial-agreement",
  },
  {
    slug: "immigration-law",
    name: "Immigration Law",
    icon: "immigration",
    summary: "Guidance on immigration matters for individuals and organisations.",
    overview:
      "Immigration questions often involve several parties and deadlines. The firm advises individuals, families and organisations on immigration matters connected with Kenya.",
    concerns: [
      {
        title: "Living or working in Kenya",
        text: "Describe the reason for your stay and the timing you have in mind. Ask about the steps and documents relevant to your circumstances.",
      },
      {
        title: "Organisational enquiries",
        text: "Explain the role, location and timescale involved when a business is planning a move or engagement.",
      },
      {
        title: "Existing applications",
        text: "Note the type and stage of your application and any correspondence or deadlines. Do not include passport details in an initial enquiry.",
      },
    ],
    related: "preparing-for-your-first-legal-conversation",
  },
];

export type Person = {
  slug: string;
  name: string;
  designation: string;
  portrait?: string;
  biography: string[];
  qualifications?: string[];
  admission?: string;
  practices: string[];
};

// Add only approved profiles. Portraits can be local files such as /images/name.webp.
export const people: Person[] = [];

export const approach = [
  {
    title: "Understand the matter",
    text: "Start with the circumstances, the people involved and the decision you need to make.",
  },
  {
    title: "Explain the options",
    text: "Discuss the available routes, their practical implications and the questions that still need answers.",
  },
  {
    title: "Agree the next step",
    text: "Set a clear scope for further advice or representation before proceeding.",
  },
];

export type Insight = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  author?: string;
  publishedAt?: string;
  sections: { title: string; text: string }[];
};

export const insights: Insight[] = [
  {
    slug: "preparing-for-your-first-legal-conversation",
    category: "Working with an advocate",
    title: "Preparing for your first legal conversation",
    excerpt: "A short guide to organising the facts and getting more from an initial conversation.",
    readTime: "3 min read",
    sections: [
      {
        title: "Start with the decision you need to make",
        text: "Write down what prompted you to seek advice now. You might need to respond to a letter, review a proposed agreement or understand your options before an important conversation. A clear question is more useful than a long account at this stage.",
      },
      {
        title: "Put the key events in order",
        text: "Make a brief timeline of the events that led to your enquiry. Note any notices, appointments or response dates that apply. Keep the original documents so you can refer to them if the advocate asks, but do not send them in your first message.",
      },
      {
        title: "Ask how the engagement will work",
        text: "Ask what the first meeting can cover, how the firm will check for conflicts and when the scope and cost of any further work can be agreed. Leave the conversation knowing what information is needed and who will take the next step.",
      },
    ],
  },
  {
    slug: "before-you-commit-to-a-property-transaction",
    category: "Property",
    title: "Before you commit to a property transaction",
    excerpt: "What to gather, and what to ask, before reviewing the terms of a property deal.",
    readTime: "3 min read",
    sections: [
      {
        title: "Identify the property and the people involved",
        text: "Gather the basic description of the property and the names of the parties you are dealing with. Note whether an agent or another representative is involved. Explain whether the transaction is a purchase, a sale or a lease, and how far it has progressed.",
      },
      {
        title: "Separate what was discussed from what is written",
        text: "List the price, deposit, proposed timetable and any conditions as you understand them. Compare this list with the written offer or draft agreement. Highlight anything that is missing, unclear or different from what you expected.",
      },
      {
        title: "Agree the questions for review",
        text: "Ask your advocate what should be checked before you pay money or sign. Mention any deadline imposed by the other party, and do not assume that the same checks apply to every transaction.",
      },
    ],
  },
  {
    slug: "questions-before-signing-a-commercial-agreement",
    category: "Commercial",
    title: "Three questions before signing a commercial agreement",
    excerpt: "A practical starting point for a discussion about commercial terms and obligations.",
    readTime: "3 min read",
    sections: [
      {
        title: "Who is responsible for what?",
        text: "Check that the parties and responsibilities reflect the deal you intended to make. Write down who will supply what, when payment is due, and who will confirm that the work or delivery has been accepted.",
      },
      {
        title: "What happens if the plan changes?",
        text: "Discuss likely changes to the timing, price or scope. Ask how changes will be agreed, what happens if delivery is delayed, and whether a missed milestone has consequences elsewhere in the agreement.",
      },
      {
        title: "How does the agreement end?",
        text: "Review the intended term, any renewal and the ways either side can bring the relationship to a close. Include the obligations that might continue afterwards, such as returning property or settling unpaid amounts, in the questions you take to your advocate.",
      },
    ],
  },
];
