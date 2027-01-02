import Link from 'next/link'
const decisions = [
  [
    'mvp',
    'Test demand before a full build',
    'Put a clickable prototype in front of a buyer. See where they hesitate before you pay to build the whole flow.',
  ],
  [
    'design',
    'Help more people finish',
    'Find the step that loses a customer. Test a clearer path from first visit to confirmed booking.',
  ],
  [
    'saas',
    'Keep access in the right hands',
    'Map billing and permissions together so a plan change leaves each teammate with the access they need.',
  ],
  [
    'ai',
    'Give reviewers time back',
    'Route routine requests to a draft queue and surface the uncertain ones for a human decision.',
  ],
]
export default function Facts() {
  return (
    <section className="wrap block outcomes">
      <h2>What gets easier for you?</h2>
      <div className="quarters">
        {decisions.map(([id, title, body]) => (
          <div key={id}>
            <h3>
              <Link href={'/services/' + id + '/'}>{title} ↗</Link>
            </h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
