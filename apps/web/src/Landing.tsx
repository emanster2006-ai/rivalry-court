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

export function Landing({ email, setEmail, onSubmit, sent, error }: Props) {
  return <main className="shell landing">
    <header><div className="brand">RIVALRY <span>COURT</span></div>
      <nav className="landing-nav"><a href="#how">How it works</a><a href="#scoring">Scoring</a><a href={REPO}>Code</a></nav></header>

    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">FOR FPL MINI-LEAGUE RIVALS</p>
        <h1>Settle the argument after the gameweek.</h1>
        <p className="lede">Challenge a friend before the FPL deadline. You each lock a private win probability, both
          stay sealed until the deadline, and the final scores decide who was right and who was just loud.</p>
        <form className="signin" onSubmit={onSubmit}>
          <label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} required placeholder="you@example.com" /></label>
          <button type="submit">Send sign-in link</button>
        </form>
        <p className="fine">Free. Sign in with a one-time email link, no password. Groups are private and invite-only.</p>
        {sent && <p className="success">Check your email for the sign-in link (look in spam too).
          {import.meta.env.DEV && <> In local development, open Mailpit at <a href="http://localhost:8025" target="_blank">localhost:8025</a>.</>}</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </div>

      <figure className="preview" aria-label="Example duel">
        <div className="panel duel preview-card">
          <div className="duel-top"><span className="badge">GW14</span><span className="status">Open · locks at the deadline</span></div>
          <h3>you <em>vs</em> rival</h3>
          <p>Captain slot points</p>
          <div className="predictions"><span>you: 70%</span><span className="sealed">rival: Sealed</span></div>
          <p className="muted">You can revise your number until the deadline. After that, both are revealed.</p>
        </div>
        <figcaption>Example duel. Names and numbers are illustrative.</figcaption>
      </figure>
    </section>

    <section id="how" className="steps">
      <p className="eyebrow">HOW A DUEL WORKS</p>
      <h2>Three steps, one gameweek.</h2>
      <ol className="step-grid">
        <li className="panel"><span className="step-num">1</span><h3>Pick the fight</h3>
          <p>Two friends in your group face off on total gameweek points after transfer hits, or on captain slot points.</p></li>
        <li className="panel"><span className="step-num">2</span><h3>Lock your number</h3>
          <p>Each of you privately sets your chance of winning, in steps of 5%. Change it as often as you like until the FPL deadline. Then it is locked and both numbers are revealed.</p></li>
        <li className="panel"><span className="step-num">3</span><h3>Settle it</h3>
          <p>After the gameweek, scores go in with a link to the official FPL page. Either of you can dispute them; otherwise they stand once you both confirm, or after 72 hours.</p></li>
      </ol>
    </section>

    <section id="scoring" className="scoring">
      <div>
        <p className="eyebrow">WHY A PROBABILITY, NOT JUST A PICK</p>
        <h2>Bold and right beats safe.</h2>
        <p>Every resolved duel gives you a Brier score: (your probability − result)², where the result is 1 for a win and
          0 for a loss. Lower is better. Your record shows wins, losses and your average score, so over a season you
          find out whose confidence is worth listening to.</p>
      </div>
      <table className="panel brier-table">
        <caption>Brier score examples</caption>
        <thead><tr><th>You said</th><th>Result</th><th>Brier</th></tr></thead>
        <tbody>{BRIER_EXAMPLES.map(row => <tr key={`${row.said}-${row.won}`}>
          <td>{row.said}%</td><td>{row.won ? 'Won' : 'Lost'}</td><td><strong>{row.score}</strong></td></tr>)}</tbody>
      </table>
    </section>

    <section className="fair">
      <p className="eyebrow">BUILT TO BE FAIR</p>
      <h2>No editing history after the fact.</h2>
      <ul className="fair-grid">
        <li className="panel"><h3>Deadlines enforced by the server</h3><p>Late predictions are rejected by the API, not just hidden in the browser.</p></li>
        <li className="panel"><h3>Append-only record</h3><p>Every prediction and score correction is stored as a new entry, so nothing is quietly overwritten.</p></li>
        <li className="panel"><h3>Clean voids</h3><p>If someone misses the deadline or the scores tie, the duel is void and doesn't count against anyone.</p></li>
      </ul>
    </section>

    <p className="disclaimer">FPL stays the source of truth for teams and points. Rivalry Court is an independent project and is not
      affiliated with the Premier League or Fantasy Premier League. <a href={REPO}>Source code on GitHub</a>.</p>
  </main>
}
