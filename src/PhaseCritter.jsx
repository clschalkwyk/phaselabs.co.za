import { useEffect, useRef } from 'react';

export default function PhaseCritter() {
  const host = useRef(null);

  useEffect(() => {
    const element = host.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let active = true;
    let loading = false;
    let unavailable = false;
    let scene;
    let point = [0, 0];
    let wink = false;

    function reset() {
      scene?.dispose();
      scene = undefined;
      element.removeAttribute('data-rendered');
    }

    function useStill() { unavailable = true; reset(); }

    function pointAt(event) {
      const bounds = element.getBoundingClientRect();
      point = [(event.clientX - bounds.left) / bounds.width * 2 - 1,
        (event.clientY - bounds.top) / bounds.height * 2 - 1];
    }

    async function wake(event) {
      if (unavailable || motion.matches || navigator.connection?.saveData) return;
      pointAt(event);
      wink ||= event.type === 'pointerdown';
      if (!scene && !loading) {
        loading = true;
        try {
          const { createPhaseCritterScene } = await import('./createPhaseCritterScene.js');
          if (!active || motion.matches) return;
          scene = createPhaseCritterScene(element, useStill);
          element.dataset.rendered = 'true';
        } catch {
          useStill();
        } finally {
          loading = false;
        }
      }
      if (scene) {
        scene.look(...point, wink);
        wink = false;
      }
    }

    function rest() { point = [0, 0]; scene?.look(0, 0); }
    function preferenceChanged() { if (motion.matches) { wink = false; reset(); } }

    element.addEventListener('pointermove', wake, { passive: true });
    element.addEventListener('pointerdown', wake, { passive: true });
    element.addEventListener('pointerleave', rest);
    motion.addEventListener('change', preferenceChanged);
    return () => {
      active = false;
      reset();
      element.removeEventListener('pointermove', wake);
      element.removeEventListener('pointerdown', wake);
      element.removeEventListener('pointerleave', rest);
      motion.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return (
    <span className="phase-critter" aria-hidden="true" ref={host}>
      <svg className="phase-critter-still" viewBox="0 0 112 96" fill="none" focusable="false">
        <ellipse cx="57" cy="78" rx="35" ry="9" stroke="#00e8f2" strokeOpacity=".34" />
        <ellipse cx="57" cy="78" rx="22" ry="5" stroke="#9272ee" strokeOpacity=".48" />
        <path d="M40 32 34 20m33 10 7-13" stroke="#77f5fa" strokeWidth="2" strokeLinecap="round" />
        <circle cx="33" cy="18" r="3" fill="#00e8f2" /><circle cx="75" cy="15" r="3" fill="#b49bff" />
        <path d="M38 34 62 29Q78 27 82 40l4 17q4 13-10 16l-25 4q-9 1-13-7L29 50q-3-10 9-16Z" fill="#0a1723" stroke="#7ef6ff" strokeWidth="1.6" />
        <path d="M32 39q3-5 11-6l17-2q10-1 14 8l6 17q3 10-8 12l-21 3q-9 1-13-8l-7-16q-2-5 1-8Z" fill="#254653" stroke="#00e8f2" strokeOpacity=".56" />
        <path d="m43 48 1 6m15-9 1 6" stroke="#adfbff" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M48 59q5 5 10-1" stroke="#00e8f2" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M13 42h8m-4-4v8m77 8h7m-3.5-3.5v7" stroke="#9272ee" strokeOpacity=".8" strokeLinecap="round" />
      </svg>
    </span>
  );
}
