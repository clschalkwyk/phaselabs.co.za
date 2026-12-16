import logo from './assets/phaselabs-header-lockup.svg';
import { pagePaths } from './pages.js';
import AnalyticsConsent from './AnalyticsConsent.jsx';
import PhaseCritter from './PhaseCritter.jsx';
import ArcadeMode from './ArcadeMode.jsx';
import './design/phaselabs-ui-1.0.0.tokens.css';
import './design/phaselabs-ui-1.0.0.patterns.css';
import './homepage.css';

const sections = [
  { path: '#what-is-coming', label: 'PhaseBrain' },
  { path: '#from-the-lab', label: 'Projects' },
  { path: '#mini-hacks', label: 'Mini Hacks' },
];

const projects = [
  { id: 'cardbuddy', title: 'CardBuddy', status: 'Closed testing', tone: 'info', path: pagePaths.cardbuddy, copy: 'Make and share digital business cards, or scan the printed ones you want to keep.' },
  { id: 'sambane', title: 'Sambane', status: 'In development', path: pagePaths.sambane, copy: 'A procurement assistant for small-scale farmers. Compare supplier and transport options; payment is separate from the sourcing engine.' },
  { id: 'communityboard', title: 'CommunityBoard', status: 'In development', path: 'https://communityboard.co.za/', copy: 'A searchable home for the useful answers your neighbourhood keeps repeating on WhatsApp.' },
];

function Arrow({ down = false }) {
  return <span aria-hidden="true">{down ? '↓' : '↗'}</span>;
}

export default function App() {
  return (
    <div className="studio pl-root" data-design-system="phaselabs-ui@1.0.0">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="studio-header studio-frame">
        <a className="studio-brand" href="/" aria-label="PhaseLabs home"><img width="220" height="38" src={logo} alt="PhaseLabs" /></a>
        <nav aria-label="Primary">
          {sections.map(({ path, label }) => <a key={path} href={path}>{label}</a>)}
        </nav>
      </header>

      <main id="main">
        <section className="studio-hero studio-frame" aria-labelledby="hero-title">
          <div className="studio-intro">
            <p className="studio-kicker"><span /> An independent venture studio</p>
            <h1 id="hero-title">Building got faster.<br /><span>Founding didn’t.</span></h1>
            <p className="studio-deck">PhaseLabs builds tools and tests ideas in the open. We’re building PhaseBrain to help technical founders decide what’s worth building before committing months to it.</p>
            <div className="studio-hero-actions">
              <a className="studio-cta" href="#from-the-lab">Explore the projects <Arrow down /></a>
              <a className="studio-services-link" href={pagePaths.services}>Work with us <Arrow /></a>
            </div>
          </div>
          <aside className="pl-card studio-brain" id="what-is-coming" aria-labelledby="phasebrain-title">
            <div className="studio-panel-top">
              <span className="studio-label">01 / THE VENTURE DESK</span>
              <span className="pl-badge" data-tone="accent">In development</span>
            </div>
            <div className="studio-panel-body">
              <div className="studio-brain-heading"><h2 id="phasebrain-title">PhaseBrain</h2><div className="phase-critter-station"><PhaseCritter /><ArcadeMode /></div></div>
              <p>Keep the evidence, assumptions and decisions behind a venture in one place, then decide what to test next.</p>
              <ol className="studio-steps">
                <li><span aria-hidden="true">01</span> Is the problem worth solving?</li>
                <li><span aria-hidden="true">02</span> What needs to be true?</li>
                <li><span aria-hidden="true">03</span> What can we test next?</li>
              </ol>
              <p className="studio-panel-note">Venture submissions aren’t open yet.</p>
            </div>
          </aside>
        </section>

        <section className="studio-section studio-frame" id="from-the-lab" aria-labelledby="lab-title">
          <div className="studio-section-heading">
            <p className="studio-kicker">02 / The portfolio</p>
            <h2 id="lab-title">From the lab</h2>
            <p>What we’re building and where each project stands.</p>
          </div>
          <article className="pl-card studio-feature" aria-labelledby="lab-trucktime-title">
            <div>
              <p className="studio-label">Featured project / Street food</p>
              <h3 id="lab-trucktime-title">TruckTime</h3>
              <p>Food trucks move. TruckTime is being built to show where vendors last confirmed they’re trading, so you know where to go.</p>
            </div>
            <div className="studio-feature-links">
              <span className="pl-badge" data-tone="success">Vendor waitlist open</span>
              <a className="pl-link studio-link" href={pagePaths.trucktime}>Explore TruckTime <Arrow /></a>
            </div>
          </article>
          <article className="pl-card studio-feature" aria-labelledby="lab-demoarena-title">
            <div>
              <p className="studio-label">Latest build / Hackathons</p>
              <h3 id="lab-demoarena-title">DemoArena</h3>
              <p>Run a sample hackathon finale. Move a team up the pitch queue, score a pitch, and see the event from the organiser, judge and spectator views. No sign-in needed.</p>
            </div>
            <div className="studio-feature-links">
              <span className="pl-badge" data-tone="info">Public demo</span>
              <a className="pl-link studio-link" href="https://demoarena.tech/demo">Try the interactive demo <Arrow /></a>
            </div>
          </article>
          <div className="studio-project-index">
            {projects.map(({ id, title, status, tone = 'neutral', path, copy, note }) => (
              <article key={id} className="studio-index-row" id={id === 'cardbuddy' ? 'cardbuddy' : undefined} aria-labelledby={'lab-' + id + '-title'}>
                <div className="studio-index-name">
                  <h3 id={'lab-' + id + '-title'}>{title}</h3>
                  <span className="pl-badge" data-tone={tone}>{status}</span>
                </div>
                <div className="studio-index-copy">
                  <p>{copy}</p>
                  {note && <p className="studio-card-note">{note}</p>}
                </div>
                {path && <div className="studio-index-links">
                  <a className="pl-link studio-link" href={path}>Explore {title} <Arrow /></a>
                  {id === 'cardbuddy' && <a id="cardbuddy-documentation" className="pl-link studio-link" href={pagePaths.cardbuddyGuide}>User guide <Arrow /></a>}
                </div>}
              </article>
            ))}
          </div>
        </section>

        <section className="studio-section studio-frame" id="mini-hacks" aria-labelledby="mini-hacks-title">
          <div className="studio-section-heading">
            <p className="studio-kicker">03 / Small builds</p>
            <h2 id="mini-hacks-title">Mini Hacks</h2>
            <p>Small tools for annoyances we actually have.</p>
          </div>
          <div className="studio-hacks">
            <article className="pl-card studio-card studio-hack" aria-labelledby="mini-vitalsbar-title">
              <div>
                <p className="studio-label">01 / macOS utility</p>
                <h3 id="mini-vitalsbar-title">VitalsBar</h3>
                <p>A terminal-inspired menu bar for disk space, network traffic, battery, memory and spend.</p>
              </div>
              <a className="pl-link studio-link" href={pagePaths.vitalsbar}>Read about VitalsBar <Arrow /></a>
            </article>
          </div>
        </section>
      </main>

      <footer className="studio-footer studio-frame">
        <p>PhaseLabs <span aria-hidden="true">/</span> Build what survives.</p>
        <a className="pl-link" href="/assets/phaselabs-company-paia-2026-12-08.pdf">PAIA manual (PDF)</a>
        <AnalyticsConsent placement="footer" />
        <small>© {import.meta.env.VITE_BUILD_YEAR} PhaseLabs · Build {import.meta.env.VITE_BUILD_HASH}</small>
      </footer>
    </div>
  );
}
