/**
 * Мотор из записи настоящей машины, работает в отдельном звуковом потоке.
 * Запись не крутится по кругу. Мы берём из неё короткие зёрна в случайных местах, каждое начинается с начала такта мотора,
 * и сшиваем их внахлёст. Поэтому звук не повторяется, а обороты растут без ступенек.
 */
class EngineDsp {
  constructor(rate) {
    this.sr = rate; this.layers = []; this.on = 0; this.vol = 0; this.f = 30; this.want = 30; this.gas = 0; this.load = 0; this.rpm = 0; this.bright = 2000; this.pops = 0;
    this.lp = 0; this.lp2 = 0; this.hiss = 0; this.hiss2 = 0; this.slow = 0; this.slowTo = 0; this.t = 0; this.pop = 0; this.popLp = 0; this.dc = 0; this.low = 0; this.e1 = 0; this.e2 = 0;
  }
  /** clips: [{ data, marks, hz }] от малых оборотов к большим, rate: частота записи. */
  voice(clips, rate) { this.k = rate / this.sr; this.layers = clips.map((c) => ({ ...c, rate })).map((c) => ({ ...c, a: this.grain(c, 0), b: this.grain(c, 0.5), g: 0 })); }
  /** Зерно: где в записи начинается и сколько тактов длится. at: сколько уже сыграно, доля от 0 до 1. */
  grain(c, at) {
    const n = Math.min(Math.max(4, Math.round(c.hz * 0.11) * 2), c.marks.length - 4), last = Math.max(1, c.marks.length - n - 2);
    const i = Math.floor(Math.random() * last), from = c.marks[i], len = c.marks[Math.min(c.marks.length - 1, i + n)] - from;
    // У каждого зерна свой точный тон: запись разгона внутри куска меняется, а игра держит ровно те обороты, что нужны.
    return { from, len, p: at * len, hz: (c.rate * n) / len };
  }
  read(d, p) { const i = p | 0, f = p - i; return d[i] + ((d[i + 1] || 0) - d[i]) * f; }
  process(out) {
    const n = out.length, L = this.layers, sr = this.sr;
    if (!L.length || (this.on <= 0 && this.vol < 1e-4)) { out.fill(0); return; }
    const kf = 1 - Math.exp(-1 / (0.03 * sr)), kv = 1 - Math.exp(-1 / (0.05 * sr)), kl = 1 - Math.exp(-1 / (0.07 * sr));
    let i = 0;
    while (i < L.length - 1 && this.f > L[i + 1].hz) i++;
    const A = L[i], B = L[i + 1] || A, q = A === B ? 0 : Math.max(0, Math.min(1, Math.log(this.f / A.hz) / Math.log(B.hz / A.hz)));
    for (let s = 0; s < n; s++) {
      // Живой мотор чуть плавает: на холостых сильнее, на оборотах почти нет.
      if (--this.slowTo <= 0) { this.slowTo = (0.05 + Math.random() * 0.12) * sr; this.jit = (Math.random() * 2 - 1) * (0.022 * (1 - this.rpm) ** 2 + 0.003); }
      this.slow += ((this.jit || 0) - this.slow) * (14 / sr);
      this.f += (this.want - this.f) * kf; this.vol += (this.on - this.vol) * kv; this.load += (this.gas - this.load) * kl;
      const f = this.f * (1 + this.slow);
      let x = 0;
      for (const l of L) {
        const to = l === A ? Math.cos(q * 1.5708) : l === B ? Math.sin(q * 1.5708) : 0;
        l.g += (to - l.g) * kv;
        if (l.g < 0.002) continue;
        let y = 0;
        for (const g of [l.a, l.b]) { const u = g.p / g.len, w = 0.5 - 0.5 * Math.cos(6.28319 * u); y += this.read(l.data, g.from + g.p) * w; g.p += Math.min(3, Math.max(0.3, f / g.hz)) * this.k; }
        if (l.a.p >= l.a.len) l.a = this.grain(l, 0);
        if (l.b.p >= l.b.len) l.b = this.grain(l, 0);
        x += y * l.g;
      }
      // Под нагрузкой мотор рычит: звук плотнее и ярче. Без газа глуше.
      // Чистую запись почти не трогаем: перегруз делал звук игрушечным.
      const drive = 1 + this.load * (this.clean ? 0.35 : 2.2);
      x = Math.tanh(x * drive * (this.clean ? 1.25 : 1.6)) / Math.sqrt(drive);
      this.low += (x - this.low) * Math.min(1, 6.283 * 170 / sr);
      const cut = Math.min(0.9, 6.283 * (this.clean ? 3200 + this.rpm * 4200 + this.load * this.bright * 1.4 : 650 + this.rpm * 1300 + this.load * this.bright) / sr);
      this.lp += (x - this.lp) * cut; this.lp2 += (this.lp - this.lp2) * cut;
      let y = this.lp2 * 0.85 + this.low * (this.clean ? 0.3 + this.load * 0.25 : 0.35);
      // Маленькие колонки не играют низ. Добавляем призвуки повыше: по ним слышно обороты даже на телефоне.
      const hot = Math.tanh(x * (5 - this.rpm * 2.6)) - x;
      this.e1 += (hot - this.e1) * (6.283 * 330 / sr); this.e2 += (hot - this.e1 - this.e2) * Math.min(0.9, 6.283 * 2600 / sr);
      y += this.e2 * (1 - this.rpm * 0.66) * (this.clean ? 0.3 : 1);
      // Впуск: шипение воздуха, которое дышит вместе с тактами.
      const noise = Math.random() * 2 - 1;
      this.hiss += (noise - this.hiss) * 0.32; this.hiss2 += (this.hiss - this.hiss2) * 0.05;
      y += (this.hiss - this.hiss2) * (0.25 + Math.abs(x)) * (0.012 + 0.075 * this.load * this.rpm);
      // Спортивный выхлоп постреливает, когда бросили газ на высоких оборотах.
      if (this.pops && this.gas < 0.05 && this.rpm > 0.45 && Math.random() < (9 * this.rpm) / sr) this.pop = 0.5 + Math.random() * 0.5;
      if (this.pop > 0.001) { this.popLp += (noise * this.pop - this.popLp) * 0.12; y += this.popLp * 1.1; this.pop *= 1 - 95 / sr; }
      this.dc += (y - this.dc) * 0.002;
      out[s] = (y - this.dc) * this.vol * (0.5 + this.rpm * 0.3 + this.load * 0.42);
    }
  }
}
if (typeof registerProcessor === 'function') registerProcessor('engine', class extends AudioWorkletProcessor {
  constructor() { super(); this.e = new EngineDsp(sampleRate); this.port.onmessage = ({ data: m }) => { if (m.clips) { this.e.clean = m.clean; this.e.voice(m.clips, m.rate); } else Object.assign(this.e, m); }; }
  process(_, [out]) { this.e.process(out[0]); for (let c = 1; c < out.length; c++) out[c].set(out[0]); return true; }
});
else globalThis.EngineDsp = EngineDsp;
