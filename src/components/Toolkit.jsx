import './Toolkit.css'
import { useEffect, useRef, useState } from 'react'
import Dock from './Dock.jsx'

import typescript from '/src/assets/icons/typescript.svg'
import javascript from '/src/assets/icons/javascript.svg'
import python from '/src/assets/icons/python.svg'
import react from '/src/assets/icons/react.svg'
import nextjs from '/src/assets/icons/nextjs.svg'
import expo from '/src/assets/icons/expo.svg'
import tailwind from '/src/assets/icons/tailwind.svg'
import nodejs from '/src/assets/icons/nodejs.svg'
import fastapi from '/src/assets/icons/fastapi.svg'
import postgresql from '/src/assets/icons/postgresql.svg'
import mongodb from '/src/assets/icons/mongodb.svg'
import supabase from '/src/assets/icons/supabase.svg'
import qdrant from '/src/assets/icons/qdrant.svg'
import aws from '/src/assets/icons/aws.svg'
import claude from '/src/assets/icons/claude.svg'

/*
 * Each logo is a self-contained app-icon tile — a brand-coloured squircle with
 * the mark inside — so it fills the dock slot edge to edge. They're generated
 * by scripts/generate-icons.mjs; see that file to add or regenerate one.
 *
 * `kind` and `about` describe the tool; `uses` is where I've put it to work,
 * one { where, what } per place.
 */
const tools = [
  {
    logo: typescript,
    name: 'TypeScript',
    kind: 'Language',
    about: 'JavaScript with static types, so whole classes of bugs are caught before the code runs.',
    uses: [
      { where: 'Imagina', what: 'The 38 Next.js apps and the shared npm packages they start from.' },
      { where: 'VouchPay', what: 'The Node.js backend, covered by 176 integration tests.' },
    ],
  },
  {
    logo: javascript,
    name: 'JavaScript',
    kind: 'Language',
    about: 'The language of the web, in the browser and on the server.',
    uses: [
      { where: 'Orbit & Code Snippet', what: 'Two VS Code extensions: a coding-time tracker and a snippet-sharing tool.' },
      { where: 'Chat App', what: 'A group chat built with React, Electron and Firebase.' },
    ],
  },
  {
    logo: python,
    name: 'Python',
    kind: 'Language',
    about: 'My go-to for AI work: LLM pipelines, retrieval, evaluation and APIs.',
    uses: [
      { where: 'Ladder', what: 'Long-term memory and the distillation engine for an aged-care AI companion.' },
      { where: 'Agentic RAG', what: 'Multi-hop retrieval agent and its 420-question evaluation harness.' },
      { where: 'Galaxy', what: 'Voice agents on LiveKit with a RAG pipeline.' },
    ],
  },
  {
    logo: react,
    name: 'React',
    kind: 'Frontend',
    about: 'Component-based UI library behind nearly every interface I build, this site included.',
    uses: [
      { where: 'Imagina', what: 'A shared design system that every new app starts from.' },
      { where: 'Ladder', what: 'Donor and charity portals for the charity-giving platform.' },
    ],
  },
  {
    logo: nextjs,
    name: 'Next.js',
    kind: 'Frontend framework',
    about: 'React framework with routing, server rendering and API routes built in.',
    uses: [
      { where: 'Imagina', what: '38 apps used by 70+ staff and customers, behind one Microsoft Entra ID sign-on.' },
      { where: 'Ladder', what: 'Charity-giving platform, launched in 5 weeks as one of two engineers.' },
    ],
  },
  {
    logo: expo,
    name: 'React Native',
    kind: 'Mobile',
    about: 'React for native iOS and Android apps from one codebase, built and shipped with Expo.',
    uses: [
      { where: 'VouchPay', what: 'Payment-transparency app for construction, live on the App Store and Google Play.' },
    ],
  },
  {
    logo: tailwind,
    name: 'Tailwind',
    kind: 'Styling',
    about: 'Utility-first CSS that keeps styling next to the markup it affects.',
    uses: [
      { where: 'React & Next.js', what: 'Styling layer for my React and Next.js interfaces.' },
    ],
  },
  {
    logo: nodejs,
    name: 'Node.js',
    kind: 'Backend',
    about: 'JavaScript on the server, for APIs that share types with the frontend.',
    uses: [
      { where: 'VouchPay', what: 'Role-based access for six stakeholder groups and a time-based invoice state machine.' },
    ],
  },
  {
    logo: fastapi,
    name: 'FastAPI',
    kind: 'Backend',
    about: 'Fast, typed Python web framework with Pydantic validation built in.',
    uses: [
      { where: 'Ladder', what: 'API for the aged-care companion, containerised and hosted on AWS Fargate.' },
      { where: 'Galaxy', what: 'Backend for every service and LLM call.' },
      { where: 'Agentic RAG', what: 'API in front of the retrieval agent.' },
    ],
  },
  {
    logo: postgresql,
    name: 'PostgreSQL',
    kind: 'Database',
    about: 'Relational database I reach for whenever the data has real structure and rules.',
    uses: [
      { where: 'Imagina', what: 'Shared Neon PostgreSQL data layer with per-person app access.' },
      { where: 'Ladder', what: 'Append-only payment ledger and full audit trail for the charity platform.' },
    ],
  },
  {
    logo: mongodb,
    name: 'MongoDB',
    kind: 'Database',
    about: 'Document database suited to flexible, nested records.',
    uses: [
      { where: 'VouchPay', what: 'Data store for projects, invoices and their status history.' },
    ],
  },
  {
    logo: supabase,
    name: 'Supabase',
    kind: 'Backend platform',
    about: 'Hosted Postgres with auth and APIs, quick to stand up.',
    uses: [
      { where: 'Airtable Clone', what: 'Database for a T3-stack Airtable clone, with Prisma on top.' },
    ],
  },
  {
    logo: qdrant,
    name: 'Qdrant',
    kind: 'Vector database',
    about: 'Vector search engine for finding passages by meaning rather than keywords.',
    uses: [
      { where: 'Agentic RAG', what: 'Dense retrieval fused with BM25, lifting gold-passage recall from 74.7% to 93.5%.' },
    ],
  },
  {
    logo: aws,
    name: 'AWS',
    kind: 'Cloud',
    about: 'Where most of my production work runs: Bedrock, ECS Fargate, CDK, EC2 and SES.',
    uses: [
      { where: 'Ladder', what: 'AWS CDK and CI/CD for two platforms: 94 production deploys, 2,300+ automated tests.' },
      { where: 'Ladder', what: 'Aged-care companion on Bedrock, live on AWS within 5 days of the first commit.' },
    ],
  },
  {
    logo: claude,
    name: 'Claude API',
    kind: 'AI / LLM',
    about: "Anthropic's models, which I use for reasoning, extraction and grounded answers.",
    uses: [
      { where: 'Agentic RAG', what: 'Answers with claim-level citations, 99.8% of 546 verified against their source.' },
      { where: 'MailMind', what: 'A native macOS app that sorts and summarises Gmail and Outlook email.' },
    ],
  },
].map((tool) => ({ ...tool, appIcon: true }))

function Toolkit() {
  const [active, setActive] = useState(null)
  const panelRef = useRef(null)
  const contentRef = useRef(null)

  // CSS can't transition to an auto height, so the panel is given its content's
  // measured height; the sections below then glide rather than jump.
  useEffect(() => {
    const observer = new ResizeObserver(() => {
      panelRef.current.style.height = `${contentRef.current.offsetHeight}px`
    })
    observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="toolkit">
      <Dock
        items={tools}
        size="md"
        columns={5}
        ariaLabel="Tools and technologies"
        activeName={active?.name}
        onActivate={setActive}
        onDeactivate={() => setActive(null)}
      />

      <div className="toolkit-panel" ref={panelRef}>
        <div className="toolkit-content" ref={contentRef} aria-live="polite">
          {active ? (
            /* Keyed on the tool so each change replays the entrance animation. */
            <div className="toolkit-detail" key={active.name}>
              <div className="toolkit-head">
                <img className="toolkit-icon" src={active.logo} alt="" width={56} height={56} />
                <div>
                  <span className="toolkit-kind">{active.kind}</span>
                  <h3 className="toolkit-name">{active.name}</h3>
                </div>
              </div>

              <p className="toolkit-about">{active.about}</p>

              <span className="toolkit-subhead">How I've used it</span>
              <ul className="toolkit-uses">
                {active.uses.map((use, idx) => (
                  <li key={idx}>
                    <span className="toolkit-where">{use.where}</span>
                    <span className="toolkit-what">{use.what}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="toolkit-hint">
              <span className="toolkit-hint-hover">Hover over a tool to view more details</span>
              <span className="toolkit-hint-tap">Tap a tool to view more details</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Toolkit
