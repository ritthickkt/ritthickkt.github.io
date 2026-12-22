import './WorkExperience.css'
import Experience from "./Experience"

import dpn from '/src/assets/logos/dpn.png'
import galaxy from '/src/assets/logos/galaxy.png'
import ladder from '/src/assets/logos/ladder.png'

/*
 * Company logos: drop a file into src/assets/logos/, import it here, and pass it
 * as ExperienceLogo. Rows without one (IBM, for now) fall back to a monogram tile.
 */

function WorkExperience() {
  return (
    <div className="experience-stack">
      <Experience
        ExperienceCompany="Imagina (formerly DPN Group)"
        ExperienceLogo={dpn}
        ExperienceMeta="Full-time · Sydney, Australia"
        ExperienceTitle="AI Engineer"
        ExperienceDate="May 2026 - Present"
        ExperienceDescription={[
          "Embed with finance, HR, sales, property and recruiting teams to learn how they work, then build around it: 38 applications used by 70+ staff and customers, with the first 10 in production within 4 months.",
          { lead: "Onboarding and offboarding, with HR:", text: "Mapped how people join and leave, then replaced a six-sheet spreadsheet with one guided form that sets day-one app access, adds Microsoft 365 groups and schedules induction from live calendars. Leavers lose access to every app at once. Refined it through feedback from HR and new starters." },
          { lead: "Property reporting, with the CFO and Treasury:", text: "Replacing manual PropertyMe exports with live reporting. Properties across three states now sync every 15 minutes, so portfolios can be rebalanced between managers." },
          { lead: "CRM integration gateway:", text: "Designed one secure route into the Mercury CRM for every app, with encrypted tokens, per-app permissions, logged calls and idempotent writes, so a repeated request never creates a duplicate record." },
          { lead: "Shared platform:", text: "Built single sign-on with Microsoft Entra ID, per-person app access, a Neon PostgreSQL data layer, and shared npm packages and a design system that new Next.js apps start from." },
          { lead: "AI adoption:", text: "Shipped an AI assistant that answers from verified company knowledge and an MCP server that tracks agent work; AI-assisted automations cut 7+ hours a week of manual work in finance and property." },
        ]}
      />
      <Experience
        ExperienceCompany="Ladder Inc"
        ExperienceLogo={ladder}
        ExperienceMeta="Contract · Sydney, Australia"
        ExperienceTitle="Forward Deployed Engineer"
        ExperienceDate="Jan 2026 - Present"
        ExperienceDescription={[
          { lead: "AI companion for aged care (Python, FastAPI, Docker, AWS Bedrock):", text: "One of two engineers on its long-term memory, live on AWS within 5 days of the first commit. Led the distillation engine, which turns each conversation into structured records that the companion uses next time, running on an open-weight LLM." },
          "Built its guardrails and evaluation: the model only proposes changes, code runs 11 checks before anything is saved, and a golden test set is re-run after each prompt change.",
          "Containerised the client's companion engine and AI planner, which steers each reply, and hosted them on AWS Fargate.",
          "Building its mainland China version: added Qwen and Doubao model providers, Mandarin prompts, output checks and a Mandarin golden test set, for a planned Alibaba Cloud setup that keeps data in China.",
          { lead: "Charity-giving platform:", text: "Co-built and launched in 5 weeks as one of two engineers, leading the donor and charity portals (Next.js, PostgreSQL, AWS), with an append-only payment ledger and full audit trail." },
          "Ran AWS CDK and CI/CD for the charity and companion platforms: 94 production deploys, 2,300+ automated tests.",
          { lead: "VouchPay:", text: "Co-built and shipped a payment-transparency app for construction businesses, live on the App Store and Google Play with 20+ users (React Native, Node.js/TypeScript, MongoDB, AWS)." },
          "Built its role-based access across six stakeholder groups and time-based invoice state machine; wrote 66 of 176 backend integration tests and fixed 90+ bugs, including data-loss issues.",
        ]}
      />
      <Experience
        ExperienceCompany="IBM"
        ExperienceMeta="Internship · Sydney, Australia"
        ExperienceTitle="AI Technology Consultant Intern"
        ExperienceDate="Jan 2026 - Feb 2026"
        ExperienceDescription={[
          "Developed a generative AI transformation strategy in a cross-functional team, using technical gap analysis and user segmentation to prioritise use cases for AI augmentation versus full automation.",
        ]}
      />
      <Experience
        ExperienceCompany="Galaxy Technology Services"
        ExperienceLogo={galaxy}
        ExperiencePlate
        ExperienceMeta="Internship · Remote, India"
        ExperienceTitle="AI Product Developer Intern"
        ExperienceDate="Aug 2025 - Dec 2025"
        ExperienceDescription={[
          "Built voice agents on LiveKit, combining Azure speech services, a RAG pipeline and a FastAPI backend to answer spoken questions, and MCP servers with n8n and Activepieces for multi-step agent workflows.",
        ]}
      />
    </div>
  )
}

export default WorkExperience
