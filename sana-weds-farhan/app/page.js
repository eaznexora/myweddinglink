'use client';

import { useEffect, useRef, useState } from 'react';
import EntranceCover from './EntranceCover';

function HeartDivider() {
  return (
    <div className="heart-divider" aria-hidden="true">
      <span className="divider-line"><i /></span>
      <svg className="divider-heart" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21s-8.2-5.15-10.45-10.1C-.1 5.85 2.95 2 6.8 2 9.1 2 11 3.35 12 5.15 13 3.35 14.9 2 17.2 2c3.85 0 6.9 3.85 5.25 8.9C20.2 15.85 12 21 12 21Z" />
      </svg>
      <span className="divider-line"><i /></span>
    </div>
  );
}

function getGoogleCalendarUrl({ summary, start, end, details, location }) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: summary,
    dates: `${start}/${end}`,
    details,
    location:
      location ||
      'Madrasa Islamia Taloja, Taloja village, Navi Mumbai, Maharashtra',
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function EventPanel({
  id,
  title,
  subtitle,
  tagline,
  eventDay = 'Saturday',
  eventDate = '9 Jan 2027',
  eventTime = '07:00PM Onwards',
  venueName = 'Madrasa Islamia Taloja',
  venueAddress,
  mapUrl = 'https://www.google.com/maps/search/?api=1&query=Darul+Uloom+Islamia+Arabia+Taloja',
  mapAlt = 'Map showing Darul Uloom Islamia Arabia Taloja',
  flowerMirrored = false,
  showMap = false,
  showMapsButton = false,
  stackOrder = 2,
  calendarEvent,
}) {
  const [visible, setVisible] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.45, rootMargin: '0px 0px -8% 0px' });

    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={panelRef}
      className={`nikah-panel${visible ? ' is-visible' : ''}`}
      style={{ zIndex: stackOrder }}
      aria-labelledby={id}
    >
      <div className="gold-separator" aria-hidden="true" />
      <div className="nikah-content">
        <img
          className={`nikah-corner-flower${flowerMirrored ? ' is-mirrored' : ''}`}
          src="/assets/images/flower%201.webp"
          alt=""
        />
        <div className="nikah-body">
          <div className="nikah-header">
            <div className="nikah-title">
              <h2 id={id}>{title}</h2>
              <p>{subtitle}</p>
            </div>
            <p className="nikah-tagline">
              {tagline || (
                <>A beautiful beginning to a lifetime of<br />togetherness.</>
              )}
            </p>
          </div>
          <div className="nikah-date-group">
            {eventDay && <p className="event-day">{eventDay}</p>}
            <div className="date-plaque" aria-label="Event date"><span>{eventDate}</span></div>
            <p className="event-time">{eventTime}</p>
          </div>
          <div className="venue-card">
            <p className="venue-name">{venueName}</p>
            {showMap && (
              <a className="map-link" href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open the venue location in Google Maps">
                <img className="location-map" src="/assets/images/location-map.webp" alt={mapAlt} />
              </a>
            )}
            <p className="venue-address">
              {venueAddress || (
                <>Taloja village, Navi Mumbai, Maharashtra</>
              )}
            </p>
            <div className="venue-actions">
              <a
                className="calendar-button"
                href={getGoogleCalendarUrl(calendarEvent)}
                target="_blank"
                rel="noreferrer"
              >
                Add to Calendar
              </a>
              {showMapsButton && (
                <a className="maps-button" href={mapUrl} target="_blank" rel="noreferrer">View on Maps</a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Invitation() {
  const [playing, setPlaying] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [coupleVisible, setCoupleVisible] = useState(false);
  const heroRef = useRef(null);
  const coupleIntroRef = useRef(null);
  const audioRef = useRef(null);

  function startMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      setPlaying(true);
    }
  }

  function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      startMusic();
    }
  }

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const coupleEl = coupleIntroRef.current;
    if (!coupleEl) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCoupleVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.55, rootMargin: '0px 0px -10% 0px' });

    observer.observe(coupleEl);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const vh = Math.max(window.innerHeight, 1);
      const height = Math.max(hero.offsetHeight || vh, 1);
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1.15);
      hero.style.setProperty('--hero-scroll', progress.toFixed(4));

      // Subtle motion on Nikah & Reception cards while scrolling
      document.querySelectorAll('.nikah-panel').forEach((panel) => {
        const rect = panel.getBoundingClientRect();
        const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const clamped = Math.max(Math.min(centerOffset, 1), -1);
        panel.style.setProperty('--panel-scroll', clamped.toFixed(4));
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <audio ref={audioRef} src="/assets/song/song.mp3" loop preload="auto" />
      <button
        className={`music-button${isRevealed ? ' is-revealed' : ''}${playing ? ' is-playing' : ' is-muted'}`}
        type="button"
        aria-label={playing ? 'Pause invitation music' : 'Play invitation music'}
        aria-pressed={playing}
        onClick={toggleMusic}
      >
        <img src="/assets/icons/music.svg" alt="" />
      </button>
      <EntranceCover onUnlock={startMusic} onOpening={() => setIsRevealed(true)} />
      <main ref={heroRef} className={`invitation${isRevealed ? ' is-revealed' : ''}`} aria-label="Wedding invitation">
      <div className="unveil-transition" aria-hidden="true">
        <span className="unveil-glow" />
        <span className="unveil-ring" />
        <span className="unveil-sparkle s1" />
        <span className="unveil-sparkle s2" />
        <span className="unveil-sparkle s3" />
        <span className="unveil-sparkle s4" />
        <span className="unveil-sparkle s5" />
        <span className="unveil-sparkle s6" />
        <span className="unveil-sparkle s7" />
        <span className="unveil-sparkle s8" />
        <span className="unveil-sparkle s9" />
        <span className="unveil-sparkle s10" />
        <span className="unveil-sparkle s11" />
        <span className="unveil-sparkle s12" />
      </div>

      <img className="lantern lantern-left" src="/assets/images/lantern.webp" alt="" aria-hidden="true" />
      <img className="lantern lantern-right" src="/assets/images/lantern.webp" alt="" aria-hidden="true" />

      <section className="invitation-copy">
        <p className="bismillah" lang="ar" dir="rtl">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</p>
        <p className="translation">In the name of God, the Most<br />Gracious, the Most Merciful</p>
        <HeartDivider />

        <p className="blessing">With the blessings of Allah<br />and the love of our family,</p>
        <h1 className="family-name">Murtuza Ismail Patel</h1>
        <p className="request">request the honour of your presence at the</p>
        <h2 className="ceremony-title">Wedding Ceremony</h2>
        <p className="granddaughter">of his beloved Grand Daughter</p>
      </section>

      <img className="flower flower-left" src="/assets/images/flower.webp" alt="" />
      <img className="flower flower-right" src="/assets/images/flower.webp" alt="" />
    </main>

    <section className="couple-section" aria-label="Couple and Nikah ceremony">
      <div ref={coupleIntroRef} className={`couple-intro${coupleVisible ? ' is-visible' : ''}`}>
        <div className="couple-card">
          <div className="couple-card-content">
            <div className="couple-names">
              <div className="person-block">
                <h2>Safa</h2>
                <p>D/o. Mr. Junaid Yusuf Patel</p>
              </div>
              <p className="weds">Weds</p>
              <div className="person-block">
                <h2>Farhan</h2>
                <p>S/o Mr. M. Ali M. Hussain Patel</p>
              </div>
            </div>
            <img className="horizontal-flowers" src="/assets/images/horizontal-flowers.webp" alt="" />
            <div className="couple-blessing">
              <p>With the blessings of Allah,<br />we invite you to witness our Nikah<br />and share in this blessed beginning</p>
              <p className="in-sha-allah">In Sha Allah</p>
            </div>
          </div>
        </div>
      </div>

      <EventPanel
        id="nikah-heading"
        title="Nikah"
        subtitle="Ceremony"
        eventDay="Saturday"
        eventDate="9 Jan 2027"
        eventTime="After Zuhr Salah"
        stackOrder={2}
        calendarEvent={{
          summary: 'Safa & Farhan — Nikah Ceremony',
          start: '20270109T133000',
          end: '20270109T153000',
          details: 'Nikah Ceremony — After Zuhr Salah. With the blessings of Allah, we invite you to celebrate this blessed beginning.',
        }}
      />

      <EventPanel
        id="reception-heading"
        title="Reception"
        subtitle="Ceremony"
        tagline={<>Join us for an evening of joy, blessings,<br />and celebration.</>}
        eventDay="Saturday"
        eventDate="9 Jan 2027"
        eventTime="7:00 PM till Midnight"
        venueName="Pada11 Maidan"
        venueAddress={<>Sector 37, Taloja, Panvel,<br />Maharashtra 410208</>}
        mapUrl="https://www.google.com/maps?q=33GM+3PJ+Pada11+maidan,+Sector+37,+Taloja,+Panvel,+Maharashtra+410208&ftid=0x3be7c1e3d1c95103:0xdddf2c7175a9fe7c&entry=gps&shh=CAE&lucs=,100826475,94231188,100821559,100849095,100838877,121816461,100850371,100798797,100848091&g_ep=CAISEjI2LjUwLjEuMDM3NjU0Mjg2MBgAIIgnKlksMTAwODI2NDc1LDk0MjMxMTg4LDEwMDgyMTU1OSwxMDA4NDkwOTUsMTAwODM4ODc3LDEyMTgxNjQ2MSwxMDA4NTAzNzEsMTAwNzk4Nzk3LDEwMDg0ODA5MUICSU4%3D&skid=70228389-8456-4403-acd0-df99b820813e&g_st=ic"
        mapAlt="Map showing Pada11 Maidan, Sector 37, Taloja, Panvel, Maharashtra"
        flowerMirrored
        showMap
        showMapsButton
        stackOrder={3}
        calendarEvent={{
          summary: 'Safa & Farhan — Reception Ceremony',
          start: '20270109T190000',
          end: '20270110T000000',
          details: 'Reception Ceremony — 7:00 PM till Midnight. Join us for an evening of joy, blessings, and celebration.',
          location: 'Pada11 Maidan, Sector 37, Taloja, Panvel, Maharashtra 410208',
        }}
      />
    </section>

    <section className="closing-section" aria-label="Closing message and contacts">
      <div className="welcome-zone">
        <div className="welcome-card">
          <p>We Await the Joy of</p>
          <h2>Welcoming You</h2>
          <p>Murtuza Ismail Patel, Arfat Murtuza Patel, Zaid Yusuf Patel</p>
        </div>
      </div>
      <div className="closing-separator" aria-hidden="true" />
      <div className="closing-footer">
        <img className="closing-flower closing-flower-left" src="/assets/images/flower.webp" alt="" aria-hidden="true" />
        <img className="closing-flower closing-flower-right" src="/assets/images/flower.webp" alt="" aria-hidden="true" />
        <p className="arabic-thanks" lang="ar" dir="rtl">جَزَاكَ اللَّهُ خَيْرًا</p>
        <p className="closing-message">Your presence and prayers will make these<br />blessed moments even more special.</p>
        <div className="closing-heart-line" aria-hidden="true">
          <span /><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.2-5.15-10.45-10.1C-.1 5.85 2.95 2 6.8 2 9.1 2 11 3.35 12 5.15 13 3.35 14.9 2 17.2 2c3.85 0 6.9 3.85 5.25 8.9C20.2 15.85 12 21 12 21Z" /></svg><span />
        </div>
        <p className="host-name">MURTUZA ISMAIL PATEL</p>
        <div className="contact-row">
          <a href="tel:+919773458943"><span className="phone-icon">☎</span>+919773458943</a>
          <a href="tel:+919870511561"><span className="phone-icon">☎</span>+919870511561</a>
        </div>
        <button className="top-button" type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Move to top <span>↑</span></button>
        <p className="footer-credit">
          Made with <span className="credit-heart" aria-label="love">♥</span> by{' '}
          <a href="https://eaznexora.com/" target="_blank" rel="noreferrer">Eaz Nexora</a>
        </p>
      </div>
    </section>
    </>
  );
}
