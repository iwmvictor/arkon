'use client'
import { useRotation } from './useRotation'
import { steps } from '@/content/site'
import Link from 'next/link'
const values = [
  [
    'Clarity',
    'Start with the person using the product. Describe the decision they need to make in language they would recognise.',
  ],
  [
    'Craftsmanship',
    'Look at the awkward moments. What happens when an invitation expires, a payment fails or someone loses a connection?',
  ],
  [
    'Shared responsibility',
    'Bring designers and engineers to the same conversation. Decide together what to test and what can wait.',
  ],
]
export function Approach() {
  const { index, set, control, running } = useRotation(
    steps.length,
    'process stages',
  )
  return (
    <section id="approach" className="wrap block approach">
      <small className="eyebrow">How we work</small>
      <h2>
        From idea to launch
        <br />
        in five stages
      </h2>
      <p>
        From the first customer interview to the release review, we make each
        decision together.
      </p>
      {control}
      <div className="processFlow" data-running={running}>
        <svg
          viewBox="0 0 900 400"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="flowColor">
              <stop stopColor="#f09a36" />
              <stop offset=".48" stopColor="#e84b32" />
              <stop offset="1" stopColor="#af295c" />
            </linearGradient>
          </defs>
          <path
            id="flowPath"
            pathLength="100"
            d="M18 18 V116 Q18 158 60 158 H124 C150 158 133 123 166 123 H330 C456 123 377 18 486 18 V114 Q486 158 530 158 H558 V264 Q558 298 592 298 H630"
          />
          <use href="#flowPath" stroke="url(#flowColor)" />
        </svg>
        <ol>
          {steps.map(([title, q, copy], i) => (
            <li key={title} data-active={index === i}>
              <span>
                <button
                  aria-label={`0${i + 1} ${title}`}
                  aria-pressed={index === i}
                  onClick={() => set(i)}
                >
                  0{i + 1}
                </button>
              </span>
              <h3>{title}</h3>
              <p>{q}</p>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
export function Principles() {
  return (
    <section className="wrap block principles">
      <small className="eyebrow">Inside the studio</small>
      <h2>
        What we look for
        <br />
        in our work
      </h2>
      <div>
        {values.map(([title, body], i) => (
          <div key={title}>
            <small>0{i + 1} /</small>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
      <Link className="accent" href="/studio/">
        Meet the studio →
      </Link>
    </section>
  )
}
