import { WEDDING_DATA } from '../data/weddingData';

/**
 * Plays the configured wedding soundtrack starting directly from the chorus (reff),
 * continuing seamlessly without restarting from 00:00 when opening the invitation.
 */
class WeddingMusicController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private hasSeekedInitial = false;
  private listeners = new Set<(playing: boolean) => void>();

  private notify(playing: boolean): void {
    this.isPlaying = playing;
    this.listeners.forEach((cb) => cb(playing));
  }

  public subscribe(cb: (playing: boolean) => void): () => void {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private getStartOffset(): number {
    return typeof WEDDING_DATA.audioStartTime === 'number' && WEDDING_DATA.audioStartTime > 0
      ? WEDDING_DATA.audioStartTime
      : 0;
  }

  private seekToChorusIfInitial(el: HTMLAudioElement): void {
    if (this.hasSeekedInitial) return;
    const startSec = this.getStartOffset();
    if (startSec <= 0) {
      this.hasSeekedInitial = true;
      return;
    }
    if (el.readyState >= 1) {
      if (el.currentTime < startSec - 0.5) {
        try {
          el.currentTime = startSec;
        } catch {
          // Ignore seek errors before buffer ready
        }
      }
      this.hasSeekedInitial = true;
    }
  }

  private bindEvents(el: HTMLAudioElement): void {
    el.loop = false;
    el.volume = 0.78;
    el.muted = false;
    el.preload = 'auto';

    el.addEventListener('loadedmetadata', () => {
      this.seekToChorusIfInitial(el);
    });
    el.addEventListener('play', () => {
      this.seekToChorusIfInitial(el);
      this.notify(true);
    });
    el.addEventListener('playing', () => this.notify(true));
    el.addEventListener('pause', () => this.notify(false));
    el.addEventListener('ended', () => {
      const startSec = this.getStartOffset();
      el.currentTime = startSec;
      void el.play().catch(() => this.notify(false));
    });

    if (el.readyState >= 1) {
      this.seekToChorusIfInitial(el);
    }
  }

  public attachElement(el: HTMLAudioElement | null): void {
    if (!el || this.audio === el) return;
    this.audio = el;
    this.bindEvents(el);
    if (!el.paused) {
      this.notify(true);
    }
  }

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      const startSec = this.getStartOffset();
      const src = startSec > 0 ? `${WEDDING_DATA.audioUrl}#t=${startSec}` : WEDDING_DATA.audioUrl;
      const el = new Audio(src);
      this.bindEvents(el);
      this.audio = el;
    }
    return this.audio;
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;
    try {
      audio.muted = false;
      this.seekToChorusIfInitial(audio);
      if (!audio.paused) {
        this.notify(true);
        return true;
      }
      await audio.play();
      this.notify(true);
      return true;
    } catch {
      this.notify(false);
      return false;
    }
  }

  public pause(): void {
    if (this.audio && !this.audio.paused) {
      this.audio.pause();
    }
    this.notify(false);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new WeddingMusicController();
