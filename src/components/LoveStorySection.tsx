import React from 'react';
import { motion } from 'motion/react';
import { WEDDING_DATA } from '../data/weddingData';
import { RumahGadangCrest } from './MinangOrnaments';
import { GoldenPetalsOverlay } from './MotionParticles';
import { SafeImage } from './SafeImage';

export const LoveStorySection: React.FC = () => {
  return (
    <section
      id="kisah"
      style={{ perspective: 1000 }}
      className="relative overflow-hidden bg-[#DFC1BA] px-4 sm:px-7 py-12"
    >
      {/* Etched Botanical Backdrop */}
      <div className="absolute inset-0 opacity-70 pointer-events-none">
        <SafeImage
          src={WEDDING_DATA.forestBackdrop}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Subtle top Rumah Gadang silhouette transition */}
      <motion.div
        initial={{ opacity: 0.55, y: -12 }}
        whileInView={{ opacity: 0.16, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 overflow-hidden"
      >
        <SafeImage
          src={WEDDING_DATA.rumahGadangScene}
          alt=""
          className="w-full h-full object-cover object-top"
        />
      </motion.div>

      <GoldenPetalsOverlay className="opacity-55" />

      <div className="relative z-10 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-6"
        >
          <RumahGadangCrest className="mb-2" />
          <h2 className="font-script text-4xl sm:text-5xl text-[#2C1B18]">
            Love Story
          </h2>
        </motion.div>

        {/* Framed Couple Photo in Traditional Gold Trim */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 p-2 bg-[#FAF5EC] rounded-2xl border-2 border-[#C4A97E]/80 shadow-lg"
        >
          <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#2E0E13]">
            <SafeImage
              src={WEDDING_DATA.gallery[0].src}
              alt={WEDDING_DATA.gallery[0].alt}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </motion.div>

        <div className="space-y-4">
          {WEDDING_DATA.loveStory.map((story, idx) => (
            <motion.article
              key={story.title}
              initial={{ opacity: 0, y: 30, rotateX: 8, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#FAF5EC]/95 rounded-2xl border-2 border-[#C4A97E]/75 p-5 sm:p-6 text-left shadow-lg"
            >
              <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#2C1B18]">
                {story.title}
              </h3>
              <p className="mt-0.5 font-serif text-sm text-[#9D7F53] font-medium">
                {story.date}
              </p>
              <p className="mt-2.5 text-xs sm:text-[13px] text-[#4A3B36] leading-relaxed">
                {story.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
