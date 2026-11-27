import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WEDDING_DATA } from './data/weddingData';
import { weddingAudio } from './utils/audioPlayer';
import { OpeningCover } from './components/OpeningCover';
import { HeroQuoteSection } from './components/HeroQuoteSection';
import { CoupleSection } from './components/CoupleSection';
import { SaveDateEventSection } from './components/SaveDateEventSection';
import { GallerySection } from './components/GallerySection';
import { LoveStorySection } from './components/LoveStorySection';
import { WeddingGiftSection } from './components/WeddingGiftSection';
import { RsvpGuestbookSection } from './components/RsvpGuestbookSection';
import { ClosingSection } from './components/ClosingSection';
import { FloatingControls } from './components/FloatingControls';
import { SafeImage } from './components/SafeImage';
import { CarvedGoldArchSvg, PayungKuningSvg } from './components/MinangOrnaments';
import { FlyingBirdsLayer, GoldenPetalsOverlay } from './components/MotionParticles';

function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return 'Tamu Undangan Terhormat';
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('to') || params.get('kepada') || params.get('guest');
  if (!raw || !raw.trim()) return 'Tamu Undangan Terhormat';
  return raw.trim();
}

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [coverCycle, setCoverCycle] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isUserMuted, setIsUserMuted] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(false);
  const [guestName] = useState<string>(() => getGuestNameFromUrl());
  const scrollRafRef = useRef<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userPausedRef = useRef(false);

  // Autoplay music on page open + pause automatically when user leaves the tab
  useEffect(() => {
    if (audioRef.current) {
      weddingAudio.attachElement(audioRef.current);
    }
    const unsubscribe = weddingAudio.subscribe((playing) => {
      setIsMusicPlaying(playing);
      if (playing) {
        setIsUserMuted(false);
      }
    });
    let interactionListenersActive = false;

    const cleanupInteractionListeners = () => {
      if (!interactionListenersActive) return;
      interactionListenersActive = false;
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('mousedown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };

    const handleFirstInteraction = async () => {
      if (userPausedRef.current || document.hidden) {
        cleanupInteractionListeners();
        return;
      }
      const started = await weddingAudio.play();
      if (started) {
        setIsUserMuted(false);
        cleanupInteractionListeners();
      }
    };

    const tryAutoPlay = async () => {
      if (document.hidden || userPausedRef.current) return;
      const started = await weddingAudio.play();
      if (started) {
        setIsUserMuted(false);
        cleanupInteractionListeners();
        return;
      }
      if (!interactionListenersActive && !userPausedRef.current) {
        interactionListenersActive = true;
        window.addEventListener('pointerdown', handleFirstInteraction, { capture: true, passive: true });
        window.addEventListener('mousedown', handleFirstInteraction, { capture: true, passive: true });
        window.addEventListener('touchstart', handleFirstInteraction, { capture: true, passive: true });
        window.addEventListener('click', handleFirstInteraction, { capture: true, passive: true });
        window.addEventListener('keydown', handleFirstInteraction, { capture: true, passive: true });
      }
    };

    void tryAutoPlay();

    const audioEl = audioRef.current;
    const handleCanPlay = () => {
      if (!weddingAudio.getIsPlaying() && !userPausedRef.current && !document.hidden) {
        void tryAutoPlay();
      }
    };
    audioEl?.addEventListener('canplaythrough', handleCanPlay, { once: true });

    const handleVisibilityChange = () => {
      if (document.hidden) {
        weddingAudio.pause();
        setIsUserMuted(true);
        cleanupInteractionListeners();
      }
    };

    const handlePageHide = () => {
      weddingAudio.pause();
      setIsUserMuted(true);
      cleanupInteractionListeners();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      unsubscribe();
      cleanupInteractionListeners();
      audioEl?.removeEventListener('canplaythrough', handleCanPlay);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('pagehide', handlePageHide);
      weddingAudio.pause();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpened ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  // Smooth 29-second video-paced auto-scroll (00:18 -> 00:46) when enabled
  useEffect(() => {
    if (!isAutoScrolling || !isOpened) {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      return;
    }

    let lastTime = performance.now();
    const totalScrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pixelsPerMs = Math.max(0.08, totalScrollable / 29000);

    const stopOnUserInteraction = () => setIsAutoScrolling(false);
    window.addEventListener('wheel', stopOnUserInteraction, { passive: true });
    window.addEventListener('touchstart', stopOnUserInteraction, { passive: true });

    const step = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      const nextY = window.scrollY + dt * pixelsPerMs;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (nextY >= maxScroll) {
        window.scrollTo(0, maxScroll);
        setIsAutoScrolling(false);
        return;
      }
      window.scrollTo(0, nextY);
      scrollRafRef.current = requestAnimationFrame(step);
    };

    scrollRafRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener('wheel', stopOnUserInteraction);
      window.removeEventListener('touchstart', stopOnUserInteraction);
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [isAutoScrolling, isOpened]);

  const handleOpenInvitation = async () => {
    setIsOpened(true);
    window.scrollTo(0, 0);
    if (!userPausedRef.current) {
      setIsUserMuted(false);
      await weddingAudio.play();
    }
  };

  const handleToggleMusic = async () => {
    if (isMusicPlaying) {
      userPausedRef.current = true;
      setIsUserMuted(true);
      weddingAudio.pause();
    } else {
      userPausedRef.current = false;
      setIsUserMuted(false);
      await weddingAudio.play();
    }
  };

  const handleReopenCover = () => {
    setIsAutoScrolling(false);
    setCoverCycle((c) => c + 1);
    setIsOpened(false);
  };

  return (
    <div className="min-h-screen bg-[#4A1A20] text-[#2C1B18]">
      <audio
        ref={audioRef}
        src={`${WEDDING_DATA.audioUrl}#t=${WEDDING_DATA.audioStartTime}`}
        autoPlay
        playsInline
        preload="auto"
        className="hidden"
      />
      <AnimatePresence>
        {!isOpened && (
          <OpeningCover
            key={`cover-${coverCycle}`}
            guestName={guestName}
            isMusicPlaying={isMusicPlaying}
            isUserMuted={isUserMuted}
            onToggleMusic={handleToggleMusic}
            onOpen={handleOpenInvitation}
          />
        )}
      </AnimatePresence>

      {/* Desktop Split Heritage Showcase + Full-Width Mobile Vertical Invitation */}
      <div className="lg:flex lg:min-h-screen">
        {/* Desktop Sticky Left Minang Heritage Display */}
        <aside
          aria-label="Sorotan Undangan Adat Minang"
          className="hidden lg:flex lg:w-[46%] lg:fixed lg:inset-y-0 lg:left-0 bg-[#DFC1BA] flex-col items-center justify-center overflow-hidden border-r border-[#C4A97E]/45"
        >
          <div className="absolute inset-0">
            <SafeImage
              src={WEDDING_DATA.forestBackdrop}
              alt="Latar ilustrasi Minang Heritage"
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          <FlyingBirdsLayer className="z-10" />
          <GoldenPetalsOverlay className="z-30" />

          <motion.div
            animate={{ rotate: [-1.6, 1.6, -1.6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
            className="pointer-events-none absolute bottom-10 left-6 w-28 z-20"
          >
            <PayungKuningSvg className="w-full h-auto" />
          </motion.div>

          <motion.div
            animate={{ rotate: [1.6, -1.6, 1.6] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
            className="pointer-events-none absolute bottom-10 right-6 w-28 z-20"
          >
            <PayungKuningSvg flip className="w-full h-auto" />
          </motion.div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] z-20">
            <SafeImage
              src={WEDDING_DATA.rumahGadangScene}
              alt="Rumah Gadang Minangkabau"
              className="w-full h-full object-cover object-bottom"
              style={{
                WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
                maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
              }}
            />
          </div>

          <div className="relative z-20 w-[78%] max-w-[340px] bg-[#4A1A20]/96 rounded-t-[160px] rounded-b-xl px-8 py-14 text-center text-[#FAF5EC] shadow-2xl border border-[#C4A97E]/45">
            <CarvedGoldArchSvg className="absolute inset-0 w-full h-full" />
            <div className="relative z-10">
              <p className="font-script text-3xl text-[#E6CE9A]">The Wedding of</p>
              <h1 className="mt-2 font-serif text-4xl font-medium tracking-[0.12em] uppercase">
                {WEDDING_DATA.groom.shortName}
              </h1>
              <p className="my-1 font-script text-3xl text-[#E6CE9A]">&amp;</p>
              <h2 className="font-serif text-4xl font-medium tracking-[0.12em] uppercase">
                {WEDDING_DATA.bride.shortName}
              </h2>
              <p className="mt-4 text-xs tracking-[0.28em] text-[#FAF5EC]/85 tabular-nums">
                {WEDDING_DATA.dateDots}
              </p>
            </div>
          </div>
        </aside>

        {/* Scrollable Invitation Flow (Full Width Mobile, Right 54% Desktop) */}
        <main className="w-full lg:w-[54%] lg:ml-[46%] min-h-screen bg-[#4A1A20]">
          <HeroQuoteSection />
          <CoupleSection />
          <SaveDateEventSection />
          <GallerySection />
          <LoveStorySection />
          <WeddingGiftSection />
          <RsvpGuestbookSection defaultGuestName={guestName} />
          <ClosingSection />
        </main>
      </div>

      {isOpened && (
        <FloatingControls
          isMusicPlaying={isMusicPlaying}
          isAutoScrolling={isAutoScrolling}
          onToggleMusic={handleToggleMusic}
          onToggleAutoScroll={() => setIsAutoScrolling((prev) => !prev)}
          onReopenCover={handleReopenCover}
        />
      )}
    </div>
  );
}
