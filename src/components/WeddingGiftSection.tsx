import React, { useId, useState } from 'react';
import { motion } from 'motion/react';
import { Gift, Copy, Check, MapPin, MessageCircle, Wifi } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { RumahGadangCrest } from './MinangOrnaments';

const EmvChipSvg: React.FC = () => {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 46 34"
      className="w-11 h-8 drop-shadow-[0_1px_1px_rgba(0,0,0,0.18)]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD084" />
          <stop offset="45%" stopColor="#D7B257" />
          <stop offset="100%" stopColor="#B88E38" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="44"
        height="32"
        rx="5"
        fill={`url(#${gradId})`}
        stroke="#9C7628"
        strokeWidth="1.1"
      />
    <path
      d="M1 12 H15 M1 22 H15 M31 12 H45 M31 22 H45 M15 1 V33 M31 1 V33 M15 17 H31"
      stroke="#7E5D1A"
      strokeWidth="0.9"
      fill="none"
      opacity="0.72"
    />
      <rect
        x="17"
        y="9.5"
        width="12"
        height="15"
        rx="2.5"
        fill="none"
        stroke="#7E5D1A"
        strokeWidth="0.9"
        opacity="0.72"
      />
    </svg>
  );
};

export const WeddingGiftSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const giftWhatsappUrl = `https://wa.me/${WEDDING_DATA.whatsappNumber}?text=${encodeURIComponent(
    `Halo ${WEDDING_DATA.coupleDisplay}, saya telah mengirimkan tanda kasih pernikahan. Mohon diterima dengan senang hati.`,
  )}`;

  const renderBankLogo = (bankId: string, bankName: string) => {
    const idLower = bankId.toLowerCase();
    const nameLower = bankName.toLowerCase();
    if (idLower === 'bca' || nameLower.includes('bca')) {
      return (
        <img
          src="/assets/logo-bca-light.png"
          alt="Logo Bank BCA"
          className="h-7 sm:h-8 w-auto max-w-[116px] object-contain object-right select-none pointer-events-none"
        />
      );
    }
    if (idLower === 'mandiri' || nameLower.includes('mandiri')) {
      return (
        <img
          src="/assets/logo-mandiri-light.png"
          alt="Logo Bank Mandiri"
          className="h-7 sm:h-8 w-auto max-w-[120px] object-contain object-right select-none pointer-events-none"
        />
      );
    }
    return (
      <span className="text-sm font-bold tracking-wider uppercase text-[#FAF5EC]">
        {bankName}
      </span>
    );
  };

  return (
    <section
      id="hadiah"
      className="bg-gradient-to-b from-[#4A1A20] to-[#3B1318] px-5 sm:px-8 py-12 text-center text-[#FAF5EC]"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-md mx-auto"
      >
        <RumahGadangCrest className="mb-3" />

        <motion.div
          initial={{ y: -14, scale: 0.7, opacity: 0 }}
          whileInView={{ y: 0, scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="w-11 h-11 rounded-xl bg-[#FAF5EC]/12 border border-[#FAF5EC]/20 flex items-center justify-center mx-auto mb-3"
        >
          <Gift className="w-5 h-5 text-[#FAF5EC]" strokeWidth={1.7} />
        </motion.div>

        <h2 className="font-script text-4xl sm:text-5xl text-[#FAF5EC]">
          Love Gift
        </h2>
        <p className="mt-2.5 text-xs sm:text-[13px] text-[#FAF5EC]/85 leading-relaxed max-w-sm mx-auto">
          Tanpa mengurangi rasa hormat, bagi Bapak/Ibu/Saudara/i yang ingin memberikan tanda kasih untuk kami, dapat melalui:
        </p>

        {/* Bank Transfer Luxury Black Cards, Shipping Address & WhatsApp Confirmation */}
        <div className="mt-6 space-y-4 text-left">
                {WEDDING_DATA.giftAccounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#262429] via-[#151417] to-[#0A0A0C] text-[#FAF5EC] border border-[#C4A97E]/45 px-5 py-5 sm:px-6 sm:py-5 shadow-[0_18px_36px_rgba(0,0,0,0.48)] min-h-[192px] flex flex-col justify-between"
                  >
                    {/* Subtle brushed-metal circles, diagonal champagne sheen & gold halftone dots */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 left-8 w-44 h-44 rounded-full bg-white/[0.035]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 right-10 w-36 h-36 rounded-full bg-[#C4A97E]/[0.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -right-10 w-64 h-64 rotate-[35deg] bg-gradient-to-tr from-[#C4A97E]/[0.09] via-white/[0.03] to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 right-0 w-28 h-24 opacity-45"
                      style={{
                        backgroundImage:
                          'radial-gradient(rgba(214, 184, 124, 0.45) 1.25px, transparent 1.25px)',
                        backgroundSize: '7px 7px',
                        WebkitMaskImage:
                          'radial-gradient(circle at bottom right, black 20%, transparent 78%)',
                        maskImage:
                          'radial-gradient(circle at bottom right, black 20%, transparent 78%)',
                      }}
                    />

                    {/* Top Row: Subtle Black Card Label (Left) & Transparent Bank Logo (Right) */}
                    <div className="relative z-10 flex justify-between items-center h-8">
                      <span className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#C4A97E]/80">
                        Priority
                      </span>
                      {renderBankLogo(acc.id, acc.bankName)}
                    </div>

                    {/* Middle Left: Gold EMV Chip + Contactless Wave */}
                    <div className="relative z-10 my-2 flex items-center gap-2.5">
                      <EmvChipSvg />
                      <Wifi
                        className="w-4 h-4 rotate-90 text-[#E6CE9A]/60"
                        strokeWidth={1.8}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Bottom Row: Account Holder + Number (Left) & Salin Button (Right) */}
                    <div className="relative z-10 flex items-end justify-between gap-3 pt-1">
                      <div className="min-w-0">
                        <p className="text-[14px] sm:text-[15px] font-semibold text-[#E6CE9A] truncate">
                          {acc.accountHolder}
                        </p>
                        <p className="mt-0.5 text-[14px] sm:text-[15px] font-medium text-[#FAF5EC] tracking-wider tabular-nums">
                          {acc.accountNumber}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopy(acc.id, acc.accountNumber)}
                        className="min-h-[36px] px-3.5 py-1.5 rounded-md bg-gradient-to-b from-[#D7BA86] to-[#B5945B] hover:from-[#E3C896] hover:to-[#C4A267] text-[#141316] text-xs font-semibold inline-flex items-center gap-1.5 shadow-sm transition-all cursor-pointer shrink-0"
                      >
                        {copiedId === acc.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#141316]" />
                            <span>Disalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}

                <div className="bg-[#FAF5EC] text-[#2C1B18] rounded-xl border border-[#C4A97E] p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9D7F53] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Kirim Kado</span>
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#2C1B18]">
                      {WEDDING_DATA.physicalGiftAddress.recipient}
                    </p>
                    <p className="text-xs text-[#6D5B54]">
                      {WEDDING_DATA.physicalGiftAddress.address}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'gift-addr',
                        `${WEDDING_DATA.physicalGiftAddress.recipient}, ${WEDDING_DATA.physicalGiftAddress.address}`,
                      )
                    }
                    className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#4A1A20]/25 text-[#4A1A20] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {copiedId === 'gift-addr' ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={giftWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] py-2.5 rounded-xl bg-[#FAF5EC]/12 hover:bg-[#FAF5EC]/20 border border-[#E6CE9A]/50 text-[#FAF5EC] text-xs font-medium flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#E6CE9A]" />
                  <span>Konfirmasi Hadiah via WhatsApp</span>
                </a>
        </div>

        {/* Terima Kasih heading */}
        <p className="mt-10 font-script text-4xl text-[#FAF5EC]">
          Terima Kasih
        </p>
      </motion.div>
    </section>
  );
};
