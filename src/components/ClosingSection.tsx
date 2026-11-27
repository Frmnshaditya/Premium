import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { WEDDING_DATA } from '../data/weddingData';
import { PayungKuningSvg } from './MinangOrnaments';
import { FlyingBirdsLayer, GoldenPetalsOverlay } from './MotionParticles';
import { SafeImage } from './SafeImage';

export const ClosingSection: React.FC = () => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end end'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '0%']);
  const rumahY = useTransform(scrollYProgress, [0, 1], ['14%', '0%']);

  return (
    <footer
      ref={sceneRef}
      className="relative overflow-hidden bg-[#DFC1BA] text-[#FAF5EC]"
    >
      {/* Full Scenic 3D Parallax Closing Panorama matching 00:44 - 00:46 */}
      <div className="relative h-[460px] sm:h-[520px] w-full overflow-hidden">
        {/* Far Forest Sky Layer */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 h-[112%]">
          <SafeImage
            src={WEDDING_DATA.forestBackdrop}
            alt=""
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        <FlyingBirdsLayer />
        <GoldenPetalsOverlay className="z-20" />

        {/* Swaying Left & Right Payung Kuning */}
        <motion.div
          animate={{ rotate: [-1.8, 1.8, -1.8] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'bottom center' }}
          className="pointer-events-none absolute bottom-12 -left-2 sm:left-4 z-10 w-24 sm:w-28"
        >
          <PayungKuningSvg className="w-full h-auto" />
        </motion.div>

        <motion.div
          animate={{ rotate: [1.8, -1.8, 1.8] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'bottom center' }}
          className="pointer-events-none absolute bottom-12 -right-2 sm:right-4 z-10 w-24 sm:w-28"
        >
          <PayungKuningSvg flip className="w-full h-auto" />
        </motion.div>

        {/* Foreground Rumah Gadang Rising Layer */}
        <motion.div
          style={{ y: rumahY }}
          className="absolute inset-x-0 bottom-0 h-[72%] z-10"
        >
          <SafeImage
            src={WEDDING_DATA.rumahGadangScene}
            alt="Ilustrasi Rumah Gadang Minangkabau penutup undangan"
            className="w-full h-full object-cover object-bottom"
            style={{
              WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
              maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)',
            }}
          />
        </motion.div>

        <div
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#1A080B]/95 via-[#2E0E13]/55 to-transparent"
          aria-hidden="true"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-x-0 bottom-0 z-30 px-6 pb-12 pt-16 text-center max-w-md mx-auto"
        >
          <p className="text-xs sm:text-[13px] leading-relaxed text-[#FAF5EC]/90 drop-shadow-sm">
            {WEDDING_DATA.closing.message}
          </p>
          <p className="mt-4 text-xs font-medium text-[#E6CE9A]">
            {WEDDING_DATA.closing.label}
          </p>
          <h2 className="mt-1 font-script text-5xl sm:text-[54px] text-[#FAF5EC] leading-none drop-shadow-md">
            {WEDDING_DATA.coupleDisplay}
          </h2>
        </motion.div>
      </div>
    </footer>
  );
};
