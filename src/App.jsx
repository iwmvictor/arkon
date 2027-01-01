import { useRef, useState } from 'react'
import { pages, services, steps } from './content'
import Preview from './Preview'

const links = ['/work', '/services', '/process', '/studio', '/insights']
const email = 'hello@arkonmade.com'

function Logo() {
  return (
    <a className="logo" href="/">
      <img src="/arkon.svg" alt="" width="31" />
      arkon
    </a>
  )
}
function Start({ service = '' }) {
  return (
    <a
      className="button"
      href={'/contact/' + (service ? '?service=' + service : '')}
    >
      Start a project <span aria-hidden="true">↗</span>
    </a>
  )
}
function Header({ path }) {
  const [open, toggle] = useState(false)
  const trigger = useRef(null)
  return (
    <header
      className="wrap"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false)
          trigger.current.focus()
        }
      }}
    >
      <Logo />
      <button
        className="menu"
        ref={trigger}
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => toggle(!open)}
      >
        {open ? 'Close −' : 'Menu +'}
      </button>
      <nav id="nav" className={open ? 'open' : ''}>
        {links.map((url) => (
          <a
            key={url}
            href={url + '/'}
            aria-current={
              path === url
                ? 'page'
                : path.startsWith(url + '/')
                  ? 'location'
                  : undefined
            }
          >
            {pages[url][0]}
          </a>
        ))}
      </nav>
      <Start />
    </header>
  )
}
function Services() {
  return (
    <section className="wrap block split">
      <div>
        <small>Capabilities</small>
        <h2>What we build</h2>
      </div>
      <div>
        {services.map(([id, name, line]) => (
          <a className="row" href={'/services/' + id + '/'} key={id}>
            <h3>
              {name} <span>↗</span>
            </h3>
            <p>{line}</p>
          </a>
        ))}
      </div>
    </section>
  )
}
function Process() {
  return (
    <section className="wrap block">
      {steps.map(([name, q, copy], i) => (
        <div className="split row" key={name}>
          <small>
            0{i + 1} / {name}
          </small>
          <div>
            <h2>{q}</h2>
            <p>{copy}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
function Contact() {
  function compose(e) {
    e.preventDefault()
    const { service, brief, name } = Object.fromEntries(
      new FormData(e.currentTarget),
    )
    window.location.href =
      'mailto:' +
      email +
      '?subject=' +
      encodeURIComponent('Project enquiry — ' + service) +
      '&body=' +
      encodeURIComponent(brief + '\n\n' + name)
  }
  return (
    <div className="wrap split block">
      <div>
        <h2>Write to us</h2>
        <a href={'mailto:' + email}>{email}</a>
        <p>Musanze, Rwanda</p>
      </div>
      <form onSubmit={compose}>
        <label>
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            maxLength="80"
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
            rows="5"
            maxLength="1000"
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
      </form>
    </div>
  )
}
function Detail({ service }) {
  const [id, , , problem, example, delivery, q, a] = service
  return (
    <section className="wrap split block">
      <div>
        <h2>How it works</h2>
        <Start service={id} />
      </div>
      <div>
        <p>{problem}</p>
        <p>{example}</p>
        <h3>What you take away</h3>
        <p>{delivery}</p>
        <details>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
        <a href="/process/">Explore our process →</a>
      </div>
    </section>
  )
}
function Article({ studio }) {
  return (
    <article className="wrap split block">
      <small>
        {studio ? 'Studio principles' : 'Product strategy / Field guide'}
      </small>
      {studio ? (
        <div>
          <h2>One team from sketch to release</h2>
          <p>
            Founders often come to us with a problem and several ways to solve
            it. We bring design and engineering into that first conversation so
            the cost of a decision is visible while it’s still easy to change.
          </p>
          <h3>The future is crafted.</h3>
          <p>
            For us, craft shows up in the details someone relies on. A form
            keeps a draft when a connection drops. An invitation explains what a
            new teammate can access. Those decisions belong in a prototype as
            much as in the code.
          </p>
          <a href="/process/">How we work →</a>
        </div>
      ) : (
        <div>
          <h2>How small can an MVP be?</h2>
          <p>
            Small enough to test one assumption. Complete enough for someone to
            get a result. Try writing a sentence that names the person, the
            action and the evidence you need.
          </p>
          <h3>Choose a real commitment</h3>
          <p>
            Imagine a booking service for local guides. “Visitors like the idea”
            is hard to test. “Visitors will request an available date after
            seeing the price” gives you something you can observe.
          </p>
          <h3>Keep the full journey</h3>
          <p>
            Publish a trip, show the price and dates, collect a request and
            confirm the booking. A guide can send that confirmation by hand. A
            calendar integration can wait until overlapping requests become a
            problem.
          </p>
          <h3>Decide what comes next</h3>
          <p>
            Compare how many people view dates, request a booking and receive
            confirmation. If people stop at the price, talk to them before
            building a better calendar.
          </p>
          <a href="/services/mvp/">Explore MVP development →</a>
        </div>
      )}
    </article>
  )
}
const headlines = {
  '/work': 'Product studies',
  '/services': 'Design and development',
  '/process': 'From idea to launch',
  '/studio': 'The future is crafted.',
  '/insights': 'Scoping your first release',
  '/contact': 'What are you building?',
}
export default function App({ path }) {
  const service = services.find((s) => path === '/services/' + s[0])
  const info = pages[path]
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" className={path.split('/')[1]}>
        {path === '/' ? (
          <>
            <section className="hero wrap">
              <h1>
                Ideas become products.
                <br />
                Products become companies<span>.</span>
              </h1>
              <p>
                We’re a product design and software development studio
                <br className="wide" /> in Musanze, Rwanda. We help founders
                build and launch.
              </p>
              <div className="actions">
                <Start />
                <a className="button light" href="/work/">
                  <i aria-hidden="true" />
                  View our work
                </a>
              </div>
            </section>
            <Preview />
            <Services />
            <section className="dark">
              <div className="wrap block split">
                <h2>The future is crafted.</h2>
                <div>
                  <p>
                    What does your first release need to prove? We start with
                    that question and work backwards to a product people can
                    try.
                  </p>
                  <a href="/process/">Explore our process →</a>
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            <section className="wrap intro">
              <small>
                <a href="/">Home</a> /{' '}
                {service && <a href="/services/">Services / </a>}
                {info?.[0] || '404'}
              </small>
              <h1>{service?.[1] || headlines[path] || 'Page missing'}</h1>
              <p>{service?.[2] || info?.[1] || <a href="/">Return home</a>}</p>
            </section>
            {service && <Detail service={service} />}
            {path === '/services' && <Services />}
            {path === '/work' && <Preview work />}
            {path === '/process' && <Process />}
            {path === '/contact' && <Contact />}
            {['/studio', '/insights'].includes(path) && (
              <Article studio={path === '/studio'} />
            )}
          </>
        )}
      </main>
      <footer className="wrap">
        <Logo />
        <a href={'mailto:' + email}>{email}</a>
        {path !== '/contact' && <Start />}
      </footer>
    </>
  )
}
