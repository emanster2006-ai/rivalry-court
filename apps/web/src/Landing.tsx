import { useEffect } from 'react'
import type { FormEvent } from 'react'

type Props = {
  email: string
  setEmail: (value: string) => void
  onSubmit: (event: FormEvent) => void
  sent: boolean
  error: string
}

const REPO = 'https://github.com/emanster2006-ai/rivalry-court'

// Brier score = (your probability - result)^2, the same formula the API uses (rules.py).
const BRIER_EXAMPLES = [
  { said: 80, won: true, score: '0.04' },
  { said: 55, won: true, score: '0.20' },
  { said: 55, won: false, score: '0.30' },
  { said: 80, won: false, score: '0.64' },
]

// Real rules of the game (see apps/api/rivalry/rules.py and DuelCard.tsx), not usage numbers.
const FACTS = [
  { value: '2', label: 'Duel types: gameweek points or captain points' },
  { value: '5%', label: 'Steps for your win probability, from 0 to 100' },
  { value: '72h', label: 'For scores to stand unless someone disputes' },
]

function goToSignIn() {
  document.getElementById('email')?.focus({ preventScroll: true })
  document.getElementById('top')?.scrollIntoView({ behavior: 'smooth' })
}

export function Landing({ email, setEmail, onSubmit, sent, error }: Props) {
  // The landing page is dark; the signed-in app keeps its light theme.
  useEffect(() => {
    document.body.classList.add('landing-body')
    return () => document.body.classList.remove('landing-body')
  }, [])

  return <main className="landing" id="top">
    <header className="lp-nav">
      <div className="brand">RIVALRY <span>COURT</span></div>
      <nav aria-label="Sections"><a href="#how">How it works</a><a href="#scoring">Scoring</a><a href="#fair">Fair play</a></nav>
      <div className="lp-nav-actions"><button type="button" className="lp-link" onClick={goToSignIn}>Sign in</button>
        <button type="button" className="lp-cta" onClick={goToSignIn}>Get started</button></div>
    </header>

    <section className="lp-hero">
      <p className="lp-kicker">For Fantasy Premier League mini-league rivals</p>
      <h1>Settle the argument after the gameweek.</h1>
      <p className="lp-lede">Challenge a friend before the FPL deadline. You each lock a private win probability, both stay
        sealed until the deadline, and the final scores decide who was right and who was just loud.</p>
      <form className="lp-signin" onSubmit={onSubmit}>
        <label htmlFor="email" className="sr-only">Email address</label>
        <input id="email" type="email" value={email} onChange={event => setEmail(event.target.value)} required placeholder="you@example.com" />
        <button type="submit" className="lp-cta">Send sign-in link</button>
      </form>
      <p className="lp-fine">Free. No password: we email you a one-time link. Groups are private and invite-only.</p>
      {sent && <p className="lp-note success">Check your email for the sign-in link (look in spam too).
        {import.meta.env.DEV && <> In local development, open Mailpit at <a href="http://localhost:8025" target="_blank">localhost:8025</a>.</>}</p>}
      {error && <p className="lp-note error" role="alert">{error}</p>}
    </section>

    <section className="lp-gallery" aria-label="Example duel, from lock to result">
      <article className="lp-shot">
        <p className="lp-shot-label">Before the deadline</p>
        <div className="lp-card"><div className="lp-card-top"><span className="lp-badge">GW14</span><span>Open</span></div>
          <h3>you <em>vs</em> rival</h3><p className="lp-card-sub">Captain slot points</p>
          <div className="lp-preds"><span>you: 70%</span><span className="lp-sealed">rival: sealed</span></div></div>
      </article>
      <article className="lp-shot">
        <p className="lp-shot-label">At the deadline</p>
        <div className="lp-card"><div className="lp-card-top"><span className="lp-badge">GW14</span><span>Locked</span></div>
          <h3>you <em>vs</em> rival</h3><p className="lp-card-sub">Both numbers revealed</p>
          <div className="lp-preds"><span>you: 70%</span><span>rival: 45%</span></div></div>
      </article>
      <article className="lp-shot">
        <p className="lp-shot-label">After the gameweek</p>
        <div className="lp-card"><div className="lp-card-top"><span className="lp-badge">GW14</span><span className="lp-won">Resolved</span></div>
          <h3>you <em>vs</em> rival</h3><p className="lp-card-sub">Captain points 16 to 9, both confirmed</p>
          <div className="lp-preds"><span>you: won · Brier 0.09</span><span>rival: lost · Brier 0.20</span></div></div>
      </article>
      <p className="lp-caption">Illustrative example. Names and numbers are made up.</p>
    </section>

    <section className="lp-facts" aria-label="How the game is set up">
      {FACTS.map(fact => <div key={fact.value}><strong>{fact.value}</strong><span>{fact.label}</span></div>)}
    </section>

    <section id="how" className="lp-section">
      <h2>One duel, three moments.</h2>
      <ol className="lp-features">
        <li><span className="lp-num">01</span><h3>Pick the fight</h3>
          <p>Two friends in your group face off on total gameweek points after transfer hits, or on captain slot points.</p></li>
        <li><span className="lp-num">02</span><h3>Lock your number</h3>
          <p>Each of you privately sets your chance of winning. Change it as often as you like until the FPL deadline; then it locks and both numbers are revealed.</p></li>
        <li><span className="lp-num">03</span><h3>Settle it</h3>
          <p>Scores go in with a link to the official FPL page. Either of you can dispute them; otherwise they stand once you both confirm, or after 72 hours.</p></li>
      </ol>
    </section>

    <section id="scoring" className="lp-section lp-split">
      <div>
        <h2>Bold and right beats safe.</h2>
        <p className="lp-body">Every resolved duel gives you a Brier score: (your probability − result)², where the result is 1
          for a win and 0 for a loss. Lower is better. Over a season, your record shows whose confidence is worth listening to.</p>
      </div>
      <table className="lp-table">
        <caption>Brier score examples</caption>
        <thead><tr><th>You said</th><th>Result</th><th>Brier</th></tr></thead>
        <tbody>{BRIER_EXAMPLES.map(row => <tr key={`${row.said}-${row.won}`}>
          <td>{row.said}%</td><td>{row.won ? 'Won' : 'Lost'}</td><td><strong>{row.score}</strong></td></tr>)}</tbody>
      </table>
    </section>

    <section id="fair" className="lp-section">
      <h2>No editing history after the fact.</h2>
      <ul className="lp-features">
        <li><h3>Deadlines enforced by the server</h3><p>Late predictions are rejected by the API, not just hidden in the browser.</p></li>
        <li><h3>Append-only record</h3><p>Every prediction and score correction is stored as a new entry, so nothing is quietly overwritten.</p></li>
        <li><h3>Clean voids</h3><p>If someone misses the deadline or the scores tie, the duel is void and doesn't count against anyone.</p></li>
      </ul>
    </section>

    <section className="lp-closing">
      <h2>Make the call before kickoff.</h2>
      <div className="lp-closing-row"><button type="button" className="lp-cta" onClick={goToSignIn}>Get started</button>
        <p className="lp-fine">Free to use.<br />Private groups, invite only.</p></div>
    </section>

    <footer className="lp-footer">
      <p>FPL stays the source of truth for teams and points. Rivalry Court is an independent project and is not affiliated with
        the Premier League or Fantasy Premier League.</p>
      <a href={REPO}>Source code on GitHub</a>
    </footer>
  </main>
}
