'use client';

import { useEffect, useRef, useState } from 'react';

export default function EntranceCover({ onUnlock, onOpening }) {
  // 'closed' -> 'unlocking' -> 'opening' -> 'opened'
  const [phase, setPhase] = useState('closed');
  const timersRef = useRef([]);

  useEffect(() => {
    if (phase === 'opened') {
      document.body.style.overflow = '';
      return undefined;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [phase]);

  useEffect(() => () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
  }, []);

  function handleOpen() {
    if (phase !== 'closed') return;

    onUnlock?.();
    setPhase('unlocking');

    const openTimer = window.setTimeout(() => {
      setPhase('opening');
    }, 480);

    const revealTimer = window.setTimeout(() => {
      onOpening?.();
    }, 1150);

    const doneTimer = window.setTimeout(() => {
      setPhase('opened');
    }, 2750);

    timersRef.current.push(openTimer, revealTimer, doneTimer);
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleOpen();
    }
  }

  if (phase === 'opened') return null;

  const isUnlocking = phase === 'unlocking' || phase === 'opening';
  const isOpening = phase === 'opening';

  return (
    <div
      className={`entrance-cover${isUnlocking ? ' is-unlocking' : ''}${isOpening ? ' is-opening' : ''}`}
      role="button"
      tabIndex={0}
      aria-label="Tap anywhere to open the wedding invitation"
      onClick={handleOpen}
      onKeyDown={handleKeyDown}
    >
      <div className="entrance-stage">
        <div className="door-panel door-left" aria-hidden="true">
          <img className="door-art door-art-left" src="/assets/images/left-side.webp" alt="" />
        </div>

        <div className="door-panel door-right" aria-hidden="true">
          <img className="door-art door-art-right" src="/assets/images/right-side.webp" alt="" />
        </div>

        <div className="door-seam-glow" aria-hidden="true" />

        <img
          className="entrance-flower entrance-flower-tl"
          src="/assets/images/flower%201.webp"
          alt=""
          aria-hidden="true"
        />
        <img
          className="entrance-flower entrance-flower-br"
          src="/assets/images/flower%201.webp"
          alt=""
          aria-hidden="true"
        />

        <div className="door-medallion-wrap" aria-hidden="true">
          <span className="medallion-ripple" />
          <img
            className="door-medallion"
            src="/assets/images/door-middle.webp"
            alt=""
          />
        </div>

        <p className="entrance-hint" aria-hidden="true">Tap anywhere to open</p>
      </div>
    </div>
  );
}
