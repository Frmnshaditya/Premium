import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { WEDDING_DATA } from '../data/weddingData';
import { SongketDivider } from './MinangOrnaments';
import { GoldenPetalsOverlay } from './MotionParticles';
import { SafeImage } from './SafeImage';

export const HeroQuoteSection: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section id="beranda" className="relative bg-[#4A1A20] overflow-hidden">
      <GoldenPetalsOverlay className="z-10 opacity-65" />

      <div className="relative flex">
        <div
          className="w-4 sm:w-6 shrink-0 songket-strip-v border-r border-[#C4A97E]/40"
          aria-hidden="true"
        />

        <div className="flex-1 min-w-0 py-6 px-3 sm:px-5">
          {/* Framed Prewedding Photo with Ken Burns Reveal */}
          <motion.div
            ref={frameRef}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden rounded-t-2xl border border-[#C4A97E]/50 bg-[#2E0E13]"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <motion.div
                style={{ y: photoY }}
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-[112%] -mt-[6%]"
              >
                <SafeImage
                  src={WEDDING_DATA.heroPreweddingPhoto}
                  alt={WEDDING_DATA.heroPreweddingAlt}
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Cream Quote Card with P & P Monogram */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF5EC] rounded-b-2xl px-6 py-9 sm:px-8 sm:py-10 text-center shadow-lg border-x border-b border-[#C4A97E]/40"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-serif text-4xl tracking-wide text-[#B69666] leading-none"
            >
              {WEDDING_DATA.monogram.first}
              <span className="font-script text-3xl mx-1.5 text-[#9D7F53]">&amp;</span>
              {WEDDING_DATA.monogram.second}
            </motion.div>

            <div className="my-4 flex items-center justify-center gap-3" aria-hidden="true">
              <span className="h-px w-10 bg-[#C4A97E]/50" />
              <span className="text-[10px] text-[#9D7F53]">✦</span>
              <span className="h-px w-10 bg-[#C4A97E]/50" />
            </div>

            <p className="font-serif italic text-[15px] sm:text-base leading-relaxed text-[#2C1B18]/85">
              {WEDDING_DATA.quote.text}
            </p>
            <p className="mt-4 font-serif italic text-sm font-medium text-[#4A1A20]">
              {WEDDING_DATA.quote.source}
            </p>
          </motion.div>
        </div>

        <div
          className="w-4 sm:w-6 shrink-0 songket-strip-v border-l border-[#C4A97E]/40"
          aria-hidden="true"
        />
      </div>

      <SongketDivider />
    </section>
  );
};
