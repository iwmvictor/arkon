import { useState } from 'react'
import { services } from './content'

const studies = [
  [
    'Overview',
    'Active users',
    '12,480',
    'New signups',
    '1,256',
    'Activation',
    '68.4%',
    'User activity',
    'Do new visitors come back? Showing signups beside activation helps a founder see when a rise in traffic fails to turn into regular use.',
  ],
  [
    'Subscriptions',
    'Monthly revenue',
    '$38,240',
    'Subscribers',
    '964',
    'Churn',
    '2.1%',
    'Recurring revenue',
    'How stable is recurring revenue? The billing view pairs new income with churn so a team can spot when growth hides cancellations.',
  ],
  [
    'User journeys',
    'Sessions',
    '8,420',
    'Completed',
    '6,792',
    'Drop-off',
    '19.3%',
    'Completed journeys',
    'Where do users get stuck? Pairing journey completions with total sessions gives a designer a starting point for the next usability test.',
  ],
  [
    'Review queue',
    'Processed',
    '4,326',
    'Needs review',
    '128',
    'Approved',
    '96.1%',
    'Requests processed',
    'How much work still needs a person? A separate review count keeps exceptions visible when automated processing speeds up.',
  ],
]
const labels = ['MVP Dev', 'SaaS Eng.', 'Design', 'AI Products']
const icons = [
  'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  'M3 20V9m6 11V4m6 16v-7m6 7V7',
  'M3 18l5-6 4 3 8-10M15 5h5v5',
  'M3 4h18v16H3z M3 10h18 M8 10v10',
  'M4 12l8-9 8 9-8 9z',
]
export default function Preview({ work = false }) {
  const [index, setIndex] = useState(0)
  const data = studies[index]
  const points = Array.from({ length: 100 }, (_, i) => [
    i * 10,
    150 -
      i * 1.08 +
      Math.sin(i * 0.24 + index) * 16 +
      Math.cos(i * 1.68 + index) * 9 +
      Math.sin(i * 0.66) * 7,
  ])
  const line = 'M' + points.join(' L')
  return (
    <>
      <section className="show" aria-label="Product concepts">
        <div className="switch">
          {labels.map((label, i) => (
            <button
              key={label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="screen" aria-live="polite">
          <aside>
            <strong>
              <img src="/arkon.svg" width="20" alt="" />
              Arkon
            </strong>
            <small>Workspace</small>
            {studies.map((s, i) => (
              <span key={s[0]} className={index === i ? 'current' : ''}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d={icons[i]} />
                </svg>
                {s[0]}
              </span>
            ))}
          </aside>
          <div className="dash" key={index}>
            <div className="bar">
              <b>{data[0]}</b>
              <span>Last 30 days</span>
            </div>
            <div className="stats">
              {[1, 3, 5].map((i) => (
                <div key={i}>
                  {data[i]}
                  <strong>{data[i + 1]}</strong>
                </div>
              ))}
            </div>
            <div className="plot">
              {data[7]}
              <svg
                viewBox="0 0 990 200"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="wash" x2="0" y2="1">
                    <stop stopColor="#e84b32" stopOpacity=".24" />
                    <stop offset="1" stopColor="#e84b32" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={line + ' V200 H0Z'} fill="url(#wash)" />
                <path d={line} stroke="#e84b32" strokeWidth="3" fill="none" />
              </svg>
              <div className="ticks">
                {[1, 5, 10, 15, 20, 25, 30].map((n) => (
                  <small key={n}>{n}</small>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap caption">Interface study · Illustrative data</div>
      {work && (
        <section className="wrap split block">
          <h2>{data[0]}</h2>
          <div>
            <p>{data[8]}</p>
            <a href={'/services/' + services[index][0] + '/'}>
              {services[index][1]} ↗
            </a>
          </div>
        </section>
      )}
    </>
  )
}
