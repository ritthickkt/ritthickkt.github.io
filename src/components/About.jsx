import './About.css'
import { useEffect, useRef } from 'react'

const FACTS = [
  { label: 'Based in', value: 'Sydney, Australia' },
  { label: 'Now', value: 'AI Engineer, Imagina · Forward Deployed Engineer, Ladder' },
  { label: 'Studied', value: 'Computer Science (Distinction), UNSW Sydney' },
  { label: 'Focus', value: 'AI agents, RAG & full-stack platforms' },
  { label: 'Lived in', value: 'Abu Dhabi · Singapore · China · India · Australia' },
]

function About() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const elements = Array.from(root.querySelectorAll('.reveal'))
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
          obs.unobserve(entry.target)
        }
      })
    })

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="about" ref={rootRef}>
      <dl className="about-facts reveal">
        {FACTS.map((fact) => (
          <div className="about-fact" key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <div className="about-body">
        <p className="about-lead reveal">
          I'm an AI Engineer at Imagina (formerly DPN Group) and a Forward Deployed Engineer at Ladder,
          with a Computer Science degree (Distinction) from UNSW Sydney. I take what a
          team is trying to do and turn it into software that's built, tested and in
          people's hands.
        </p>
        <p className="about-text reveal">
          At Imagina I embed with finance, HR, property and sales teams and build
          around how they work: 38 applications used by 70+ staff and customers,
          behind one Microsoft Entra ID sign-on. At Ladder I've shipped an AI
          companion for aged care, a charity-giving platform and VouchPay, a
          payment-transparency app live on the App Store and Google Play.
        </p>
        <p className="about-text reveal">
          On the AI side I care most about evaluation and guardrails: golden test
          sets, output checks, and an agentic RAG system that verifies every citation
          against its source. Having lived and studied in Abu Dhabi, Singapore,
          China, India and now Australia, I adapt quickly to new teams and like
          working directly with the people who'll use what I build.
        </p>
      </div>
    </div>
  )
}

export default About
