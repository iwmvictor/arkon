import Image from 'next/image'

const modules = [
  ['Deployments', 'Overview', 'Domains', 'Activity'],
  ['Subscriptions', 'Revenue', 'Customers', 'Invoices'],
  ['Components', 'Styles', 'Layouts', 'Prototype'],
  ['Review queue', 'Sources', 'Automation', 'History'],
]
const builds = [
  ['Booking flow', 'Building', 'main', 'Just now'],
  ['Date selector', 'Ready', 'preview', '12 min ago'],
  ['Trip details', 'Ready', 'main', '1 hr ago'],
  ['Guest count', 'In review', 'preview', '2 hrs ago'],
  ['Availability', 'Ready', 'main', 'Yesterday'],
  ['Guide profiles', 'Ready', 'main', 'Yesterday'],
]
function Deployments() {
  return (
    <div className="deploy">
      <div className="buildrow">
        <span>Release</span>
        <span>Status</span>
        <span>Branch</span>
        <span>Updated</span>
      </div>
      {builds.map(([name, state, branch, time]) => (
        <div className="buildrow" key={name}>
          <strong>{name}</strong>
          <span data-state={state}>{state}</span>
          <span>⑂ {branch}</span>
          <span>{time}</span>
        </div>
      ))}
    </div>
  )
}
function Billing() {
  return (
    <>
      <div className="stats">
        {[
          ['Monthly revenue', '$38,240'],
          ['Subscribers', '964'],
          ['Churn', '2.1%'],
        ].map(([label, value]) => (
          <div key={label}>
            {label}
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="plot">
        Recurring revenue
        <svg
          viewBox="0 0 600 160"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="wash" x2="0" y2="1">
              <stop stopColor="#e84b32" stopOpacity=".28" />
              <stop offset="1" stopColor="#e84b32" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 135 L34 115 62 126 80 101 111 111 132 94 158 105 198 66 229 89 267 83 311 46 346 68 377 58 400 79 444 42 473 58 525 26 552 38 600 8 V160 H0Z"
            fill="url(#wash)"
            stroke="#e84b32"
            strokeWidth="2"
          />
        </svg>
        <div className="ticks">Billing API → Subscription events → Ledger</div>
      </div>
    </>
  )
}
function Design() {
  return (
    <div className="canvas">
      <div>
        <small>01 / Type</small>
        <b>Aa</b>Neue Montreal
      </div>
      <div>
        <small>02 / Palette</small>
        <div className="swatches">
          {['#1c1c1e', '#e84b32', '#f4ecdf', '#c4b8a8'].map((c) => (
            <i key={c} style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="spec">
        <small>03 / Reservation · Confirmed</small>
        <strong>Saturday walk</strong>
        <span>2 guests · 08:30</span>
        <hr />
        Meeting point confirmed ✓
      </div>
    </div>
  )
}
function Queue() {
  return (
    <div className="pipeline">
      {[
        ['01', 'Incoming message', 'Can I invite a colleague on my plan?'],
        ['02', 'Find evidence', 'Team plan · Membership guide, section 3'],
        [
          '03',
          'Suggested answer',
          'An owner can invite colleagues from the Members page.',
        ],
        ['04', 'Human review', 'Check account role before sending'],
      ].map(([id, title, copy]) => (
        <div key={id}>
          <small>{id}</small>
          <div>
            <strong>{title}</strong>
            <br />
            {copy}
          </div>
        </div>
      ))}
    </div>
  )
}
const panels = [Deployments, Billing, Design, Queue]
export default function Capability({ index }: { index: number }) {
  const Panel = panels[index]
  return (
    <div className="screen" aria-live="polite">
      <aside>
        <strong>
          <Image src="/arkon.svg" alt="" width={20} height={19} />
          Arkon
        </strong>
        <small>Workspace</small>
        {modules[index].map((name, i) => (
          <span className={i === 0 ? 'current' : ''} key={name}>
            {['◫', '◈', '⊞', '◷'][i]} {name}
          </span>
        ))}
      </aside>
      <div className="dash" key={index}>
        <div className="bar">
          <b>{modules[index][0]}</b>
          <span>Demo workspace</span>
        </div>
        <Panel />
      </div>
    </div>
  )
}
