
export const playBirthdayMelody = () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  const ctx = new AudioContextClass();
  
  const notes = [
    { freq: 261.63, dur: 0.4 }, { freq: 261.63, dur: 0.2 }, { freq: 293.66, dur: 0.6 },
    { freq: 261.63, dur: 0.6 }, { freq: 349.23, dur: 0.6 }, { freq: 329.63, dur: 1.0 },
    
    { freq: 261.63, dur: 0.4 }, { freq: 261.63, dur: 0.2 }, { freq: 293.66, dur: 0.6 },
    { freq: 261.63, dur: 0.6 }, { freq: 392.00, dur: 0.6 }, { freq: 349.23, dur: 1.0 },

    { freq: 261.63, dur: 0.4 }, { freq: 261.63, dur: 0.2 }, { freq: 523.25, dur: 0.6 },
    { freq: 440.00, dur: 0.6 }, { freq: 349.23, dur: 0.6 }, { freq: 329.63, dur: 0.6 }, { freq: 293.66, dur: 1.0 },

    { freq: 466.16, dur: 0.4 }, { freq: 466.16, dur: 0.2 }, { freq: 440.00, dur: 0.6 },
    { freq: 349.23, dur: 0.6 }, { freq: 392.00, dur: 0.6 }, { freq: 349.23, dur: 1.2 }
  ];

  const playSequence = () => {
    let time = ctx.currentTime;
    notes.forEach(note => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, time);

      gain.gain.setValueAtTime(0.15, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + note.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(time);
      osc.stop(time + note.dur);

      time += note.dur;
    });

    const totalDuration = notes.reduce((sum, n) => sum + n.dur, 0) * 1000;
    setTimeout(playSequence, totalDuration);
  };

  playSequence();
};

export const playPageFlipSound = () => {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  const ctx = new AudioContextClass();
  
  // Create a short burst of noise for paper rustle
  const bufferSize = ctx.sampleRate * 0.1;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1000, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.1);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noise.start();
};
