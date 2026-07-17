// lib/audio/AudioManager.ts

import { AUDIO } from "./sounds";

export class AudioManager {
  // ─────────────────────────────────────────────────────────────
  // Singleton
  // ─────────────────────────────────────────────────────────────

  private static instance: AudioManager;

  public static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager();
    }

    return AudioManager.instance;
  }

  // ─────────────────────────────────────────────────────────────
  // Propiedades
  // ─────────────────────────────────────────────────────────────

  private backgroundMusic: HTMLAudioElement | null = null;
  private ambience: HTMLAudioElement | null = null;

  private volume = 0.12;
  private ambienceVolume = 0.35;

  private isMuted = false;
  private initialized = false;

  private constructor() {}

  // ─────────────────────────────────────────────────────────────
  // Inicialización
  // ─────────────────────────────────────────────────────────────

  public init(): void {
    if (this.initialized) return;

    this.backgroundMusic = new Audio(AUDIO.music.background);

    this.backgroundMusic.loop = true;
    this.backgroundMusic.preload = "auto";
    this.backgroundMusic.volume = this.volume;

    this.initialized = true;

    console.log("🎵 AudioManager inicializado");
  }

  // ─────────────────────────────────────────────────────────────
  // Música de fondo
  // ─────────────────────────────────────────────────────────────

  public async playBackgroundMusic(): Promise<void> {
    if (!this.initialized) {
      this.init();
    }

    if (!this.backgroundMusic) return;

    try {
      await this.backgroundMusic.play();
      console.log("🎵 Música iniciada");
    } catch (error) {
      console.warn("El navegador bloqueó la reproducción automática.", error);
    }
  }

  public pauseBackgroundMusic(): void {
    this.backgroundMusic?.pause();
  }

  public async resumeBackgroundMusic(): Promise<void> {
    if (!this.backgroundMusic) return;

    try {
      await this.backgroundMusic.play();
    } catch (error) {
      console.warn(error);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // Ambientes
  // ─────────────────────────────────────────────────────────────

  public playAmbience(src: string): void {
  if (this.ambience?.src.endsWith(src)) {
    return;
  }

  const next = new Audio(src);

  next.loop = true;
  next.preload = "auto";
  next.volume = 0;

  next.play().catch(console.warn);

  const old = this.ambience;

  this.ambience = next;

  const duration = 1500; // 1 segundo
  const steps = 20;
  const interval = duration / steps;

  let currentStep = 0;

  const fade = window.setInterval(() => {
    currentStep++;

    const progress = currentStep / steps;

    next.volume = this.ambienceVolume * progress;

    if (old) {
      old.volume = this.ambienceVolume * (1 - progress);
    }

    if (currentStep >= steps) {
      clearInterval(fade);

      next.volume = this.ambienceVolume;

      if (old) {
        old.pause();
        old.currentTime = 0;
        old.volume = this.ambienceVolume;
      }
    }
  }, interval);
}

public stopAmbience(): void {
  if (!this.ambience) return;

  this.ambience.pause();
  this.ambience.currentTime = 0;
}

public toggleMute(): void {
  this.isMuted = !this.isMuted;

  if (this.backgroundMusic) {
    this.backgroundMusic.muted = this.isMuted;
  }

  if (this.ambience) {
    this.ambience.muted = this.isMuted;
  }

  console.log(this.isMuted ? "🔇 Audio silenciado" : "🔊 Audio activado");
}

public volumeUp(): void {
  this.volume = Math.min(this.volume + 0.05, 1);
  this.ambienceVolume = Math.min(this.ambienceVolume + 0.05, 1);

  if (this.backgroundMusic) {
    this.backgroundMusic.volume = this.volume;
  }

  if (this.ambience) {
    this.ambience.volume = this.ambienceVolume;
  }

  console.log(`🔊 Volumen: ${Math.round(this.volume * 100)}%`);
}

public volumeDown(): void {
  this.volume = Math.max(this.volume - 0.05, 0);
  this.ambienceVolume = Math.max(this.ambienceVolume - 0.05, 0);

  if (this.backgroundMusic) {
    this.backgroundMusic.volume = this.volume;
  }

  if (this.ambience) {
    this.ambience.volume = this.ambienceVolume;
  }

  console.log(`🔉 Volumen: ${Math.round(this.volume * 100)}%`);
}

public backgroundVolumeUp(): void {
  if (!this.backgroundMusic) return;

  this.volume = Math.min(this.volume + 0.05, 1);
  this.backgroundMusic.volume = this.volume;

  console.log(`🎵 Música: ${Math.round(this.volume * 100)}%`);
}

public backgroundVolumeDown(): void {
  if (!this.backgroundMusic) return;

  this.volume = Math.max(this.volume - 0.05, 0);
  this.backgroundMusic.volume = this.volume;

  console.log(`🎵 Música: ${Math.round(this.volume * 100)}%`);
}
  // ─────────────────────────────────────────────────────────────
  // Información
  // ─────────────────────────────────────────────────────────────

  public isInitialized(): boolean {
    return this.initialized;
  }

  public isMusicPlaying(): boolean {
    return !!this.backgroundMusic && !this.backgroundMusic.paused;
  }

  public getVolume(): number {
    return this.volume;
  }

  public isMutedState(): boolean {
    return this.isMuted;
  }
}