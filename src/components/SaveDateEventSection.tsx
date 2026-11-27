import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, CalendarPlus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { RumahGadangCrest } from './MinangOrnaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getTimeLeft(iso: string): TimeLeft {
  const diff = Math.max(0, new Date(iso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export const SaveDateEventSection: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(WEDDING_DATA.dateISO),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(WEDDING_DATA.dateISO));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdownItems = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ];

  return (
    <section
      id="acara"
      style={{ perspective: 1000 }}
      className="relative bg-gradient-to-b from-[#4A1A20] via-[#3A1217] to-[#2E0E13] px-4 sm:px-7 pt-10 pb-14 text-center"
    >
      {/* Save The Date & Sequential Cascade Countdown */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <RumahGadangCrest className="mb-2" />
        </motion.div>

        <h2 className="font-script text-4xl sm:text-5xl text-[#FAF5EC]">
          Save The Date
        </h2>

        <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3 max-w-sm mx-auto">
          {countdownItems.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 22, scale: 0.88 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-[#BFA67E] border border-[#E6CE9A]/60 rounded-lg py-3 px-1.5 text-[#FAF5EC] shadow-md"
            >
              <div className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums leading-none">
                {item.value}
              </div>
              <div className="mt-1 text-[11px] font-medium tracking-wide">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-5 text-xs sm:text-[13px] text-[#FAF5EC]/85 leading-relaxed max-w-sm mx-auto">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i, untuk menghadiri acara pernikahan kami:
        </p>
      </motion.div>

      {/* 3D Tilt-Up Cream Event Cards */}
      <div className="mt-8 space-y-5 max-w-md mx-auto">
        {WEDDING_DATA.events.map((ev, idx) => (
          <motion.article
            key={ev.id}
            initial={{ opacity: 0, y: 34, rotateX: 10, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#FAF5EC] rounded-2xl border-2 border-[#C4A97E]/75 px-6 py-8 text-[#2C1B18] shadow-xl"
          >
            <h3 className="font-script text-[38px] sm:text-[44px] text-[#2C1B18] leading-[1.2]">
              {ev.title}
            </h3>

            <p className="mt-2.5 font-serif text-lg tracking-[0.14em] uppercase font-medium text-[#2C1B18]">
              {ev.dayName}
            </p>
            <p className="mt-0.5 font-serif text-lg tracking-[0.08em] uppercase font-semibold text-[#2C1B18] tabular-nums">
              {ev.dateFormatted}
            </p>
            <p className="mt-1.5 font-sans text-xs text-[#6D5B54] tabular-nums">
              {ev.timeRange}
            </p>

            <div className="my-3.5 flex justify-center">
              <MapPin className="w-5 h-5 text-[#B69666]" strokeWidth={1.8} />
            </div>

            <p className="font-sans text-xs sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-[#2C1B18]">
              {ev.venueName}
            </p>
            <p className="mt-1 font-sans text-xs text-[#6D5B54] leading-relaxed max-w-xs mx-auto">
              {ev.address}
            </p>

            <div className="mt-5 flex justify-center">
              <a
                href={ev.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full bg-[#BFA67E] hover:bg-[#AE9369] active:scale-[0.98] text-[#FAF5EC] text-xs font-medium shadow-sm transition-all"
              >
                <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Google Map</span>
              </a>
            </div>
          </motion.article>
        ))}

        {/* Dress Code Card with Pop-In Swatch Circles */}
        <motion.article
          initial={{ opacity: 0, y: 34, rotateX: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FAF5EC] rounded-2xl border-2 border-[#C4A97E]/75 px-6 py-8 text-[#2C1B18] shadow-xl"
        >
          <p className="text-[11px] tracking-[0.22em] uppercase text-[#6D5B54] font-medium">
            Dress Code
          </p>
          <h3 className="mt-1 font-script text-4xl text-[#2C1B18]">
            {WEDDING_DATA.dressCode.title}
          </h3>

          <div className="mt-5 flex items-center justify-center gap-4 sm:gap-5">
            {WEDDING_DATA.dressCode.swatches.map((swatch, idx) => (
              <motion.div
                key={swatch.name}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <span
                  className="w-8 h-8 rounded-full border border-[#2C1B18]/20 shadow-xs"
                  style={{ backgroundColor: swatch.hex }}
                  aria-hidden="true"
                />
                <span className="text-[11px] text-[#6D5B54]">{swatch.name}</span>
              </motion.div>
            ))}
          </div>

          <p className="mt-5 text-xs text-[#6D5B54] leading-relaxed">
            {WEDDING_DATA.dressCode.description}
          </p>
          <p className="mt-3 text-xs font-semibold text-[#2C1B18]">
            {WEDDING_DATA.dressCode.avoidNote}
          </p>
        </motion.article>

        {/* Simpan Ke Kalender Card */}
        <motion.article
          initial={{ opacity: 0, y: 34, rotateX: 10, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#FAF5EC] rounded-2xl border-2 border-[#C4A97E]/75 px-6 py-8 text-[#2C1B18] shadow-xl"
        >
          <h3 className="font-script text-4xl text-[#2C1B18]">
            Simpan Ke Kalender
          </h3>
          <p className="mt-2 text-xs text-[#6D5B54] leading-relaxed max-w-xs mx-auto">
            Tambahkan pengingat menuju hari spesial kami melalui google Calendar.
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={WEDDING_DATA.calendarEvent.googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2 rounded-full bg-[#BFA67E] hover:bg-[#AE9369] active:scale-[0.98] text-[#FAF5EC] text-xs font-medium shadow-sm transition-all"
            >
              <CalendarPlus className="w-3.5 h-3.5" strokeWidth={1.9} />
              <span>Save on the calendar</span>
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
};
