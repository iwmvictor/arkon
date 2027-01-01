'use client'
import type { serviceLinks } from '@/content/site'
import { useSyncExternalStore, type FormEvent } from 'react'
import { email } from '@/content/navigation'
const subscribe = () => () => {}
export default function Contact({
  services,
}: {
  services: typeof serviceLinks
}) {
  const ready = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )
  function compose(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const { service, brief, name } = Object.fromEntries(
      new FormData(e.currentTarget),
    )
    window.location.href =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent('Project enquiry — ' + (service || 'General')) +
      '&body=' +
      encodeURIComponent(String(brief) + '\n\n' + name)
  }
  return (
    <div className="wrap split block enquiry">
      <div>
        <h2>Write to us</h2>
        <a href={'mailto:' + email}>{email}</a>
        <p>Musanze, Rwanda</p>
      </div>
      <form method="post" onSubmit={compose}>
        <fieldset disabled={!ready}>
          <legend className="srOnly">Prepare a project email</legend>
          <label>
            Your name
            <input
              required
              name="name"
              autoComplete="name"
              maxLength={80}
              pattern=".*\S.*"
            />
          </label>
          <label>
            What can we help with?
            <select
              name="service"
              ref={(node) => {
                if (node) {
                  const id = new URLSearchParams(location.search).get('service')
                  const match = services.find((s) => s[0] === id)
                  if (match) node.value = match[1]
                }
              }}
            >
              <option value="">Help me decide</option>
              {services.map((s) => (
                <option key={s[0]}>{s[1]}</option>
              ))}
            </select>
          </label>
          <label>
            Project brief
            <textarea
              required
              name="brief"
              rows={5}
              maxLength={1000}
              onChange={(e) =>
                e.target.setCustomValidity(
                  e.target.value.trim() ? '' : 'Please describe your project.',
                )
              }
            />
          </label>
          <p>
            Review and send the draft in your email app. You can also email us
            directly.
          </p>
          <button className="button">Open email draft ↗</button>
        </fieldset>
      </form>
    </div>
  )
}
