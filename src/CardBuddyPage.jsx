import logo from './assets/phaselabs-header-lockup.svg';
import { pagePaths } from './pages.js';
import './design/phaselabs-ui-1.0.0.tokens.css';
import './cardbuddy-overview.css';

export default function CardBuddyPage() {
  return (
    <div className="site-shell cardbuddy-overview">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header frame">
        <a href="/" aria-label="PhaseLabs home"><img className="brand-logo" src={logo} alt="PhaseLabs" /></a>
        <a className="status cardbuddy-nav" href="/#from-the-lab">Back to projects</a>
      </header>
      <main id="main">
        <section className="section frame cardbuddy-section" id="cardbuddy" aria-labelledby="cardbuddy-title">
          <div className="cardbuddy-copy">
            <h1 id="cardbuddy-title">CardBuddy.<br /><span>Make the introduction count.</span></h1>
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

      </main>
      <footer className="site-footer frame">
        <a href="/"><img src={logo} alt="PhaseLabs home" /></a>
        <p>CardBuddy · A PhaseLabs project</p>
        <small>© {import.meta.env.VITE_BUILD_YEAR} PhaseLabs · Build {import.meta.env.VITE_BUILD_HASH}</small>
      </footer>
    </div>
  );
}
