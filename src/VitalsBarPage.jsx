import logo from './assets/phaselabs-header-lockup.svg';
import './vitalsbar.css';

const repo = 'https://github.com/PhaseLabs-za/vitalsbar';

export default function VitalsBarPage() {
  return (
    <div className="site-shell vitalsbar-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a href="/" aria-label="PhaseLabs home"><img className="brand-logo" src={logo} alt="PhaseLabs" /></a>
        <a className="header-link" href="/#mini-hacks">Back to Mini Hacks</a>
      </header>
      <main id="main">
        <section className="hero frame" aria-labelledby="vitalsbar-title">
          <div className="hero-copy">
            <p className="eyebrow">Mini Hacks / 01 · macOS</p>
            <h1 id="vitalsbar-title">VitalsBar</h1>
            <p className="hero-question">A tiny dashboard for the Mac you’re already on.</p>
            <p className="lede">How much disk space is left? Is that upload still moving? VitalsBar puts the answers in the menu bar, styled like a terminal that never needs its own window.</p>
            <a className="button" href={repo}>View source and build guide <span aria-hidden="true">↗</span></a>
            <p className="availability">Build from source for macOS 12 or later. The supplied build targets Apple silicon.</p>
          </div>
          <figure className="vitalsbar-readout">
            <figcaption><span>VITALSBAR / STATUS</span><span>Illustrative readout</span></figcaption>
            <dl>
              <div><dt>Disk free</dt><dd>213.4 GB</dd></div>
              <div><dt>Network</dt><dd>↓ 512 KB/s <span>↑ 128 KB/s</span></dd></div>
              <div><dt>Battery</dt><dd>75% · Charging</dd></div>
              <div><dt>Memory used</dt><dd>8.6 GB</dd></div>
            </dl>
          </figure>
        </section>
        <section className="section frame" aria-labelledby="vitalsbar-story">
          <div className="section-heading">
            <p className="eyebrow">The build</p>
            <h2 id="vitalsbar-story">Two little tools, one menu bar.</h2>
            <p>VitalsBar started by combining DiskPeek, a free-space gauge with cache cleanup, and NetPulse, a network throughput monitor. We kept both in one native app written in Swift and AppKit, then added battery and memory indicators and optional spend monitors.</p>
          </div>
          <div className="question-grid">
            <article className="question-card">
              <span className="number">01</span>
              <h3>See what’s moving</h3>
              <p>Check current upload and download rates, spot a change in the network sparkline or open the menu for session totals.</p>
            </article>
            <article className="question-card">
              <span className="number">02</span>
              <h3>Keep the bar quiet</h3>
              <p>Pick the widgets you want, or put them in one compact readout. Status uses words and symbols as well as colour.</p>
            </article>
            <article className="question-card">
              <span className="number">03</span>
              <h3>Keep an eye on spend</h3>
              <p>With provider credentials configured, the app can show LLM API credit balances and track Railway or AWS costs. Those figures come from their providers.</p>
            </article>
          </div>
        </section>
        <section className="closing frame" aria-labelledby="vitalsbar-try">
          <p className="eyebrow">Build it yourself</p>
          <h2 id="vitalsbar-try">Make some room in your menu bar.</h2>
          <p>The repository has the Swift source and build instructions. Review the setup first: the build script installs support files and loads macOS LaunchAgents.</p>
          <a className="button" href={repo}>View VitalsBar on GitHub <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <footer className="site-footer frame">
        <a href="/"><img src={logo} alt="PhaseLabs home" /></a>
        <p><a href="/#mini-hacks">More Mini Hacks</a></p>
        <small>© {import.meta.env.VITE_BUILD_YEAR} PhaseLabs · Build {import.meta.env.VITE_BUILD_HASH}</small>
      </footer>
    </div>
  );
}
