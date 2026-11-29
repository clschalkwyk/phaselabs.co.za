import { useEffect, useRef, useState } from 'react';
import { applyConsent, readConsent, saveConsent } from './analytics';

export default function AnalyticsConsent({ placement = 'floating' }) {
  const footer = placement === 'footer';
  const [choice, setChoice] = useState(() => footer ? null : readConsent());
  const [open, setOpen] = useState(() => !footer && readConsent() === null);
  const [mounted, setMounted] = useState(false);
  const preferences = useRef(null);
  const settings = useRef(null);
  const opener = useRef(null);
  useEffect(() => {
    if (!footer) return;
    const saved = readConsent();
    setChoice(saved);
    setOpen(saved === null);
    setMounted(true);
  }, [footer]);
  useEffect(() => { if (!footer || mounted) applyConsent(choice); }, [choice, footer, mounted]);

  function showSettings(event) {
    opener.current = event.currentTarget;
    if (!footer) setOpen(false);
    settings.current.showModal();
  }

  function choose(value, fromDialog) {
    saveConsent(value);
    setChoice(value);
    setOpen(false);
    if (fromDialog) settings.current.close();
    requestAnimationFrame(() => {
      if (!footer || (fromDialog && opener.current === preferences.current)) {
        preferences.current?.focus({ preventScroll: footer });
      } else {
        const mainLink = document.querySelector('.studio-cta');
        const bounds = mainLink?.getBoundingClientRect();
        if (bounds && bounds.top >= 0 && bounds.bottom <= window.innerHeight) {
          mainLink.focus({ preventScroll: true });
        }
      }
    });
  }

  // This content depends on a browser preference; the static homepage stays identical on hydration.
  if (footer && !mounted) return null;

  const actions = (fromDialog) => <div className="analytics-actions">
    <button type="button" onClick={() => choose('denied', fromDialog)}>Reject analytics</button>
    <button type="button" onClick={() => choose('granted', fromDialog)}>Accept analytics</button>
  </div>;

  const content = <div>
    <h2>Optional analytics</h2>
    <p>Allow Google Analytics cookies to measure visits and interactions? Analytics stays off unless you accept. No advertising tracking.</p>
    <details><summary>What we measure</summary><p>Page views, device and browser information, scrolls, outbound links and downloads are sent to Google after you accept. Analytics cookies expire after 60 days. Your choice is stored in this browser. You can withdraw consent at any time using Analytics preferences. <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">How Google uses this data ↗</a></p></details>
  </div>;

  return (
    <>
      {open && <aside className={footer ? 'analytics-consent analytics-compact' : 'analytics-consent'} aria-label="Website analytics preferences">
        {footer ? <div className="analytics-compact-copy">
          <p>Optional Google Analytics. Off unless you accept.</p>
          <button type="button" className="analytics-details" aria-haspopup="dialog" onClick={showSettings}>Details<span className="analytics-sr-only"> about analytics</span></button>
        </div> : content}
        {actions(false)}
      </aside>}
      <dialog ref={settings} className="analytics-settings" aria-label="Analytics preferences">
        {content}
        {actions(true)}
        <button type="button" className="analytics-settings-close" onClick={() => settings.current.close()}>Close</button>
      </dialog>
      <button ref={preferences} type="button" className={footer ? 'analytics-preferences analytics-footer-trigger' : 'analytics-preferences'} aria-haspopup="dialog" onClick={showSettings}>Analytics preferences</button>
    </>
  );
}
