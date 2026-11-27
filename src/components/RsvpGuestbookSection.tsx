import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Check, X, MessageCircle } from 'lucide-react';
import { WEDDING_DATA, GuestWish } from '../data/weddingData';

const STORAGE_KEY = 'minang_putra_putri_wishes_v1';

interface RsvpGuestbookSectionProps {
  defaultGuestName: string;
}

function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export const RsvpGuestbookSection: React.FC<RsvpGuestbookSectionProps> = ({
  defaultGuestName,
}) => {
  const [wishes, setWishes] = useState<GuestWish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestWish[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage error
    }
    return WEDDING_DATA.initialWishes;
  });

  const [name, setName] = useState(
    defaultGuestName === 'Tamu Undangan Terhormat' ? '' : defaultGuestName,
  );
  const [attendance, setAttendance] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // Ignore storage error
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedMessage) return;

    const newWish: GuestWish = {
      id: `wish-${Date.now()}`,
      initials: getInitials(trimmedName),
      name: trimmedName,
      attendance,
      message: trimmedMessage,
      createdAt: 'Baru saja',
    };

    setWishes((prev) => [newWish, ...prev]);
    setMessage('');
    setSentNotice(true);
    window.setTimeout(() => setSentNotice(false), 3000);
  };

  const whatsappUrl = `https://wa.me/${WEDDING_DATA.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${WEDDING_DATA.coupleDisplay}, saya ${
      name.trim() || defaultGuestName
    } mengonfirmasi kehadiran: ${attendance}.${
      message.trim() ? `\nUcapan: ${message.trim()}` : ''
    }`,
  )}`;

  return (
    <section
      id="rsvp"
      className="relative bg-gradient-to-b from-[#3B1318] via-[#4A1A20] to-[#3B1318] px-4 sm:px-7 py-12 text-[#FAF5EC]"
    >
      <div className="max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <h2 className="font-script text-4xl sm:text-5xl text-[#FAF5EC]">
            Wishes
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#E6CE9A]">
            Ucapan Selamat &amp; Do&apos;a
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF5EC]/85 tabular-nums">
            <MessageSquare className="w-3.5 h-3.5 fill-[#E6CE9A] text-[#E6CE9A]" />
            <span>{wishes.length} Ucapan</span>
          </div>
        </motion.div>

        {/* Cream Form Area matching Section 12 */}
        <form
          onSubmit={handleSubmit}
          className="mt-5 bg-[#FAF5EC] text-[#2C1B18] rounded-2xl border-2 border-[#C4A97E]/75 p-5 sm:p-6 shadow-xl space-y-3"
        >
          <input
            type="text"
            required
            aria-label="Nama Tamu"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="nama tamu"
            className="w-full min-h-[42px] px-3.5 py-2 bg-white border border-[#2C1B18]/15 rounded-md text-sm text-[#2C1B18] placeholder:text-[#8E7F79] focus:border-[#B69666] focus:outline-none"
          />

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setAttendance('Hadir')}
              className={`min-h-[40px] px-3 py-2 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                attendance === 'Hadir'
                  ? 'bg-[#4A1A20] text-[#FAF5EC] border-[#4A1A20]'
                  : 'bg-white text-[#4A3B36] border-[#2C1B18]/15 hover:border-[#B69666]'
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>Hadir</span>
            </button>
            <button
              type="button"
              onClick={() => setAttendance('Tidak Hadir')}
              className={`min-h-[40px] px-3 py-2 rounded-md border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                attendance === 'Tidak Hadir'
                  ? 'bg-[#4A1A20] text-[#FAF5EC] border-[#4A1A20]'
                  : 'bg-white text-[#4A3B36] border-[#2C1B18]/15 hover:border-[#B69666]'
              }`}
            >
              <X className="w-3.5 h-3.5" />
              <span>Tidak Hadir</span>
            </button>
          </div>

          <textarea
            required
            rows={3}
            aria-label="Tulis Ucapan"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis Ucapan"
            className="w-full px-3.5 py-2.5 bg-white border border-[#2C1B18]/15 rounded-md text-sm text-[#2C1B18] placeholder:text-[#8E7F79] focus:border-[#B69666] focus:outline-none resize-y"
          />

          <button
            type="submit"
            className="w-full min-h-[42px] py-2.5 rounded-md bg-[#BFA67E] hover:bg-[#AE9369] text-[#FAF5EC] text-xs font-semibold tracking-widest uppercase shadow-sm transition-colors cursor-pointer"
          >
            KIRIM
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[40px] py-2 rounded-md border border-[#4A1A20]/25 hover:border-[#4A1A20]/50 text-[#4A1A20] text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Konfirmasi via WhatsApp</span>
          </a>

          {sentNotice && (
            <p role="status" className="text-center text-xs text-[#4A1A20] font-medium">
              Terima kasih, ucapan &amp; konfirmasi kehadiran Anda telah ditambahkan!
            </p>
          )}
        </form>

        {/* Guestbook List */}
        <div className="mt-6 space-y-3 max-h-[380px] overflow-y-auto pr-0.5">
          {wishes.map((wish) => (
            <article
              key={wish.id}
              className="bg-[#FAF5EC] rounded-xl border border-[#C4A97E]/60 shadow-md p-4 flex items-start gap-3 text-[#2C1B18]"
            >
              <div className="w-9 h-9 rounded-full bg-[#E9E0D4] text-[#4A3B36] text-xs font-semibold flex items-center justify-center shrink-0">
                {wish.initials}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-semibold text-[#2C1B18] truncate">
                    {wish.name}
                  </h3>
                  {wish.attendance === 'Hadir' ? (
                    <span
                      title="Hadir"
                      className="w-4 h-4 rounded-full bg-emerald-600 text-white inline-flex items-center justify-center shrink-0"
                    >
                      <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                  ) : (
                    <span
                      title="Tidak Hadir"
                      className="w-4 h-4 rounded-full bg-[#7A1E26] text-white inline-flex items-center justify-center shrink-0"
                    >
                      <X className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-xs sm:text-[13px] text-[#2C1B18]/90 leading-relaxed">
                  {wish.message}
                </p>
                <p className="mt-1.5 text-[11px] text-[#8E7F79]">
                  {wish.createdAt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
