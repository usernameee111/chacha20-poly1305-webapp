// INTENSE hacking-style sound effects - More scary and aggressive
let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
};

// Aggressive alarm/warning sound
export const playAlarmSound = () => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.setValueAtTime(1200, ctx.currentTime);
  oscillator.frequency.setValueAtTime(800, ctx.currentTime + 0.05);
  oscillator.frequency.setValueAtTime(1200, ctx.currentTime + 0.1);
  oscillator.type = 'square';
  
  gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.15);
};

// Deep bass hit
export const playBassHit = () => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.setValueAtTime(80, ctx.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.3);
  oscillator.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.25, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.3);
};

// Intense crackling noise
export const playCrackleSound = () => {
  const ctx = getAudioContext();
  const bufferSize = 8192;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  
  const source = ctx.createBufferSource();
  const gainNode = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  filter.type = 'highpass';
  filter.frequency.value = 2000;
  filter.Q.value = 5;
  
  gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + 0.2);
};

// Create a typing/clicking sound
export const playTypingSound = () => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.value = 800 + Math.random() * 200;
  oscillator.type = 'square';
  gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.05);
};

// Data processing beep
export const playDataBeep = (pitch: number = 1) => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.value = 440 * pitch;
  oscillator.type = 'sine';
  gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.15);
};

// Whoosh sound for data transfer
export const playWhooshSound = () => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  oscillator.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  filter.type = 'lowpass';
  filter.frequency.value = 2000;
  filter.Q.value = 1;
  
  oscillator.frequency.setValueAtTime(800, ctx.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);
  oscillator.type = 'sawtooth';
  
  gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.3);
};

// Digital glitch sound
export const playGlitchSound = () => {
  const ctx = getAudioContext();
  const bufferSize = 4096;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  
  const source = ctx.createBufferSource();
  const gainNode = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  
  source.buffer = buffer;
  source.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  filter.type = 'bandpass';
  filter.frequency.value = 1000;
  filter.Q.value = 10;
  
  gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
  
  source.start(ctx.currentTime);
  source.stop(ctx.currentTime + 0.1);
};

// Processing hum
export const playProcessingHum = (duration: number = 0.5) => {
  const ctx = getAudioContext();
  const oscillator1 = ctx.createOscillator();
  const oscillator2 = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator1.connect(gainNode);
  oscillator2.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator1.frequency.value = 60;
  oscillator2.frequency.value = 120;
  oscillator1.type = 'sine';
  oscillator2.type = 'sine';
  
  gainNode.gain.setValueAtTime(0.03, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  
  oscillator1.start(ctx.currentTime);
  oscillator2.start(ctx.currentTime);
  oscillator1.stop(ctx.currentTime + duration);
  oscillator2.stop(ctx.currentTime + duration);
};

// Encryption lock sound
export const playLockSound = () => {
  const ctx = getAudioContext();
  
  // First beep
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.frequency.value = 800;
  osc1.type = 'sine';
  gain1.gain.setValueAtTime(0.1, ctx.currentTime);
  gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
  osc1.start(ctx.currentTime);
  osc1.stop(ctx.currentTime + 0.1);
  
  // Second beep (lower)
  const osc2 = ctx.createOscillator();
  const gain2 = ctx.createGain();
  osc2.connect(gain2);
  gain2.connect(ctx.destination);
  osc2.frequency.value = 600;
  osc2.type = 'sine';
  gain2.gain.setValueAtTime(0.1, ctx.currentTime + 0.1);
  gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
  osc2.start(ctx.currentTime + 0.1);
  osc2.stop(ctx.currentTime + 0.2);
};

// Success confirmation sound
export const playSuccessSound = () => {
  const ctx = getAudioContext();
  const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
  
  frequencies.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.frequency.value = freq;
    osc.type = 'sine';
    
    const startTime = ctx.currentTime + (i * 0.1);
    gain.gain.setValueAtTime(0.08, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
    
    osc.start(startTime);
    osc.stop(startTime + 0.3);
  });
};

// Scanning/analyzing sound
export const playScanSound = () => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  oscillator.frequency.setValueAtTime(200, ctx.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.4);
  oscillator.type = 'sawtooth';
  
  gainNode.gain.setValueAtTime(0.06, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
  
  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.4);
};

// Play sequence of typing sounds
export const playTypingSequence = async (count: number = 5, delay: number = 50) => {
  for (let i = 0; i < count; i++) {
    playTypingSound();
    await new Promise(resolve => setTimeout(resolve, delay + Math.random() * 30));
  }
};

// INTENSE hacking sound for complex operations - More aggressive
export const playHackingOperation = (type: 'init' | 'process' | 'compute' | 'verify' | 'complete') => {
  switch (type) {
    case 'init':
      playAlarmSound();
      playBassHit();
      setTimeout(() => playProcessingHum(0.4), 50);
      setTimeout(() => playDataBeep(1.5), 150);
      break;
    case 'process':
      playCrackleSound();
      playTypingSequence(5, 30);
      setTimeout(() => playWhooshSound(), 100);
      setTimeout(() => playGlitchSound(), 200);
      break;
    case 'compute':
      playBassHit();
      playGlitchSound();
      setTimeout(() => playCrackleSound(), 60);
      setTimeout(() => playDataBeep(1.8), 120);
      setTimeout(() => playDataBeep(2.2), 200);
      setTimeout(() => playAlarmSound(), 280);
      break;
    case 'verify':
      playScanSound();
      setTimeout(() => playAlarmSound(), 200);
      setTimeout(() => playDataBeep(2.5), 350);
      setTimeout(() => playBassHit(), 400);
      break;
    case 'complete':
      playBassHit();
      setTimeout(() => playSuccessSound(), 100);
      setTimeout(() => playLockSound(), 300);
      break;
  }
};
