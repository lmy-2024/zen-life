// 禅意生活 · WebAudio 合成环境音：风 / 水 / 鸟鸣，无版权素材
let ctx = null
let master = null
let started = false

function noiseBuffer() {
  const len = ctx.sampleRate * 2
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1
  return buf
}

function chirp() {
  if (!ctx) return
  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(2100 + Math.random() * 600, t)
  osc.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 400, t + 0.12)
  osc.frequency.exponentialRampToValueAtTime(1800, t + 0.24)
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(0.05, t + 0.04)
  g.gain.linearRampToValueAtTime(0, t + 0.26)
  osc.connect(g).connect(master)
  osc.start(t)
  osc.stop(t + 0.3)
  setTimeout(chirp, 4000 + Math.random() * 7000)
}

// 首次用户交互后调用（浏览器自动播放策略）
export function startAudio() {
  if (started) return
  started = true
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  ctx = new AC()
  master = ctx.createGain()
  master.gain.value = 0.5
  master.connect(ctx.destination)
  const noise = noiseBuffer()

  // 风：低通噪声 + 慢速起伏
  const wind = ctx.createBufferSource()
  wind.buffer = noise
  wind.loop = true
  const wf = ctx.createBiquadFilter()
  wf.type = 'lowpass'
  wf.frequency.value = 320
  const wg = ctx.createGain()
  wg.gain.value = 0.12
  const lfo = ctx.createOscillator()
  lfo.frequency.value = 0.07
  const lfoGain = ctx.createGain()
  lfoGain.gain.value = 0.06
  lfo.connect(lfoGain).connect(wg.gain)
  wind.connect(wf).connect(wg).connect(master)
  wind.start()
  lfo.start()

  // 水：带通噪声 + 较快波动
  const water = ctx.createBufferSource()
  water.buffer = noise
  water.loop = true
  const bf = ctx.createBiquadFilter()
  bf.type = 'bandpass'
  bf.frequency.value = 900
  bf.Q.value = 1.2
  const bg = ctx.createGain()
  bg.gain.value = 0.045
  const lfo2 = ctx.createOscillator()
  lfo2.frequency.value = 0.31
  const lfo2Gain = ctx.createGain()
  lfo2Gain.gain.value = 0.02
  lfo2.connect(lfo2Gain).connect(bg.gain)
  water.connect(bf).connect(bg).connect(master)
  water.start()
  lfo2.start()

  setTimeout(chirp, 2500)
}

export function setMuted(muted) {
  if (master) master.gain.value = muted ? 0 : 0.5
}