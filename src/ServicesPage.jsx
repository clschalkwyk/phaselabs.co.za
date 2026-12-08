import logo from './assets/phaselabs-header-lockup.svg';
import './design/phaselabs-ui-1.0.0.tokens.css';
import './design/phaselabs-ui-1.0.0.patterns.css';
import './homepage.css';
import './services.css';

const contact = 'build@phaselabs.co.za';
const subject = 'PhaseLabs integration enquiry';
const body = [
  'Hi PhaseLabs,', '',
  'What should happen:', '',
  'What happens instead:', '',
  'Who owns the system:', '',
].join('\n');
const enquiry = 'mailto:' + contact + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);

export default function ServicesPage() {
  return (
    <div className="studio pl-root services" data-design-system="phaselabs-ui@1.0.0">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="studio-header studio-frame">
        <a className="studio-brand" href="/" aria-label="PhaseLabs home"><img width="220" height="38" src={logo} alt="PhaseLabs" /></a>
        <nav aria-label="Primary"><a href="/#from-the-lab">Explore the projects</a></nav>
      </header>
      <main id="main">
        <section className="studio-hero studio-frame" aria-labelledby="services-title">
          <div className="studio-intro">
            <p className="studio-kicker"><span /> Work with PhaseLabs</p>
            <h1 id="services-title">Fix one broken <span>integration.</span></h1>
            <p className="studio-deck">For small software teams and agencies with a broken API connection, unreliable data feed, or reporting workflow that still needs a manual fix every week.</p>
            <a className="studio-cta" href={enquiry}>Tell me what’s broken <span aria-hidden="true">↗</span></a>
            <p className="services-address">Email <strong>{contact}</strong></p>
          </div>
          <aside className="pl-card studio-brain" aria-labelledby="services-fit">
            <div className="studio-panel-top">
              <span className="studio-label">The offer</span>
              <span className="pl-badge" data-tone="accent">Fixed scope</span>
            </div>
            <div className="studio-panel-body">
              <h2 id="services-fit">One problem. A fix you can verify.</h2>
              <ol className="studio-steps">
                <li><span aria-hidden="true">01</span> Agree what “fixed” looks like.</li>
                <li><span aria-hidden="true">02</span> Verify the result with your team.</li>
                <li><span aria-hidden="true">03</span> Hand it over so you can run it.</li>
              </ol>
              <p className="studio-panel-note">Fixed fee once the scope is clear. If we need to investigate first, we’ll agree on the cost of that separately before work starts.</p>
            </div>
          </aside>
        </section>
        <section className="studio-section studio-frame" aria-labelledby="services-email">
          <div className="studio-section-heading">
            <p className="studio-kicker">Start with three lines</p>
            <h2 id="services-email">What should the system do?</h2>
            <p>Tell us what should happen, what happens instead, and who owns the system. Do not include passwords, API keys, or customer records in your email.</p>
          </div>
        </section>
      </main>
      <footer className="studio-footer studio-frame">
        <a className="pl-link" href="/">Back to PhaseLabs</a>
        <small>© {import.meta.env.VITE_BUILD_YEAR} PhaseLabs · Build {import.meta.env.VITE_BUILD_HASH}</small>
      </footer>
    </div>
  );
}
