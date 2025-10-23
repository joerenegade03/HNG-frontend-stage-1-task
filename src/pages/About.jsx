import React from 'react'

export default function About() {
  const me = {
    displayName: 'joe_renegade03',
    location: 'Nigeria',
    roles: ['Frontend developer', 'Digital marketer', 'Product tinkerer'],
    story: `I'm a hands-on frontend engineer and digital marketing enthusiast who builds responsive, accessible web experiences. I enjoy turning visual designs into production-ready React apps and improving UX through validation and accessibility.`,
    goals: [
      'Ship polished multi-page React apps',
      'Improve accessibility and keyboard-first UX',
      'Deploy clean projects with CI to Vercel/Netlify'
    ],
    confidenceAreas: ['React', 'HTML/CSS', 'Form validation', 'Responsive design'],
    reflections: `I iterate rapidly — building components first, then composition. I keep UI accessible and validation strict to reduce friction.`,
    dreams: ['Lead frontend teams', 'Teach workshops', 'Build a SaaS product']
  }

  return (
    <article className="container" data-testid="about-page">
      <header>
        <h2>About {me.displayName}</h2>
        <p className="muted">Based in {me.location}</p>
      </header>

      <section aria-labelledby="story" data-testid="about-story">
        <h3 id="story">My story</h3>
        <p>{me.story}</p>
      </section>

      <section aria-labelledby="goals" data-testid="about-goals">
        <h3 id="goals">Goals</h3>
        <ul>
          {me.goals.map((g, i) => <li key={i} data-testid={`goal-${i}`}>{g}</li>)}
        </ul>
      </section>

      <section aria-labelledby="confidence" data-testid="about-confidence">
        <h3 id="confidence">Confidence areas</h3>
        <ul>
          {me.confidenceAreas.map((c, i) => <li key={i} data-testid={`confidence-${i}`}>{c}</li>)}
        </ul>
      </section>

      <section aria-labelledby="reflections" data-testid="about-reflections">
        <h3 id="reflections">Reflections</h3>
        <p>{me.reflections}</p>
      </section>

      <section aria-labelledby="dreams" data-testid="about-dreams">
        <h3 id="dreams">Future dreams</h3>
        <ol>
          {me.dreams.map((d, i) => <li key={i} data-testid={`dream-${i}`}>{d}</li>)}
        </ol>
      </section>

      <section aria-labelledby="photos" data-testid="about-photos">
        <h3 id="photos">Photo ideas</h3>
        <p>If you want to add photos, consider: a professional headshot, a desk-work setup, and a speaker-at-conference image.</p>
      </section>
    </article>
  )
}
