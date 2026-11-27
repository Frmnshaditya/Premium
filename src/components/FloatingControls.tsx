import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Disc3, VolumeX, Menu, X, RotateCcw } from 'lucide-react';

interface FloatingControlsProps {
  isMusicPlaying: boolean;
  isAutoScrolling?: boolean;
  onToggleMusic: () => void;
  onToggleAutoScroll?: () => void;
  onReopenCover: () => void;
}

const SECTIONS = [
  { id: 'beranda', label: 'Pembuka' },
  { id: 'mempelai', label: 'Mempelai' },
  { id: 'acara', label: 'Acara & Dress Code' },
  { id: 'galeri', label: 'Our Gallery' },
  { id: 'kisah', label: 'Love Story' },
  { id: 'hadiah', label: 'Love Gift' },
  { id: 'rsvp', label: 'Wishes & RSVP' },
];

export const FloatingControls: React.FC<FloatingControlsProps> = ({
  isMusicPlaying,
  onToggleMusic,
  onReopenCover,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleJump = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* Left Floating Circular Music Control */}
      <div className="fixed left-3 lg:left-[47%] top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
          title={isMusicPlaying ? 'Jeda Musik' : 'Putar Musik'}
          className="w-10 h-10 rounded-full bg-[#DFC79C]/95 hover:bg-[#C4A97E] text-[#4A1A20] border border-[#FAF5EC]/80 shadow-md flex items-center justify-center transition-colors cursor-pointer"
        >
          {isMusicPlaying ? (
            <Disc3
              className="w-5 h-5 animate-spin"
              style={{ animationDuration: '4s' }}
            />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>
    </>
  );
};
