// Procedural sound design with the Web Audio API — no audio files.
// Everything is silent until the visitor opts in (browsers require a gesture anyway).

class SoundEngine {
  ctx = null
  master = null
  noise = null
  enabled = false
  listeners = new Set()
  projectorNodes = null

  subscribe = (fn) => {
    this.listeners.add(fn)
    return () => this.listeners.delete(fn)
  }
  getSnapshot = () => this.enabled
  emit() { this.listeners.forEach((fn) => fn()) }

  init() {
    if (this.ctx) return
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    this.ctx = new Ctx()
    this.master = this.ctx.createGain()
    this.master.gain.value = 0
    this.master.connect(this.ctx.destination)

    const len = this.ctx.sampleRate * 2
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1

    this.startAmbience()
    document.addEventListener('visibilitychange', () => {
      if (!this.ctx) return
      if (document.hidden) this.ctx.suspend()
      else if (this.enabled) this.ctx.resume()
    })
  }

  enable() {
    this.init()
    if (!this.ctx) return
    this.ctx.resume()
    this.enabled = true
    const t = this.ctx.currentTime
    this.master.gain.cancelScheduledValues(t)
    this.master.gain.setTargetAtTime(0.9, t, 0.4)
    this.emit()
  }

  disable() {
    this.enabled = false
    if (this.ctx) this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.15)
    this.emit()
  }

  toggle() {
    if (this.enabled) this.disable()
    else this.enable()
  }

  // Low, warm, slowly breathing drone.
  startAmbience() {
    const { ctx } = this
    const bus = ctx.createGain()
    bus.gain.value = 0.05
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 420
    filter.Q.value = 0.7
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.value = 0.07
    lfoGain.gain.value = 180
    lfo.connect(lfoGain).connect(filter.frequency)
    lfo.start()
    ;[55, 82.41, 110.3, 164.8].forEach((f, i) => {
      const o = ctx.createOscillator()
      o.type = i % 2 ? 'triangle' : 'sawtooth'
      o.frequency.value = f
      o.detune.value = (i - 1.5) * 6
      const g = ctx.createGain()
      g.gain.value = i < 2 ? 0.5 : 0.18
      o.connect(g).connect(filter)
      o.start()
    })
    filter.connect(bus).connect(this.master)
  }

  noiseSource() {
    const src = this.ctx.createBufferSource()
    src.buffer = this.noise
    src.loop = true
    return src
  }

  // 16mm projector: band-passed noise chopped at ~24 Hz.
  projector(on) {
    if (!this.ctx) return
    const t = this.ctx.currentTime
    if (on && !this.projectorNodes) {
      const src = this.noiseSource()
      const bp = this.ctx.createBiquadFilter()
      bp.type = 'bandpass'
      bp.frequency.value = 1400
      bp.Q.value = 1.2
      const chop = this.ctx.createGain()
      chop.gain.value = 0
      const lfo = this.ctx.createOscillator()
      lfo.type = 'square'
      lfo.frequency.value = 24
      const depth = this.ctx.createGain()
      depth.gain.value = 0.5
      const offset = this.ctx.createConstantSource()
      offset.offset.value = 0.5
      lfo.connect(depth).connect(chop.gain)
      offset.connect(chop.gain)
      const out = this.ctx.createGain()
      out.gain.value = 0
      out.gain.setTargetAtTime(0.09, t, 0.2)
      src.connect(bp).connect(chop).connect(out).connect(this.master)
      src.start(); lfo.start(); offset.start()
      this.projectorNodes = { src, lfo, offset, out }
    } else if (!on && this.projectorNodes) {
      const n = this.projectorNodes
      this.projectorNodes = null
      n.out.gain.setTargetAtTime(0, t, 0.3)
      setTimeout(() => { n.src.stop(); n.lfo.stop(); n.offset.stop() }, 1500)
    }
  }

  // The "2-pop" from a film leader.
  pop() {
    if (!this.enabled) return
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.frequency.value = 1000
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.25, t + 0.005)
    g.gain.setValueAtTime(0.25, t + 0.04)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05)
    o.connect(g).connect(this.master)
    o.start(t); o.stop(t + 0.06)
  }

  whoosh(duration = 1.1) {
    if (!this.enabled) return
    const t = this.ctx.currentTime
    const src = this.noiseSource()
    const bp = this.ctx.createBiquadFilter()
    bp.type = 'bandpass'
    bp.Q.value = 2.5
    bp.frequency.setValueAtTime(250, t)
    bp.frequency.exponentialRampToValueAtTime(3200, t + duration * 0.55)
    bp.frequency.exponentialRampToValueAtTime(600, t + duration)
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(0.35, t + duration * 0.5)
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    src.connect(bp).connect(g).connect(this.master)
    src.start(t); src.stop(t + duration + 0.05)
  }

  // Clapperboard: sharp crack + wooden body.
  clap() {
    if (!this.enabled) return
    const t = this.ctx.currentTime
    const src = this.noiseSource()
    const hp = this.ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 1800
    const g = this.ctx.createGain()
    g.gain.setValueAtTime(0.6, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09)
    src.connect(hp).connect(g).connect(this.master)
    src.start(t); src.stop(t + 0.12)

    const o = this.ctx.createOscillator()
    const og = this.ctx.createGain()
    o.frequency.setValueAtTime(190, t)
    o.frequency.exponentialRampToValueAtTime(70, t + 0.12)
    og.gain.setValueAtTime(0.4, t)
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.15)
    o.connect(og).connect(this.master)
    o.start(t); o.stop(t + 0.16)
  }

  tick() {
    if (!this.enabled) return
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const g = this.ctx.createGain()
    o.frequency.value = 2400
    g.gain.setValueAtTime(0.025, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035)
    o.connect(g).connect(this.master)
    o.start(t); o.stop(t + 0.04)
  }
}

export const sound = new SoundEngine()
