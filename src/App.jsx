import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingData } from './data/wedding.js';
import { SilkVeilOpening } from './components/ui/SilkVeilOpening.jsx';
import { AtmosphericCanvas } from './components/ui/AtmosphericCanvas.jsx';
import { FloatingPetals } from './components/ui/FloatingPetals.jsx';
import { MusicToggle } from './components/ui/MusicToggle.jsx';
import { WeddingIntro } from './sections/WeddingIntro.jsx';
import { CordialInvite } from './sections/CordialInvite.jsx';
import { DateReveal } from './sections/DateReveal.jsx';
import { Countdown } from './sections/Countdown.jsx';
import { EventsTimeline } from './sections/EventsTimeline.jsx';
import { VenueSection } from './sections/VenueSection.jsx';
import { BlessingsSection } from './sections/BlessingsSection.jsx';
import { PrivateBlessings } from './sections/PrivateBlessings.jsx';
import { Footer } from './sections/Footer.jsx';

function isPrivateBlessingsRoute() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '');
  return path === '/couple-blessings';
}

function App() {
  const isPrivateRoute = isPrivateBlessingsRoute();
  const [isVeilOpen, setIsVeilOpen] = useState(false);
  const [introVisible, setIntroVisible] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const fadeTimerRef = useRef(null);

  // Always start freshly at the top with the ribbon unopened on every load
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Gently prevent scrolling while the opening silk veil is closed (main site only)
  useEffect(() => {
    if (isPrivateRoute) {
      document.body.style.overflow = '';
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = isVeilOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isVeilOpen, isPrivateRoute]);

  // Clean up any active volume fade timer on unmount
  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    };
  }, []);

  const fadeInAudio = useCallback((audio) => {
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    audio.volume = 0.56;
    const target = 0.85;
    fadeTimerRef.current = window.setInterval(() => {
      const next = Math.min(target, audio.volume + 0.05);
      audio.volume = next;
      if (next >= target) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    }, 65);
  }, []);

  const playMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.56;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setIsPlaying(true);
          fadeInAudio(audio);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    } else {
      setIsPlaying(true);
      fadeInAudio(audio);
    }
  }, [fadeInAudio]);

  const pauseMusic = useCallback(() => {
    const audio = audioRef.current;
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    audio?.pause();
    setIsPlaying(false);
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isPlaying) {
      userPausedRef.current = true;
      pauseMusic();
    } else {
      userPausedRef.current = false;
      playMusic();
    }
  }, [isPlaying, pauseMusic, playMusic]);

  // Start music instantly inside the user's tap gesture on the opening ribbon
  const handleVeilTap = useCallback(() => {
    userPausedRef.current = false;
    playMusic();
  }, [playMusic]);

  const handlePartStart = useCallback(() => {
    setIntroVisible(true);
  }, []);

  const handleOpenComplete = useCallback(() => {
    setIsVeilOpen(true);
  }, []);

  // Reopen fresh: top of page, unopened ribbon, unscratched heart, rewound song
  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    pauseMusic();
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
    }
    userPausedRef.current = false;
    setIntroVisible(false);
    setIsVeilOpen(false);
    setSessionKey((prev) => prev + 1);
  }, [pauseMusic]);

  const handleContinue = useCallback(() => {
    const nextSection = document.getElementById('invitation');
    nextSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // Separate private blessings route accessible only with the couple's passcode
  if (isPrivateRoute) {
    return (
      <main className="editorial-canvas relative min-h-[100dvh] w-full overflow-x-clip">
        <AtmosphericCanvas />
        <FloatingPetals />
        <PrivateBlessings />
      </main>
    );
  }

  return (
    <main className="editorial-canvas relative min-h-[100dvh] w-full overflow-x-clip">
      {/* Looping background wedding song preloaded for instant tap-to-play */}
      <audio
        ref={audioRef}
        src={weddingData.audio.src}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Show minimal Play / Pause button only after opening the invitation */}
      <MusicToggle
        isPlaying={isPlaying}
        isVisible={introVisible}
        onToggle={handleToggleMusic}
      />

      {/* Live 60fps cinematic watercolor, light-ray, bokeh & sparkle canvas */}
      <AtmosphericCanvas />

      {/* Subtle drifting translucent petals layered softly over the canvas */}
      <FloatingPetals />

      {/* Opening experience: full-viewport ivory silk veil + dusty-blue satin bow */}
      <SilkVeilOpening
        key={`veil-${sessionKey}`}
        onTap={handleVeilTap}
        onPartStart={handlePartStart}
        onOpenComplete={handleOpenComplete}
        promptText={weddingData.intro.promptText}
      />

      {/* Section 1: Borderless editorial Wedding Introduction */}
      <WeddingIntro
        isRevealed={introVisible}
        onReplay={handleReplay}
        onContinue={handleContinue}
      />

      {/* Intimate transitional invitation note leading into the date reveal */}
      <CordialInvite />

      {/* Section 2: Seamless interactive silver-blue glitter Date Reveal (resets fresh on replay) */}
      <DateReveal key={`date-${sessionKey}`} resetKey={sessionKey} />

      {/* Section 3: Live wedding countdown to 2 March 2027 */}
      <Countdown />

      {/* Section 4: Borderless Wedding Celebrations Timeline (resets scroll unfurl on replay) */}
      <EventsTimeline key={`events-${sessionKey}`} />

      {/* Section 5: Venue & Location with Google Maps */}
      <VenueSection />

      {/* Section 6 & 7: Send Your Blessings & Separate Blessings Wall */}
      <BlessingsSection />

      {/* Closing Premium Footer */}
      <Footer onReplay={handleReplay} />
    </main>
  );
}

export default App;
