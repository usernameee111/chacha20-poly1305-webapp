// Audio utility for generating encryption step sounds
let audioContext: AudioContext | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
};

export const playStepSound = (type: 'xor' | 'mix' | 'increment' | 'tag' | 'finalize' | 'scan' | 'transform' | 'hash' | 'success' | 'error') => {
  const ctx = getAudioContext();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  // Different sounds for different operations
  switch (type) {
    case 'xor':
      oscillator.frequency.value = 440; // A4
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
      break;
    case 'mix':
      oscillator.frequency.value = 523.25; // C5
      oscillator.type = 'square';
      gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      break;
    case 'increment':
      oscillator.frequency.value = 659.25; // E5
      oscillator.type = 'triangle';
      gainNode.gain.setValueAtTime(0.06, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      break;
    case 'tag':
      oscillator.frequency.value = 880; // A5
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.12, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      break;
    case 'scan':
      oscillator.frequency.value = 700; // F5
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0.07, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      break;
    case 'transform':
      oscillator.frequency.value = 587.33; // D5
      oscillator.type = 'triangle';
      gainNode.gain.setValueAtTime(0.09, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.18);
      break;
    case 'hash':
      oscillator.frequency.value = 932.33; // A#5
      oscillator.type = 'square';
      gainNode.gain.setValueAtTime(0.08, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.16);
      break;
    case 'finalize':
      oscillator.frequency.value = 784; // G5
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      break;
    case 'success':
      oscillator.frequency.value = 523.25; // C5
      oscillator.type = 'sine';
      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
      break;
    case 'error':
      oscillator.frequency.value = 200;
      oscillator.type = 'sawtooth';
      gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      break;
  }

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + 0.3);
};

export const playSequence = async (types: Array<'xor' | 'mix' | 'increment' | 'tag'>, delay = 200) => {
  for (const type of types) {
    playStepSound(type);
    await new Promise(resolve => setTimeout(resolve, delay));
  }
};
