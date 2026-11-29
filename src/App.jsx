import logo from './assets/phaselabs-header-lockup.svg';
import { lazy, Suspense } from 'react';
import { pagePaths } from './pages.js';

const SignalField = lazy(() => import('./SignalField'));

const questions = [
  { number: '01', title: 'Does the problem matter?', copy: 'Who feels the pain, what do they do today, and is it important enough to change?' },
  { number: '02', title: 'Could the business work?', copy: 'Who would pay, how would you reach them, and what would it cost to deliver?' },
  { number: '03', title: 'What should you test next?', copy: 'Which assumption could undo the venture, and what evidence would change your mind?' },
];

export default function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a href="/" aria-label="PhaseLabs home"><img className="brand-logo" src={logo} alt="PhaseLabs" /></a>
        <a className="header-link" href="#what-is-coming">The idea behind it <span aria-hidden="true">↗</span></a>
        <a className="status cardbuddy-nav" href="#cardbuddy">CardBuddy for Android</a>
      </header>

      <main id="main">
        <section className="hero frame" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">For technical founders</p>
            <h1 id="hero-title">Building got faster.<br /><span>Founding didn’t.</span></h1>
            <p className="hero-question">You can build it. The question is whether anyone needs it.</p>
            <p className="lede">We’re building PhaseLabs to help you challenge a software venture before it becomes another six months of your life. Understand the customer problem, question the business assumptions, and decide what deserves your next move.</p>
            <a className="button" href="#what-is-coming">See what’s coming <span aria-hidden="true">↓</span></a>
            <p className="availability">In development. Venture submissions are not open yet.</p>
          </div>

          <div className="hero-visual">
          <Suspense fallback={<div className="signal-loading" aria-hidden="true" />}><SignalField /></Suspense>
          <aside className="review-card" aria-labelledby="review-title">
            <div className="card-bar"><span>The venture desk</span><span>Illustrative example</span></div>
            <div className="review-body">
              <p className="eyebrow">Before the next build</p>
              <h2 id="review-title">“I could automate this.”</h2>
              <p className="review-intro">A useful starting point. A few questions still stand between that and a business.</p>
              <dl className="review-notes">
                <div><dt>The assumption</dt><dd>Small teams will pay to automate their weekly reporting.</dd></div>
                <div><dt>The missing evidence</dt><dd>How much time does it cost them now, and who owns the budget?</dd></div>
                <div><dt>The next test</dt><dd>Talk to five team leads about their last reporting cycle. Ask what they tried and what they paid for.</dd></div>
              </dl>
              <p className="review-footnote">An example of the thinking we’re building for. No live assessment has been run.</p>
            </div>
          </aside>
          </div>
        </section>

        <div className="statement-strip"><p className="frame">Expose hard truths. <span>Build what survives.</span></p></div>

        <section className="section frame" id="what-is-coming" aria-labelledby="purpose-title">
          <div className="section-heading">
            <p className="eyebrow">The problem</p>
            <h2 id="purpose-title">Shipping code is familiar.<br /><span>Founding asks different questions.</span></h2>
            <p>Faster tools make it easier to build. They don’t tell you whether the problem matters, whether the numbers work, or which assumption you’ve mistaken for a fact.</p>
          </div>
          <div className="question-grid">
            {questions.map(({ number, title, copy }) => (
              <article className="question-card" key={number}>
                <span className="number">{number}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section frame desk-section" aria-labelledby="desk-title">
          <div className="desk-copy">
            <p className="eyebrow">What we’re building</p>
            <h2 id="desk-title">A disciplined<br /><span>venture desk.</span></h2>
            <p>PhaseBrain is the system behind PhaseLabs. We’re developing it to keep your research, assumptions and decisions together as your venture takes shape.</p>
            <p>The planned output is a working <strong>venture playbook</strong>: a clear account of what you know, what remains uncertain, and what to do next.</p>
            <p className="honest-note">Research can challenge an idea. Real customer conversations and experiments still have to test it.</p>
          </div>
          <div className="playbook" aria-label="Planned venture playbook contents">
            <div className="playbook-heading"><span>Your venture playbook</span><small>Planned output</small></div>
            <ol>
              <li><strong>The customer and the problem</strong><span>Who you’re helping and why the problem matters.</span></li>
              <li><strong>The evidence and the unknowns</strong><span>What supports the idea and what still needs checking.</span></li>
              <li><strong>The decisions and trade-offs</strong><span>What you’ve chosen, why, and what could change it.</span></li>
              <li><strong>The next practical steps</strong><span>What to test, resolve or build next.</span></li>
            </ol>
          </div>
        </section>

        <section className="section frame evolution-section" aria-labelledby="evolution-title">
          <p className="eyebrow">AS YOUR VENTURE EVOLVES</p>
          <div>
            <h2 id="evolution-title">Keep the reasoning.<br /><span>Revisit the decision.</span></h2>
            <p className="evolution-example">A customer conversation challenges your pricing. A technical constraint changes the plan. An experiment shows the problem lies elsewhere.</p>
            <p className="evolution-story">We’re developing the venture playbook to connect new evidence with earlier decisions—preserving why you made them and helping you see what needs another look. As you learn, you can revise the plan without losing the reasoning behind it.</p>
          </div>
        </section>

        <section className="section frame" id="from-the-lab" aria-labelledby="lab-title">
          <div className="section-heading">
            <p className="eyebrow">Projects in progress</p>
            <h2 id="lab-title">From the lab</h2>
            <p>Projects we’re building and testing alongside PhaseLabs.</p>
          </div>
          <div className="question-grid lab-grid">
            <article className="question-card lab-project" aria-labelledby="lab-trucktime-title">
              <span className="number">In development · Vendor waitlist open</span>
              <h3 id="lab-trucktime-title">TruckTime</h3>
              <p><strong>Good food. Follow the wheels.</strong></p>
              <p>A better way to find independent food trucks, built around vendor-confirmed locations rather than yesterday’s pin. A PWA-first approach to discovering your next street-food stop.</p>
              <p className="availability">Concept demo available with sample data. Live discovery is still in development.</p>
              <a className="button" href={pagePaths.trucktime}>Explore TruckTime <span aria-hidden="true">↗</span></a>
            </article>
            <article className="question-card lab-project" aria-labelledby="lab-cardbuddy-title">
              <span className="number">Closed testing</span>
              <h3 id="lab-cardbuddy-title">CardBuddy</h3>
              <p>A digital business card for the moments that start a conversation. Create cards for different roles and share your details with a scannable QR code.</p>
              <a className="button" href="#cardbuddy">Explore CardBuddy <span aria-hidden="true">↓</span></a>
            </article>
            <article className="question-card lab-project" aria-labelledby="lab-stat60-title">
              <span className="number">In development</span>
              <h3 id="lab-stat60-title">STAT-60</h3>
              <p>Exploring clearer handoffs from antimicrobial prescribing through pharmacy to bedside administration. STAT-60 focuses on task ownership, workflow visibility and traceable records.</p>
              <p className="availability">Not approved for clinical use.</p>
            </article>
            <article className="question-card lab-project" aria-labelledby="lab-sambane-title">
              <span className="number">In development</span>
              <h3 id="lab-sambane-title">Sambane</h3>
              <p><strong>AI-powered input sourcing for small-scale farmers.</strong></p>
              <p>Sambane is being developed as a procurement assistant: understand the farmer’s request, research suitable inputs and coordinate supplier and transport quotes.</p>
              <p>Compare the complete offer, including collection or delivery, before making a decision. The farmer stays in control; payment is separate from the sourcing engine.</p>
              <p className="availability">In development. Earlier supplier data was simulated and logistics used a sandbox. Live supplier follow-up and real-world fulfilment remain to be validated.</p>
              <a className="button" href={pagePaths.sambane}>Explore Sambane <span aria-hidden="true">↗</span></a>
            </article>
            <article className="question-card lab-project" aria-labelledby="lab-communityboard-title">
              <span className="number">In development</span>
              <h3 id="lab-communityboard-title">CommunityBoard</h3>
              <p><strong>A searchable home for the useful answers your neighbourhood keeps repeating on WhatsApp.</strong></p>
              <p>We’re building a place for South African neighbours to find recommended local services, useful contacts and community rules, then share the answer back to the group.</p>
              <a className="button" href="https://communityboard.co.za/">Explore CommunityBoard <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </section>

        <section className="section frame" id="mini-hacks" aria-labelledby="mini-hacks-title">
          <div className="section-heading">
            <p className="eyebrow">Small builds from PhaseLabs</p>
            <h2 id="mini-hacks-title">Mini Hacks</h2>
            <p>Small tools we build to solve an annoyance we actually have.</p>
          </div>
          <div className="question-grid lab-grid">
            <article className="question-card lab-project" aria-labelledby="mini-vitalsbar-title">
              <span className="number">01 / macOS utility</span>
              <h3 id="mini-vitalsbar-title">VitalsBar</h3>
              <p>See what your Mac is doing without leaving what you’re doing. A terminal-inspired menu bar for disk space, network traffic, battery, memory and configured spend monitors.</p>
              <a className="button" href={pagePaths.vitalsbar}>Read about VitalsBar <span aria-hidden="true">↗</span></a>
            </article>
          </div>
        </section>

        <section className="section frame cardbuddy-section" id="cardbuddy" aria-labelledby="cardbuddy-title">
          <div className="cardbuddy-copy">
            <h2 id="cardbuddy-title">CardBuddy.<br /><span>Make the introduction count.</span></h2>
            <p>Your business card, ready when the conversation starts. Create cards for different roles, make them your own with custom backgrounds, and share your details with a scannable QR code.</p>
            <ul className="cardbuddy-features">
              <li>Choose a layout and position your text and QR code.</li>
              <li>Scan a printed business card, review the text on your phone and save it to Collected.</li>
              <li>Open your card instantly from a home-screen widget.</li>
              <li>Share a card as an image or PDF, including through WhatsApp.</li>
            </ul>
            <section className="cardbuddy-beta" aria-labelledby="cardbuddy-beta-title">
              <h3 id="cardbuddy-beta-title">Join the beta test</h3>
              <p>Help us test CardBuddy through Google Play. Add your Google Play email to request access, then join the closed test once your email has been added and the test is available.</p>
              <a className="button" href="https://docs.google.com/forms/d/e/1FAIpQLSdqrfTO0l3C8P23hK_jlEWmedAw4yn2zRvaL6Ow5FL6Em2ZOw/viewform">Request tester access <span aria-hidden="true">↗</span></a>
              <p className="availability"><a href="https://play.google.com/apps/testing/co.za.phaselabs.cardbuddy">Join the closed test on Google Play ↗</a></p>
              <p>Before updating, use <strong>Back up My cards</strong> if your installed version offers backup. Keep the ZIP private and save separate copies of important Collected cards, scans, notes and follow-ups. Update through Google Play with your current installation in place.</p>
            </section>
            <p className="availability"><a href={pagePaths.cardbuddyGuide}>Need a hand? Read the user guide ↗</a></p>
            <p className="availability"><a href="/assets/cardbuddy-privacy.html">CardBuddy privacy policy ↗</a></p>
          </div>
          <aside className="cardbuddy-install" aria-labelledby="cardbuddy-install-title">
            <h3 id="cardbuddy-install-title">How beta access works.</h3>
            <ol>
              <li><strong>Submit your Google Play email.</strong><span>Use the form to enter the Google account email you use on your Android device.</span></li>
              <li><strong>Wait for tester access.</strong><span>We’ll add that email to the closed-test list. The Play link works once the test is available and your email is on the list.</span></li>
              <li><strong>Join and install through Google Play.</strong><span>Open the closed-test link, opt in and install. Stay opted in for at least 14 days to help us qualify for a public release.</span></li>
              <li><strong>Already an internal tester?</strong><span>Leave the internal test first, then opt into the closed test. Keep your existing installation and data.</span></li>
            </ol>
          </aside>
        </section>

        <section className="section frame cardbuddy-docs" id="cardbuddy-documentation" aria-labelledby="cardbuddy-docs-title">
          <div>
            <p className="eyebrow">CardBuddy documentation</p>
            <h2 id="cardbuddy-docs-title">Make it yours.<br /><span>Keep it ready.</span></h2>
            <p>Follow the guide to create and share cards, collect printed cards and plan follow-ups.</p>
            <a className="button" href={pagePaths.cardbuddyGuide}>Read the CardBuddy guide <span aria-hidden="true">↗</span></a>
            <p className="availability">Guide for version 1.15 · Build 17</p>
          </div>
          <ul aria-label="Topics covered in the CardBuddy guide">
            <li>Details, photos and multiple cards</li>
            <li>Layouts, colours and background artwork</li>
            <li>QR codes, image and PDF sharing</li>
            <li>Printed-card scanning and follow-ups</li>
            <li>Widgets, backup and troubleshooting</li>
          </ul>
        </section>

        <section className="closing frame" aria-labelledby="closing-title">
          <p className="eyebrow">Coming soon</p>
          <h2 id="closing-title">Your next venture deserves<br /><span>more than a head start.</span></h2>
          <p>We’re building the first version around technical founders working through one software venture. The goal: clearer decisions before more time gets committed.</p>
          <p className="availability">No launch date announced. This site will be updated when the first version is ready.</p>
        </section>
      </main>

      <footer className="site-footer frame">
        <img src={logo} alt="PhaseLabs" />
        <p>Expose hard truths. Build what survives.</p>
        <small>© {import.meta.env.VITE_BUILD_YEAR} PhaseLabs · Build {import.meta.env.VITE_BUILD_HASH}</small>
      </footer>
    </div>
  );
}
