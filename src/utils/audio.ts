// Web Audio API tabanlı çevrimdışı sesli uyarı motoru (harici ses dosyası gerektirmez)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Kullanıcı jesti (tıklama/dokunma) sırasında iOS/Safari Web Audio ses kilidini açar.
 * 1-frame sessiz buffer oynatarak sonraki zamanlayıcı uyarılarının kesintisiz çalmasını sağlar.
 */
export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  } catch {
    // Sessizce pas geç
  }
}

/**
 * İsteğe bağlı Türkçe sesli koç anonsu (Web Speech API).
 * Desteklemeyen veya çevrimdışı cihazlarda sessizce no-op davranır.
 */
export function speakCue(text: string, enabled: boolean): void {
  if (!enabled || !text.trim()) return;
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (typeof SpeechSynthesisUtterance === 'undefined') return;

  try {
    const synth = window.speechSynthesis;
    if (!synth || typeof synth.speak !== 'function') return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 1.06;
    utterance.pitch = 1;
    utterance.volume = 0.95;
    synth.speak(utterance);
  } catch {
    // Desteklemeyen tarayıcılarda sessizce pas geç
  }
}

function playTone(
  frequency: number,
  durationMs: number,
  type: OscillatorType = 'sine',
  gainValue = 0.22,
  delayMs = 0
) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const startTime = ctx.currentTime + delayMs / 1000;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gain.gain.setValueAtTime(0.001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainValue, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationMs / 1000);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + durationMs / 1000 + 0.02);
}

/** 3-2-1 geri sayım kısa bip sesi */
export function playCountdownBeep(enabled: boolean) {
  if (!enabled) return;
  playTone(660, 120, 'triangle', 0.24);
}

/** Çalışma başlangıcı / yeni tur / EMOM başlangıcı yüksek sinyal */
export function playGoBeep(enabled: boolean) {
  if (!enabled) return;
  playTone(1046.5, 280, 'square', 0.16, 0);
  playTone(1318.5, 240, 'triangle', 0.18, 90);
}

/** Dinlenme fazına geçiş sakin iki tonlu uyarı */
export function playRestBeep(enabled: boolean) {
  if (!enabled) return;
  playTone(587.3, 180, 'sine', 0.22, 0);
  playTone(440, 260, 'sine', 0.2, 160);
}

/** Antrenman bitiş sinyali */
export function playFinishFanfare(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 160, 'triangle', 0.22, 0);
  playTone(659.25, 160, 'triangle', 0.22, 140);
  playTone(783.99, 180, 'triangle', 0.24, 280);
  playTone(1046.5, 420, 'triangle', 0.26, 430);
}
