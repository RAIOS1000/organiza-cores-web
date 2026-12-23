// Sons e música feitos na hora, sem arquivos.
const Som = (() => {
  let c = null, geral, musica, ruido, ligado = true, comMusica = true, prox = 0, nota = 0, luta = false, relogio = 0;
  const ult = {};
  function acorda() {
    try {
      if (!c) {
        const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
        c = new A(); geral = c.createGain(); geral.gain.value = 0.9; const k = c.createDynamicsCompressor(); geral.connect(k); k.connect(c.destination);
        musica = c.createGain(); musica.gain.value = 0.5; musica.connect(geral);
        ruido = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate); const d = ruido.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        relogio = setInterval(toca, 60);
      }
      // o iPhone deixa em "interrupted" depois de uma ligação
      if (c.state !== 'running' && (ligado || comMusica)) c.resume();
    } catch (e) { /* sem som */ }
  }
  function dorme() { try { if (c && c.state === 'running') c.suspend(); } catch (e) { /* nada */ } }
  function tom(f, f2, dur, tipo, vol, saida, quando) {
    if (!c || c.state !== 'running') return;
    const t = quando || c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(saida || geral); o.start(t); o.stop(t + dur + 0.02);
  }
  function chia(dur, freq, vol, saida, quando) {
    if (!c || c.state !== 'running') return;
    const t = quando || c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = ruido; f.type = 'bandpass'; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(saida || geral); s.start(t); s.stop(t + dur);
  }
  const sons = {
    tiro: () => tom(420, 240, 0.05, 'triangle', 0.028), moeda: (n) => tom(660 * Math.pow(2, (n % 30) / 24), 0, 0.09, 'triangle', 0.07), raio: () => tom(1300, 700, 0.09, 'sine', 0.05), onda: () => tom(170, 90, 0.16, 'sine', 0.12),
    bate: () => chia(0.05, 1800, 0.09), morre: () => { chia(0.14, 900, 0.16); tom(300, 520, 0.09, 'triangle', 0.07); },
    apito: () => { tom(1500, 1750, 0.09, 'square', 0.03); }, pega: () => tom(330, 400, 0.06, 'sine', 0.1), solta: () => tom(300, 220, 0.07, 'sine', 0.1),
    compra: () => { tom(880, 0, 0.07, 'square', 0.04); tom(1320, 0, 0.14, 'square', 0.04, null, c && c.currentTime + 0.07); }, nao: () => tom(190, 140, 0.14, 'square', 0.05),
    junta: (n) => [0, 4, 7, 12].forEach((s, i) => tom(330 * Math.pow(2, (s + (n - 2) * 2) / 12), 0, 0.17, 'triangle', 0.15, null, c && c.currentTime + i * 0.05)),
    dano: () => { chia(0.25, 300, 0.4); tom(140, 60, 0.25, 'sawtooth', 0.12); }, bomba: () => { chia(0.5, 220, 0.8); tom(120, 40, 0.5, 'sawtooth', 0.2); },
    gelo: () => [1200, 1600, 2100].forEach((f, i) => tom(f, f * 0.7, 0.25, 'sine', 0.07, null, c && c.currentTime + i * 0.05)), barreira: () => tom(260, 620, 0.35, 'triangle', 0.18),
    pronto: () => { tom(660, 0, 0.1, 'triangle', 0.12); tom(990, 0, 0.18, 'triangle', 0.12, null, c && c.currentTime + 0.09); }, chefe: () => [0, 0.22, 0.44].forEach((d) => tom(98, 82, 0.2, 'sawtooth', 0.16, null, c && c.currentTime + d)),
    vence: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tom(f, 0, 0.2, 'triangle', 0.15, null, c && c.currentTime + i * 0.09)), perde: () => [392, 349, 311, 262].forEach((f, i) => tom(f, 0, 0.26, 'triangle', 0.15, null, c && c.currentTime + i * 0.15))
  };
  // baixo e dedilhado curtos em lá menor; na onda o ritmo acelera e entra o chocalho
  const BAIXO = [45, 0, 0, 45, 0, 52, 0, 0, 41, 0, 0, 41, 0, 48, 0, 0, 43, 0, 0, 43, 0, 50, 0, 0, 40, 0, 0, 40, 0, 47, 44, 0];
  const CIMA = [69, 0, 72, 0, 76, 0, 72, 0, 0, 77, 0, 76, 0, 72, 0, 0, 71, 0, 74, 0, 79, 0, 74, 0, 0, 76, 0, 74, 71, 0, 68, 0];
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  function toca() {
    if (!c || c.state !== 'running' || !comMusica) { prox = 0; return; }
    if (prox < c.currentTime) prox = c.currentTime + 0.05;
    while (prox < c.currentTime + 0.18) {
      const p = 60 / (luta ? 132 : 100) / 2, i = nota % 32;
      if (BAIXO[i]) tom(hz(BAIXO[i]), 0, p * 1.7, 'triangle', 0.2, musica, prox);
      if (CIMA[i] && (luta || Math.floor(nota / 32) % 2 === 0 || i % 4 === 0)) tom(hz(CIMA[i]), 0, p * 1.5, 'sine', 0.1, musica, prox);
      if (luta) { chia(0.03, 6000, i % 2 ? 0.05 : 0.1, musica, prox); if (i % 8 === 0) tom(120, 45, 0.14, 'sine', 0.32, musica, prox); if (i % 8 === 4) chia(0.1, 1500, 0.14, musica, prox); }
      nota++; prox += p;
    }
  }
  return {
    acorda, dorme, toca: (n, x) => { if (!ligado || !c) return; const t = performance.now(), min = { tiro: 150, moeda: 45, bate: 80, raio: 90, morre: 45, onda: 120 }[n] || 0; if (t - (ult[n] || 0) < min) return; ult[n] = t; sons[n](x); },
    opcoes: (s, m) => { ligado = s; comMusica = m; }, luta: (v) => { luta = v; }, estado: () => c && c.state
  };
})();
