'use client'
import { useState, useEffect, useRef, type FormEvent } from 'react'
import type { serviceLinks } from '@/content/site'
import { email } from '@/content/navigation'

const paths = [
  [
    'Start a project',
    'What should a customer be able to do?',
    'A short project brief gives us enough context to suggest what to test first.',
  ],
  [
    'Discuss a service',
    'Which part of your product needs to change?',
    'Include a link or an example so we can focus on the right workflow.',
  ],
  [
    'Explore a partnership',
    'Who would the collaboration help, and how?',
    'An email introduction lets you share the proposal with everyone involved.',
  ],
  [
    'Request support',
    'Which product is affected? What happened?',
    'Email keeps your steps and any follow-up in one thread. Leave out passwords and personal data.',
  ],
  [
    'Ask a question',
    'What would you like to know?',
    'A direct email is the shortest way to get your question to the studio.',
  ],
  [
    'Something else',
    'What would you like help with?',
    'Send a short note so we can direct your enquiry.',
  ],
] as const
export default function Contact({
  services,
}: {
  services: typeof serviceLinks
}) {
  const [ready, enable] = useState(false)
  const [step, go] = useState(0)
  const [intent, choose] = useState(0)
  const [service, setService] = useState('')
  const [stage, setStage] = useState('Idea')
  const [urgent, setUrgent] = useState(false)
  const [brief, write] = useState('')
  const [name, identify] = useState('')
  const [draft, prepare] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const project = intent < 2
  const [reason, prompt, why] = paths[intent]
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = new URLSearchParams(location.search).get('service')
      const match = services.find(([slug]) => slug === id)
      if (match) {
        setService(match[1])
        choose(1)
      }
      enable(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [services])
  function move(next: number) {
    go(next)
    prepare(false)
    requestAnimationFrame(() => heading.current?.focus())
  }
  const subject = [
    urgent ? 'Time-sensitive' : '',
    reason,
    project ? service : '',
  ]
    .filter(Boolean)
    .join(' — ')
  const body = [
    brief.trim(),
    project ? 'Current stage: ' + stage : '',
    name.trim(),
  ]
    .filter(Boolean)
    .join('\n\n')
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (step === 1 && !brief.trim()) {
      const field = e.currentTarget.querySelector('textarea')
      field?.setCustomValidity('Please add a few details.')
      field?.reportValidity()
      return
    }
    if (step < 3) return move(step + 1)
    prepare(true)
    location.href =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
  }
  return (
    <section className="wrap split block enquiry">
      <div>
        <small className="eyebrow">Step {step + 1} of 4</small>
        <progress max={4} value={step + 1} aria-label="Enquiry progress" />
        <h2 ref={heading} tabIndex={-1}>
          {
            [
              'What brings you here?',
              prompt,
              'Email the studio',
              'Review your draft',
            ][step]
          }
        </h2>
        <p>Prefer to write directly?</p>
        <a href={'mailto:' + email}>{email}</a>
      </div>
      <form method="post" onSubmit={submit}>
        <fieldset disabled={!ready} key={step}>
          <legend className="srOnly">{reason}</legend>
          {step === 0 &&
            paths.map(([label], i) => (
              <label key={label} className="reason">
                <input
                  type="radio"
                  name="reason"
                  checked={intent === i}
                  onChange={() => {
                    choose(i)
                    setUrgent(false)
                  }}
                />
                {label}
              </label>
            ))}
          {step === 1 && (
            <>
              {project && (
                <>
                  <label>
                    Service
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                    >
                      <option value="">Help me decide</option>
                      {services.map(([id, title]) => (
                        <option key={id}>{title}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Where are you today?
                    <select
                      value={stage}
                      onChange={(e) => setStage(e.target.value)}
                    >
                      {[
                        'Idea',
                        'Prototype',
                        'Existing product',
                        'Preparing to launch',
                      ].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                </>
              )}
              <label>
                {prompt} (required)
                <textarea
                  value={brief}
                  required
                  rows={5}
                  maxLength={1000}
                  onChange={(e) => {
                    write(e.target.value)
                    e.target.setCustomValidity(
                      e.target.value.trim() ? '' : 'Please add a few details.',
                    )
                  }}
                />
              </label>
              <label className="reason">
                <input
                  type="checkbox"
                  checked={urgent}
                  onChange={(e) => setUrgent(e.target.checked)}
                />
                Time-sensitive request
              </label>
            </>
          )}
          {step === 2 && (
            <>
              <h3>{reason}</h3>
              <p>{why}</p>
              {urgent && (
                <p>
                  We’ll flag the subject as time-sensitive. Include the deadline
                  in your note. Email is not a live support channel.
                </p>
              )}
              <p>
                You’ll send the message from your own email app. We can reply to
                that address.
              </p>
            </>
          )}
          {step === 3 && (
            <>
              <label>
                Your name (required)
                <input
                  required
                  value={name}
                  maxLength={80}
                  autoComplete="name"
                  pattern=".*\S.*"
                  onChange={(e) => {
                    identify(e.target.value)
                    prepare(false)
                  }}
                />
              </label>
              <h3>{subject}</h3>
              <p className="draft">{body}</p>
              <p role="status">
                {draft
                  ? 'Draft prepared. Send it in your email app. If it didn’t open, copy the text above and email us directly.'
                  : 'Nothing is sent until you press Send in your email app.'}
              </p>
            </>
          )}
          <div className="actions">
            {step > 0 && (
              <button
                type="button"
                className="button light"
                onClick={() => move(step - 1)}
              >
                Back
              </button>
            )}
            <button className="button">
              {step === 3 ? 'Open email draft ↗' : 'Continue →'}
            </button>
          </div>
        </fieldset>
      </form>
    </section>
  )
}
