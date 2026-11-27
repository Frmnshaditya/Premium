import { WEDDING_DATA } from '../data/weddingData';

/**
 * Plays the configured wedding soundtrack in a seamless loop.
 */
class WeddingMusicController {
  private audio: HTMLAudioElement | null = null;
  private isPlaying = false;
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

  private bindEvents(el: HTMLAudioElement): void {
    el.loop = true;
    el.volume = 0.78;
    el.muted = false;
    el.preload = 'auto';
    el.addEventListener('play', () => this.notify(true));
    el.addEventListener('playing', () => this.notify(true));
    el.addEventListener('pause', () => this.notify(false));
    el.addEventListener('ended', () => this.notify(false));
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
      const el = new Audio(WEDDING_DATA.audioUrl);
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
