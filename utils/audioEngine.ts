export class AudioEngine {
    private ctx: AudioContext | null = null;
    private masterGain: GainNode | null = null;
  
    init() {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
    }
  
    triggerLaunch() {
      if (!this.ctx) this.init();
      if (!this.ctx) return;
  
      this.ctx.resume();
      const t = this.ctx.currentTime;
  
      // Master Gain for this effect
      this.masterGain = this.ctx.createGain();
      this.masterGain.connect(this.ctx.destination);
      this.masterGain.gain.setValueAtTime(1, t);
  
      // 1. Whoosh (White Noise passed through Bandpass)
      const bufferSize = this.ctx.sampleRate * 4;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
  
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(100, t);
      filter.frequency.exponentialRampToValueAtTime(8000, t + 2.5); // Fast sweep up
  
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0, t);
      noiseGain.gain.linearRampToValueAtTime(0.5, t + 0.5);
      noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 3.5);
  
      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noise.start(t);
  
      // 2. Turbine Whine (Sine sweep)
      const osc = this.ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(100, t);
      osc.frequency.exponentialRampToValueAtTime(800, t + 3);
  
      const oscGain = this.ctx.createGain();
      oscGain.gain.setValueAtTime(0, t);
      oscGain.gain.linearRampToValueAtTime(0.1, t + 0.5);
      oscGain.gain.exponentialRampToValueAtTime(0.01, t + 3);
  
      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(t);
    }

    startEngine() {
        this.triggerLaunch(); 
    }
    
    stop() {
        if (this.ctx && this.masterGain) {
            const t = this.ctx.currentTime;
            // Quick fade out over 0.5s
            this.masterGain.gain.cancelScheduledValues(t);
            this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, t);
            this.masterGain.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
            
            setTimeout(() => {
                this.masterGain?.disconnect();
                this.masterGain = null;
            }, 550);
        }
    }
    
    throttleUp(duration: number) { /* no-op */ }
  }
  
  export const audioEngine = new AudioEngine();