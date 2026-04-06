import {
  Brain,
  MessageSquare,
  Shield,
  FileOutput,
  Activity,
  Lock,
  Target,
  Upload,
  ScanText,
  Sparkles,
  FileText,
  ShieldCheck,
  Key,
  Database,
  Layers,
  Cloud,
} from "lucide-react";

export const metrics = [
  { value: 100, suffix: "+", label: "CIMs Processed Monthly" },
  { value: 4, suffix: "", label: "PE Firms Onboarded" },
  { value: 2, suffix: " Min", prefix: "<", label: "Average Processing Time" },
  { value: 99.9, suffix: "%", label: "Platform Uptime" },
];

export const pipelineSteps = [
  {
    step: 1,
    title: "Upload CIM",
    description: "Drag & drop any CIM PDF format",
    icon: Upload,
  },
  {
    step: 2,
    title: "AI Extraction",
    description: "PyMuPDF + LLM-powered parsing",
    icon: ScanText,
  },
  {
    step: 3,
    title: "Intelligent Analysis",
    description: "RAG + FAISS vector embeddings",
    icon: Sparkles,
  },
  {
    step: 4,
    title: "Executive Report",
    description: "Automated PDF generation",
    icon: FileText,
  },
];

export const features = [
  {
    title: "AI-Powered Summarization",
    description:
      "LLM-driven extraction of key terms, risks, and financials from any CIM format with 98% accuracy.",
    icon: Brain,
  },
  {
    title: "RAG Document Q&A",
    description:
      "Ask natural language questions about any uploaded document with FAISS-powered retrieval augmented generation.",
    icon: MessageSquare,
  },
  {
    title: "AI Deal Scoring",
    description:
      "Proprietary 0-100 scoring algorithm analyzing financial health, market position, growth trajectory, and risk factors.",
    icon: Target,
  },
  {
    title: "Multi-Tenant Security",
    description:
      "Row-level security with complete tenant data isolation ensuring zero cross-contamination between firms.",
    icon: Shield,
  },
  {
    title: "Automated Report Generation",
    description:
      "Playwright-rendered executive PDF reports delivered in under 2 minutes, ready for investment committees.",
    icon: FileOutput,
  },
  {
    title: "MLOps Monitoring",
    description:
      "Real-time model performance tracking, drift detection, and automated alerting for pipeline health.",
    icon: Activity,
  },
  {
    title: "SOC2 Compliance",
    description:
      "Enterprise-grade security with OAuth2/JWT authentication and AES-256 encrypted data storage.",
    icon: Lock,
  },
];

export const securityBadges = [
  { title: "SOC2 Compliant", description: "Type II certified", icon: ShieldCheck },
  { title: "OAuth2 + JWT", description: "Enterprise SSO ready", icon: Key },
  { title: "Row-Level Security", description: "PostgreSQL RLS policies", icon: Database },
  { title: "AES-256 Encryption", description: "Data at rest & in transit", icon: Lock },
  { title: "Tenant Isolation", description: "Zero cross-contamination", icon: Layers },
  { title: "AWS Infrastructure", description: "Multi-AZ deployment", icon: Cloud },
];

export const testimonials = [
  {
    quote:
      "CIMez cut our CIM review time from 3 days to 2 hours. The AI summaries are remarkably accurate and our analysts can focus on what matters.",
    author: "VP, Growth Equity Fund",
    firm: "Top 50 PE Firm",
  },
  {
    quote:
      "The document Q&A feature alone justified the platform. Our analysts can query any CIM instantly instead of spending hours searching through pages.",
    author: "Managing Director",
    firm: "Mid-Market PE Firm",
  },
  {
    quote:
      "Finally, a tool that understands the nuance of PE due diligence. The automated reports are board-ready and the deal scoring saves us weeks.",
    author: "Principal",
    firm: "Lower Mid-Market PE",
  },
];

export const techStack = [
  "AWS",
  "Docker",
  "PostgreSQL",
  "Python",
  "PyMuPDF",
  "FAISS",
  "Playwright",
  "React",
  "Next.js",
  "OpenAI",
  "LangChain",
  "Redis",
];

export const dealPipelineData = [
  { stage: "Screening", count: 45, fill: "#0EA5E9" },
  { stage: "Analysis", count: 32, fill: "#22D3EE" },
  { stage: "Due Diligence", count: 18, fill: "#8B5CF6" },
  { stage: "Negotiation", count: 8, fill: "#A78BFA" },
  { stage: "Closed", count: 4, fill: "#06F5DC" },
];

export const riskData = [
  { category: "Market", score: 72 },
  { category: "Financial", score: 85 },
  { category: "Legal", score: 91 },
  { category: "Operational", score: 68 },
  { category: "Management", score: 78 },
];

export const dealScoreBreakdown = [
  { category: "Financial Health", score: 88, color: "#0EA5E9" },
  { category: "Market Position", score: 76, color: "#22D3EE" },
  { category: "Growth Trajectory", score: 82, color: "#8B5CF6" },
  { category: "Risk Profile", score: 71, color: "#A78BFA" },
  { category: "Management Quality", score: 90, color: "#06F5DC" },
];

export const chatMessages = [
  {
    role: "user" as const,
    content: "What are the key risk factors in this CIM?",
  },
  {
    role: "ai" as const,
    content:
      "Based on my analysis of the 47-page CIM for Acme Corp, the primary risk factors are:\n\n1. **Customer concentration** — top 3 clients represent 62% of revenue\n2. **Regulatory exposure** — pending FDA approval for 2 product lines\n3. **Key person dependency** — CTO holds critical IP knowledge\n\nOverall risk score: 72/100 (Moderate)",
  },
  {
    role: "user" as const,
    content: "Summarize the financial projections for the next 3 years.",
  },
  {
    role: "ai" as const,
    content:
      "**3-Year Financial Projections (Acme Corp):**\n\n- **Revenue**: $45M → $62M → $81M (CAGR: 34%)\n- **EBITDA**: $12M → $18M → $26M (margin expansion from 27% to 32%)\n- **FCF**: $8M → $13M → $19M\n\nKey assumptions: 15% organic growth + 2 tuck-in acquisitions. Capex remains <8% of revenue.",
  },
];
