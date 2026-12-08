import { useEffect, useRef, useState } from 'react';
import tune from './assets/phase-arcade.mp3?url';

export default function ArcadeMode() {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    function stopOnExit() {
      player.current?.pause();
      player.current = null;
      setPlaying(false);
    }
    window.addEventListener('pagehide', stopOnExit);
    return () => {
      window.removeEventListener('pagehide', stopOnExit);
      player.current?.pause();
      player.current = null;
    };
  }, []);

  async function toggle() {
    if (player.current) {
      player.current.pause();
      player.current = null;
      setPlaying(false);
      return;
    }
    const audio = new Audio(tune);
    player.current = audio;
    setUnavailable(false);
    setPlaying(true);
    function finish(failed) {
      if (player.current !== audio) return;
      player.current = null;
      setPlaying(false);
      setUnavailable(failed);
    }
    audio.addEventListener('ended', () => finish(false), { once: true });
    audio.addEventListener('error', () => finish(true), { once: true });
    try {
      await audio.play();
    } catch {
      finish(true);
    }
  }

  return (
    <>
      <button type="button" className="phase-arcade" aria-pressed={playing} onClick={toggle}>
        <span aria-hidden="true">{playing ? '■' : '♪'}</span> Arcade mode
      </button>
      <span className="analytics-sr-only" role="status">{unavailable ? 'Arcade audio could not play.' : ''}</span>
    </>
  );
}
