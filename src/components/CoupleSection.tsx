import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Instagram } from 'lucide-react';
import { WEDDING_DATA, CouplePerson } from '../data/weddingData';
import { PortraitFloralHaloSvg, RumahGadangCrest } from './MinangOrnaments';
import { SafeImage } from './SafeImage';

const ProfileBlock: React.FC<{ person: CouplePerson }> = ({ person }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    className="flex flex-col items-center text-center"
  >
    {/* Oval Gold-Ringed Portrait with Swaying Floral Leaf Halo */}
    <div className="relative flex items-center justify-center">
      <motion.div
        animate={{ rotate: [-2.5, 2.5, -2.5] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -inset-6 flex items-center justify-center"
      >
        <PortraitFloralHaloSvg className="w-60 h-60 sm:w-64 sm:h-64" />
      </motion.div>

      <motion.div
        initial={{ scale: 0.84, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 p-1.5 rounded-full border-2 border-[#C4A97E] bg-[#FAF5EC] shadow-md"
      >
        <div className="w-44 h-52 sm:w-48 sm:h-56 rounded-full overflow-hidden border border-[#4A1A20]/15 bg-[#DFC1BA]/30">
          <SafeImage
            src={person.photo}
            alt={person.photoAlt}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </motion.div>
    </div>

    <h3 className="mt-5 font-script text-4xl sm:text-[42px] text-[#2C1B18] leading-tight">
      {person.shortName}
    </h3>
    <p className="mt-0.5 font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] uppercase text-[#2C1B18]">
      {person.fullName}
    </p>
    <p className="mt-1.5 text-xs text-[#6D5B54]">{person.childOrder}</p>
    <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#2C1B18]/85">
      {person.parentsLine}
    </p>

    <a
      href={person.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3.5 inline-flex items-center gap-1.5 min-h-[36px] px-4 py-1.5 rounded-full bg-[#C4A97E] hover:bg-[#B29466] text-[#FAF5EC] text-xs font-medium transition-colors shadow-xs"
    >
      <Instagram className="w-3.5 h-3.5" strokeWidth={1.8} />
      <span>{person.instagram}</span>
    </a>
  </motion.article>
);

export const CoupleSection: React.FC = () => {
  const bottomRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bottomRef,
    offset: ['start end', 'end start'],
  });
  const stageY = useTransform(scrollYProgress, [0, 1], ['10%', '-6%']);

  return (
    <section id="mempelai" className="relative overflow-hidden bg-[#DFC1BA]">
      {/* Etched Botanical Backdrop */}
      <div className="absolute inset-0 opacity-65 pointer-events-none">
        <SafeImage
          src={WEDDING_DATA.forestBackdrop}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Cream Double-Arched Card */}
      <div className="relative z-10 px-4 sm:px-7 py-10">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FAF5EC]/96 rounded-t-[170px] rounded-b-[170px] border-2 border-[#C4A97E]/65 px-6 sm:px-10 pt-10 pb-14 text-center shadow-xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              initial={{ y: -14, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <RumahGadangCrest className="mb-3" />
            </motion.div>
            <h2 className="font-script text-4xl sm:text-5xl text-[#2C1B18] leading-tight">
              We Are
              <br />
              Getting Married!
            </h2>
            <p className="mt-3 text-xs sm:text-[13px] leading-relaxed text-[#6D5B54] max-w-xs mx-auto">
              Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Ya Allah semoga ridho-Mu tercurah mengiringi pernikahan kami:
            </p>
          </motion.div>

          <div className="mt-9 flex flex-col items-center">
            <ProfileBlock person={WEDDING_DATA.groom} />

            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="my-7 font-serif text-4xl text-[#2C1B18]"
              aria-hidden="true"
            >
              &amp;
            </motion.div>

            <ProfileBlock person={WEDDING_DATA.bride} />
          </div>
        </motion.div>
      </div>

      {/* Scenic Rumah Gadang Parallax Bottom Divider Transition */}
      <div ref={bottomRef} className="relative z-10 h-44 sm:h-52 w-full overflow-hidden">
        <motion.div style={{ y: stageY }} className="w-full h-[116%]">
          <SafeImage
            src={WEDDING_DATA.rumahGadangScene}
            alt="Ilustrasi Rumah Gadang Minangkabau"
            className="w-full h-full object-cover object-bottom"
          />
        </motion.div>
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#4A1A20] to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
};
