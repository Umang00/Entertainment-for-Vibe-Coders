
import { geminiService } from './geminiService';

export class AudioService {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted: boolean = false;
  
  // --- Asset Cache ---
  private noiseBuffer: AudioBuffer | null = null;
  private zenBuffers: Map<string, AudioBuffer> = new Map();
  private isPreloadingZen = false;
  
  // --- Zen Mode State ---
  private droneOscillators: OscillatorNode[] = [];
  private droneGain: GainNode | null = null;

  constructor() {
    // Lazy load
  }

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.3; // Default volume
      this.masterGain.connect(this.ctx.destination);
      
      this.generateNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // --- Core Synthesis & Decoding ---

  private generateNoiseBuffer() {
    if (!this.ctx || this.noiseBuffer) return;
    const bufferSize = this.ctx.sampleRate * 2.0;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }

  private base64ToBytes(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  private async decodePCM(base64: string): Promise<AudioBuffer | null> {
    if (!this.ctx) return null;
    try {
        const bytes = this.base64ToBytes(base64);
        // Gemini TTS defaults: 24kHz, 1 channel, PCM 16-bit
        const sampleRate = 24000;
        const numChannels = 1;
        
        const dataInt16 = new Int16Array(bytes.buffer);
        const frameCount = dataInt16.length / numChannels;
        const buffer = this.ctx.createBuffer(numChannels, frameCount, sampleRate);
        
        for (let channel = 0; channel < numChannels; channel++) {
            const channelData = buffer.getChannelData(channel);
            for (let i = 0; i < frameCount; i++) {
                // Convert 16-bit PCM to Float32 [-1.0, 1.0]
                channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
            }
        }
        return buffer;
    } catch (e) {
        console.error("PCM Decode error", e);
        return null;
    }
  }

  // --- Public Control ---

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(0);
      this.masterGain.gain.setValueAtTime(muted ? 0 : 0.3, this.ctx?.currentTime || 0);
    }
    if (muted) {
      window.speechSynthesis.cancel();
    }
  }

  // --- Zen Mode: High Quality Voice ---

  public async preloadZenVoices() {
    if (this.isPreloadingZen || this.zenBuffers.size > 0) return;
    this.isPreloadingZen = true;
    this.init(); // Ensure ctx exists

    // UPDATED: Longer phrases generate calmer, better prosody and reduce failure rates.
    const phrases = ["Breathe in deeply", "Hold for a moment", "Exhale slowly"];
    
    try {
      await Promise.all(phrases.map(async (text) => {
          const base64 = await geminiService.getTTSAudio(text);
          if (base64) {
              const buffer = await this.decodePCM(base64);
              if (buffer) this.zenBuffers.set(text, buffer);
          }
      }));
    } catch (e) {
      console.error("Failed to preload zen voices", e);
    } finally {
      this.isPreloadingZen = false;
    }
  }

  public playZenVoice(text: string) {
      if (this.isMuted) return;
      this.init();
      
      const buffer = this.zenBuffers.get(text);
      if (buffer && this.ctx && this.masterGain) {
          // Play cached high-quality voice
          const src = this.ctx.createBufferSource();
          src.buffer = buffer;
          src.connect(this.masterGain);
          src.start();
      } else {
          // Fallback to browser TTS if not loaded yet
          this.speak(text); 
      }
  }

  public startZenDrone() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    
    this.stopZenDrone(); 

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.droneGain.gain.linearRampToValueAtTime(0.05, this.ctx.currentTime + 2);
    this.droneGain.connect(this.masterGain);

    const freqs = [110, 114];
    freqs.forEach(f => {
      const osc = this.ctx!.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(this.droneGain!);
      osc.start();
      this.droneOscillators.push(osc);
    });
  }

  public stopZenDrone() {
    if (this.droneGain && this.ctx) {
      this.droneGain.gain.cancelScheduledValues(0);
      this.droneGain.gain.setValueAtTime(this.droneGain.gain.value, this.ctx.currentTime);
      this.droneGain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1);
      
      setTimeout(() => {
        this.droneOscillators.forEach(o => o.stop());
        this.droneOscillators = [];
        this.droneGain?.disconnect();
        this.droneGain = null;
      }, 1000);
    }
  }

  // --- Synthesis Helpers ---
  
  private playTone(freq: number, type: OscillatorType, duration: number, startTime: number = 0) {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime + startTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.05); 
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration); 

    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(t);
    osc.stop(t + duration);
  }

  private playChord(freqs: number[], type: OscillatorType, duration: number) {
    freqs.forEach((f, i) => {
      this.playTone(f, type, duration, i * 0.01);
    });
  }

  private playNoise(duration: number, volume: number = 0.1) {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const gain = this.ctx.createGain();
    
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    
    src.connect(gain);
    gain.connect(this.masterGain);
    src.start();
    src.stop(this.ctx.currentTime + duration);
  }

  // --- Game Specific Logics ---

  public playTriviaCorrect() {
    if (this.isMuted) return;
    this.init();
    this.playChord([523.25, 659.25, 783.99], 'sine', 0.6);
  }

  public playTriviaWrong() {
    if (this.isMuted) return;
    this.init();
    this.playChord([150, 215], 'sawtooth', 0.3); 
  }

  public playStartupSpin() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(600, this.ctx.currentTime + 0.5);

    gain.gain.setValueAtTime(0, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.1);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.5);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.5);
  }

  public playStartupReveal() {
    if (this.isMuted) return;
    this.init();
    this.playTone(1046.50, 'sine', 1.5); 
    this.playTone(2093.00, 'sine', 1.5, 0.1); 
  }

  public playRoastProcess() {
    if (this.isMuted) return;
    this.init();
    this.playTone(800, 'square', 0.1, 0);
    this.playTone(1200, 'square', 0.1, 0.1);
    this.playTone(600, 'square', 0.1, 0.2);
  }

  public playRoastBurn() {
    if (this.isMuted) return;
    this.init();
    this.playNoise(0.8, 0.2); 
    this.playTone(60, 'sawtooth', 0.8); 
  }

  public playBugSplat() {
    if (this.isMuted) return;
    this.init();
    this.playTone(200, 'sawtooth', 0.1);
    this.playNoise(0.1, 0.15);
  }

  public playTimerTick() {
    if (this.isMuted) return;
    this.init();
    this.playTone(800, 'square', 0.03);
  }

  public playGameOver() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + 1.5);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 1.5);

    osc.start();
    osc.stop(this.ctx.currentTime + 1.5);
  }

  // --- The Void Sound ---
  public playVoidEnter() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx || !this.masterGain || !this.noiseBuffer) return;

    // Deep rumble
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    // Slow down playback for deep pitch
    src.playbackRate.value = 0.3; 

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, this.ctx.currentTime);
    filter.frequency.linearRampToValueAtTime(500, this.ctx.currentTime + 1.5);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 2.0);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    src.start();
    src.stop(this.ctx.currentTime + 2.0);
  }

  // --- Fallback Browser Speech ---

  private speak(text: string) {
    if (this.isMuted) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.8;
    utterance.pitch = 0.9;
    utterance.volume = 0.6;
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice = voices.find(v => v.name.includes("Google US English") || v.name.includes("Samantha"));
    if (preferredVoice) utterance.voice = preferredVoice;
    window.speechSynthesis.speak(utterance);
  }
}

export const audioService = new AudioService();
