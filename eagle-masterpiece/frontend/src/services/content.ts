import type { CompanyProfile } from "@/types/content";

export const companyProfile: CompanyProfile = {
  legal_name: "Eagle Masterpiece Limited",
  introduction: "Eagle Masterpiece Limited is a Lagos, Nigeria-based organisation connecting business insight, strategic thinking, professional development and social enterprise to support sustainable progress.",
  mission: "Proposed mission: to help organisations, professionals and communities make informed decisions, develop practical capabilities and pursue meaningful, sustainable growth.",
  vision: "Proposed vision: a future in which people and organisations are equipped to turn insight into responsible action and long-term value.",
  philosophy: "Our proposed philosophy is that durable progress begins with understanding the context, engaging stakeholders honestly and translating expertise into clear, practical action.",
  email: "",
  phone: "",
  address: "Lagos, Nigeria",
  core_values: [
    { id: "integrity", title: "Integrity", description: "Act responsibly, communicate honestly and maintain trust through consistent professional judgement.", ordering: 1 },
    { id: "excellence", title: "Excellence", description: "Pursue quality, relevance and disciplined execution in every piece of work.", ordering: 2 },
    { id: "innovation", title: "Innovation", description: "Approach familiar challenges with fresh thinking and useful, context-aware ideas.", ordering: 3 },
    { id: "collaboration", title: "Collaboration", description: "Work openly with people and organisations to understand needs and build shared solutions.", ordering: 4 },
    { id: "professionalism", title: "Professionalism", description: "Apply sound judgement, clear communication and accountable working practices.", ordering: 5 },
    { id: "social-responsibility", title: "Social Responsibility", description: "Consider the wider community and seek opportunities for inclusive, sustainable value.", ordering: 6 },
  ],
  social_links: [],
};

export type StaticService = {
  id: string;
  title: string;
  summary: string;
  description: string;
  keyAreas: string[];
  businessValue: string;
  proposed: true;
};

export const proposedServices: StaticService[] = [
  {
    id: "business-management",
    title: "Business and Management Consulting",
    summary: "Practical support for organisational development, management challenges and stronger business performance.",
    description: "This proposed service focuses on clarifying organisational priorities, understanding operational realities and identifying sensible improvements. Engagements may examine structures, processes, decision-making and ways of working across the organisation.",
    keyAreas: ["Organisational development", "Management challenges", "Business performance", "Process improvement", "Strategic decision-making"],
    businessValue: "A clearer understanding of business realities, more deliberate priorities and practical recommendations for teams to execute.",
    proposed: true,
  },
  {
    id: "financial-tax",
    title: "Financial and Tax Advisory",
    summary: "Clearer financial understanding and support for business-related financial and tax considerations.",
    description: "This proposed advisory area helps businesses frame financial questions, improve understanding of available information and consider the implications of financial and tax matters. It does not represent regulated representation or tax return submission unless specific scope and professional credentials are confirmed.",
    keyAreas: ["Financial understanding", "Management reporting", "Financial planning questions", "Tax-related business considerations", "Advisory conversations"],
    businessValue: "Better-informed decisions, improved financial visibility and a structured view of relevant considerations.",
    proposed: true,
  },
  {
    id: "strategic-planning",
    title: "Strategic Planning",
    summary: "Structured support for priorities, planning choices, opportunity assessment and longer-term objectives.",
    description: "This proposed service helps organisations move from broad ambition to a coherent plan. Work may include defining the planning context, examining opportunities and constraints, aligning stakeholders and translating priorities into workable actions.",
    keyAreas: ["Strategic context", "Priority setting", "Opportunity assessment", "Business planning", "Implementation alignment"],
    businessValue: "A shared direction, clearer choices and an actionable foundation for organisational progress.",
    proposed: true,
  },
  {
    id: "training-development",
    title: "Training and Professional Development",
    summary: "Practical learning experiences designed to strengthen professional knowledge and organisational capability.",
    description: "This proposed area includes learning programmes and facilitation focused on business understanding, financial knowledge, leadership and organisational development. Sessions can be shaped around participants, context and desired capability rather than a single standard curriculum.",
    keyAreas: ["Professional training", "Capacity building", "Financial awareness", "Organisational learning", "Custom workshops"],
    businessValue: "Relevant knowledge, stronger capabilities and greater confidence in applying learning to workplace situations.",
    proposed: true,
  },
  {
    id: "executive-coaching",
    title: "Executive Coaching and Negotiation",
    summary: "Focused support for leadership effectiveness, professional effectiveness and negotiation discussions.",
    description: "This proposed service provides structured space for leaders and professionals to clarify objectives, examine choices and prepare for demanding conversations. Negotiation support is advisory in nature and should be confirmed by engagement scope.",
    keyAreas: ["Leadership development", "Executive effectiveness", "Decision-making", "Negotiation preparation", "Professional development"],
    businessValue: "Greater clarity, more deliberate choices and improved readiness for leadership and negotiation situations.",
    proposed: true,
  },
  {
    id: "policy-political",
    title: "Policy and Political Consulting",
    summary: "Context-aware perspectives on policy questions, governance and institutional engagement.",
    description: "This proposed area covers policy analysis and informed perspectives for organisations considering governance or political and institutional environments. It is not presented as partisan representation or a guarantee of policy or political outcomes.",
    keyAreas: ["Policy analysis", "Governance perspectives", "Institutional context", "Stakeholder considerations", "Strategic engagement"],
    businessValue: "A more structured understanding of policy environments and the questions organisations should address before engagement.",
    proposed: true,
  },
];

export const impactFocusAreas = [
  { id: "community", title: "Community Development", description: "Proposed focus on practical ideas that respond to community needs and encourage inclusive participation." },
  { id: "youth", title: "Youth Development", description: "Proposed focus on learning, confidence and professional pathways for young people." },
  { id: "economic", title: "Economic Empowerment", description: "Proposed focus on financial understanding, enterprise capability and informed economic participation." },
  { id: "capacity", title: "Professional Capacity Building", description: "Proposed focus on knowledge, facilitation and organisational learning that strengthen capability." },
  { id: "leadership", title: "Leadership Development", description: "Proposed focus on responsible leadership, effective management and community contribution." },
];

export const projectCategories = [
  { id: "business-advisory", title: "Business Advisory", slug: "business-advisory", description: "Organisational and management advisory work." },
  { id: "financial-training", title: "Financial Training", slug: "financial-training", description: "Learning and financial capability programmes." },
  { id: "professional-development", title: "Professional Development", slug: "professional-development", description: "Leadership, workplace and capability development." },
  { id: "leadership-development", title: "Leadership Development", slug: "leadership-development", description: "Leadership and executive development engagements." },
  { id: "social-enterprise", title: "Social Enterprise", slug: "social-enterprise", description: "Responsible initiatives connecting enterprise and social value." },
  { id: "strategic-engagement", title: "Strategic Engagements", slug: "strategic-engagement", description: "Strategy, policy and institutional planning work." },
];

export const insightCategories = [
  { id: "business-strategy", title: "Business Strategy", slug: "business-strategy", description: "Proposed perspectives on strategic choices and organisational direction." },
  { id: "finance-accounting", title: "Finance and Accounting", slug: "finance-accounting", description: "Proposed perspectives on financial understanding and business decision-making." },
  { id: "taxation-policy", title: "Taxation and Policy", slug: "taxation-policy", description: "Proposed perspectives on tax and policy considerations for organisations." },
  { id: "leadership-management", title: "Leadership and Management", slug: "leadership-management", description: "Proposed perspectives on leadership, management and organisational effectiveness." },
  { id: "professional-development", title: "Professional Development", slug: "professional-development", description: "Proposed perspectives on learning, capability and professional growth." },
  { id: "social-enterprise", title: "Social Enterprise", slug: "social-enterprise", description: "Proposed perspectives on enterprise models and sustainable social value." },
];

export const proposedInsightTopics = [
  "Understanding the Importance of Strategic Planning in Business",
  "Understanding the Statement of Cash Flows under IAS 7",
  "How Tax Policy Changes Can Affect Businesses in Nigeria",
  "The Importance of Financial Knowledge in Business Decision-Making",
  "Building Effective Leadership and Management Capabilities",
  "The Role of Professional Development in Organisational Growth",
];

export const leadershipProfile = {
  name: "Olaoluwa Durojaiye",
  designation: "Leadership designation to be confirmed",
  biography: "Olaoluwa Durojaiye is associated with professional interests spanning financial and business advisory, strategic planning, management consulting, professional training, leadership development and organisational and community activities. Specific company responsibilities and qualifications should be confirmed before publication.",
};

