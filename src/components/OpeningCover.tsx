import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MailOpen, Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import {
  CarvedGoldArchSvg,
  PayungKuningSvg,
  SuntiangCrownSvg,
} from './MinangOrnaments';
import {
  FlyingBirdsLayer,
  GoldenPetalsOverlay,
  RoseClusterCornerSvg,
  SwirlingLeavesBurst,
} from './MotionParticles';
import { SafeImage } from './SafeImage';

interface OpeningCoverProps {
  guestName: string;
  isMusicPlaying: boolean;
  isUserMuted?: boolean;
  onToggleMusic: () => void;
  onOpen: () => void;
}

export const OpeningCover: React.FC<OpeningCoverProps> = ({
  guestName,
  isMusicPlaying,
  isUserMuted = false,
  onToggleMusic,
  onOpen,
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    const startedAt = Date.now();
    const timer = window.setInterval(() => {
      const sec = (Date.now() - startedAt) / 1000;
      setElapsedSec(sec);
      if (sec >= 17.2) {
        window.clearInterval(timer);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      key="minang-opening-cover"
      initial={{ y: 0, opacity: 1 }}
      exit={{
        y: '-100%',
        transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F2C3D4] via-[#E7AEC3] to-[#D99BB2] px-3 py-3 sm:px-6 sm:py-5"
      role="dialog"
      aria-modal="true"
      aria-label="Sampul Undangan Pernikahan Putra dan Putri"
    >
      {/* Subtle Dusty-Pink Satin Sheen Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.45),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(74,26,32,0.18),transparent_60%)]"
      />

      {/* Top Small Monogram, Title & Audio Trigger */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mb-2 sm:mb-3 w-full max-w-[420px] flex items-center justify-between shrink-0"
      >
        <div className="w-9" aria-hidden="true" />

        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Matikan musik intro' : 'Putar musik intro'}
          title={isMusicPlaying ? 'Matikan Musik' : 'Putar Musik'}
          className="w-9 h-9 rounded-full border border-[#4A1A20]/25 bg-[#FAF5EC]/85 text-[#4A1A20] flex items-center justify-center shadow-xs hover:bg-[#FAF5EC] transition-colors cursor-pointer"
        >
          {isUserMuted ? (
            <VolumeX className="w-4 h-4" />
          ) : (
            <Volume2 className={`w-4 h-4 ${!isMusicPlaying ? 'animate-pulse' : ''}`} />
          )}
        </button>
      </motion.div>

      {/* Main 3D Layered Minang Heritage Stage Viewport synced to exact 00:00 - 00:17 video timeline */}
      <div
        style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
        className="relative w-full max-w-[420px] flex-1 max-h-[760px] rounded-[24px] border-2 border-[#C4A97E]/70 overflow-hidden bg-[#DFC1BA] shadow-2xl flex items-center justify-center"
      >
        {/* 00:00.0 - 00:01.0: Golden Suntiang Crown Close-Up Zoom-Out */}
        <motion.div
          initial={{ scale: 2.8, opacity: 1 }}
          animate={{ scale: 0.7, opacity: 0 }}
          transition={{ duration: 1.05, delay: 0.0, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-[#F3D89A]/40"
        >
          <SuntiangCrownSvg className="w-64 sm:w-80 drop-shadow-[0_0_24px_rgba(230,190,100,0.9)]" />
        </motion.div>

        {/* 00:00.5 - 00:10.5: Far Background Etched Blush Forest with Slow 3D Camera Drift */}
        <motion.div
          initial={{ scale: 1.24, opacity: 0.45 }}
          animate={{ scale: [1.24, 1.0, 1.04], opacity: 1 }}
          transition={{
            duration: 10.5,
            times: [0, 0.22, 1],
            ease: 'easeOut',
          }}
          className="absolute inset-0"
        >
          <SafeImage
            src={WEDDING_DATA.forestBackdrop}
            alt="Latar ilustrasi hutan tropis Minangkabau"
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#DFC1BA]/25 via-transparent to-[#3D1419]/82"
            aria-hidden="true"
          />
        </motion.div>

        {/* 00:01.2: Gold Traditional Side Drapes (Kain Emas Kiri & Kanan) */}
        <motion.div
          initial={{ x: -24, opacity: 0 }}
          animate={{ x: 0, opacity: 0.9 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-3 sm:w-4 songket-strip-v border-r border-[#E6CE9A]/70 z-10"
        />
        <motion.div
          initial={{ x: 24, opacity: 0 }}
          animate={{ x: 0, opacity: 0.9 }}
          transition={{ duration: 0.9, delay: 1.2 }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-3 sm:w-4 songket-strip-v border-l border-[#E6CE9A]/70 z-10"
        />

        {/* 00:01 - 00:10: Flying Birds & 00:08 - 00:12: Swirling Leaves */}
        <FlyingBirdsLayer className="z-10" />
        <SwirlingLeavesBurst className="z-30" />
        <GoldenPetalsOverlay className="z-30" />

        {/* 00:11.0 - 00:16.8: Maroon Carved Antique-Gold Arch Card & Staggered Names */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0, rotateX: 16, y: 24 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0, y: -18 }}
          transition={{ duration: 1.15, delay: 11.0, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-20 w-[86%] max-w-[330px] bg-[#4A1A20]/96 rounded-t-[165px] rounded-b-xl px-6 pt-11 pb-16 text-center text-[#FAF5EC] shadow-2xl border border-[#C4A97E]/45"
        >
          <CarvedGoldArchSvg className="absolute inset-0 w-full h-full" />

          <div className="relative z-10 flex flex-col items-center">
            {/* 00:12.4 */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 12.4 }}
              className="font-script text-3xl text-[#E6CE9A]"
            >
              The Wedding of
            </motion.p>

            {/* 00:13.1 */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 13.1 }}
              className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium tracking-[0.12em] uppercase text-[#FAF5EC] leading-none"
            >
              {WEDDING_DATA.groom.shortName}
            </motion.h1>

            {/* 00:13.7 */}
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 13.7 }}
              className="my-1 font-script text-2xl sm:text-3xl text-[#E6CE9A] leading-none"
            >
              &amp;
            </motion.span>

            {/* 00:14.2 */}
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 14.2 }}
              className="font-serif text-3xl sm:text-4xl font-medium tracking-[0.12em] uppercase text-[#FAF5EC] leading-none"
            >
              {WEDDING_DATA.bride.shortName}
            </motion.h2>

            {/* 00:14.8 */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 14.8 }}
              className="mt-3 text-xs tracking-[0.3em] text-[#FAF5EC]/85 tabular-nums"
            >
              {WEDDING_DATA.dateDots}
            </motion.p>

            {/* 00:15.8 Guest Greeting & 00:16.2 Buka Undangan CTA */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 15.8 }}
              className="mt-4 pt-3 border-t border-[#C4A97E]/25 w-full"
            >
              <p className="text-[11px] text-[#FAF5EC]/75">
                Kepada Yth. Bapak/Ibu/Saudara/i
              </p>
              <p className="mt-0.5 font-serif text-lg font-medium text-[#E6CE9A] truncate">
                {guestName}
              </p>
            </motion.div>

            <motion.button
              type="button"
              onClick={onOpen}
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.55, delay: 16.2 }}
              className="mt-3.5 inline-flex items-center justify-center gap-2 min-h-[42px] px-6 py-2 bg-[#C4A97E] hover:bg-[#D8BF96] text-[#2C1B18] text-xs font-semibold tracking-[0.1em] uppercase rounded-full shadow-lg transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6CE9A]"
            >
              <MailOpen className="w-4 h-4" strokeWidth={1.8} />
              <span>Buka Undangan</span>
            </motion.button>
          </div>
        </motion.div>

        {/* 00:01.8 - 00:03.0: Left & Right Payung Kuning (Enter + Outward Tilt + Gentle Breeze Sway) */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.15, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute bottom-6 left-0 z-20 w-24 sm:w-28"
        >
          <motion.div
            animate={{ rotate: [-5, -1.5, -5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
          >
            <PayungKuningSvg className="w-full h-auto drop-shadow-md" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1.15, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute bottom-6 right-0 z-20 w-24 sm:w-28"
        >
          <motion.div
            animate={{ rotate: [5, 1.5, 5] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: 'bottom center' }}
          >
            <PayungKuningSvg flip className="w-full h-auto drop-shadow-md" />
          </motion.div>
        </motion.div>

        {/* 00:01.0 - 00:02.0: Foreground Rumah Gadang Rising at Bottom Center */}
        <motion.div
          initial={{ y: 95, scale: 0.9, opacity: 0 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 1.0, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[27%] z-20 flex justify-center overflow-hidden"
        >
          <SafeImage
            src={WEDDING_DATA.rumahGadangScene}
            alt="Ilustrasi Rumah Gadang Minangkabau dan bunga mawar merah marun"
            className="w-full h-full object-cover object-bottom"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
            }}
          />
        </motion.div>

        {/* 00:15.5 - 00:17.0: Corner Burgundy & Cream Roses Bloom */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, delay: 15.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'bottom left' }}
          className="pointer-events-none absolute bottom-0 left-0 z-30 w-24 sm:w-28"
        >
          <RoseClusterCornerSvg className="w-full h-auto" />
        </motion.div>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, delay: 15.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'bottom right' }}
          className="pointer-events-none absolute bottom-0 right-0 z-30 w-24 sm:w-28"
        >
          <RoseClusterCornerSvg flip className="w-full h-auto" />
        </motion.div>

        {/* Discreet Skip / Open trigger during 00:02 - 00:16 */}
        {elapsedSec >= 2 && elapsedSec < 16.2 && (
          <button
            type="button"
            onClick={onOpen}
            className="absolute bottom-3 right-3 z-40 px-3.5 py-1.5 rounded-full bg-[#4A1A20]/80 hover:bg-[#4A1A20] text-[#FAF5EC] text-[11px] font-medium border border-[#E6CE9A]/50 backdrop-blur-sm transition-colors cursor-pointer"
          >
            Lewati Intro →
          </button>
        )}
      </div>
    </motion.div>
  );
};
