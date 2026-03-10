'use client'
import { useState, useEffect, useRef } from 'react'

function CravingTimer() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(300) // 5 minutes
  const [done, setDone] = useState(false)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const start = () => {
    setActive(true)
    setDone(false)
    setSeconds(300)
    timerRef.current = setInterval(() => {
      setSeconds(s => {
        if (s <= 1) {
          clearInterval(timerRef.current!)
          setActive(false)
          setDone(true)
          return 0
        }
        return s - 1
      })
    }, 1000)
  }

  const reset = () => {
    clearInterval(timerRef.current!)
    setActive(false)
    setDone(false)
    setSeconds(300)
  }

  useEffect(() => () => { clearInterval(timerRef.current!) }, [])

  const pct = ((300 - seconds) / 300) * 100
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Circle progress */}
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#e6f2e6" strokeWidth="8" />
          <circle
            cx="50" cy="50" r="44" fill="none"
            stroke="#468d46" strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 44}`}
            strokeDashoffset={`${2 * Math.PI * 44 * (1 - pct / 100)}`}
            style={{ transition: 'stroke-dashoffset 1s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {done ? (
            <span className="text-3xl">🎉</span>
          ) : (
            <>
              <span className="font-display text-2xl font-bold text-sage-700 tabular-nums">
                {mins}:{String(secs).padStart(2, '0')}
              </span>
              <span className="text-xs text-sage-500">remaining</span>
            </>
          )}
        </div>
      </div>

      {done ? (
        <div className="text-center">
          <p className="text-sage-700 font-semibold mb-1">You did it! 🌟</p>
          <p className="text-sm text-sage-500 mb-4">The craving has passed. You are stronger than nicotine.</p>
          <button onClick={reset} className="px-5 py-2 rounded-full bg-sage-100 text-sage-700 text-sm font-semibold hover:bg-sage-200 transition-colors">
            Reset
          </button>
        </div>
      ) : active ? (
        <div className="text-center">
          <p className="text-sage-600 text-sm mb-4">Hold on... this will pass. <br />Breathe, distract yourself, drink water.</p>
          <button onClick={reset} className="px-5 py-2 rounded-full bg-sage-100 text-sage-600 text-sm font-semibold hover:bg-sage-200 transition-colors">
            Cancel
          </button>
        </div>
      ) : (
        <div className="text-center">
          <p className="text-sage-600 text-sm mb-4">Cravings only last 3–5 minutes.<br />Start the timer and ride it out.</p>
          <button
            onClick={start}
            className="px-7 py-3 rounded-full bg-sage-500 text-white font-semibold hover:bg-sage-600 transition-all hover:shadow-lg active:scale-95"
          >
            I have a craving
          </button>
        </div>
      )}
    </div>
  )
}

function BreathingExercise() {
  const [phase, setPhase] = useState<'idle'|'inhale'|'hold'|'exhale'>('idle')
  const [count, setCount] = useState(0)
  const [cycle, setCycle] = useState(0)
  const totalCycles = 4

  const phases = [
    { name: 'inhale', label: 'Breathe In', duration: 4, color: '#468d46' },
    { name: 'hold',   label: 'Hold',       duration: 4, color: '#0ea5e9' },
    { name: 'exhale', label: 'Breathe Out', duration: 6, color: '#7c3aed' },
  ]

  useEffect(() => {
    if (phase === 'idle') return
    const current = phases.find(p => p.name === phase)!
    setCount(current.duration)
    let c = current.duration
    const timer = setInterval(() => {
      c--
      setCount(c)
      if (c <= 0) {
        clearInterval(timer)
        const idx = phases.findIndex(p => p.name === phase)
        const next = phases[(idx + 1) % phases.length]
        if (phase === 'exhale') {
          const newCycle = cycle + 1
          setCycle(newCycle)
          if (newCycle >= totalCycles) { setPhase('idle'); setCycle(0); return }
        }
        setPhase(next.name as typeof phase)
      }
    }, 1000)
    return () => clearInterval(timer)
  }, [phase])

  const current = phases.find(p => p.name === phase)
  const isActive = phase !== 'idle'

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative w-36 h-36 flex items-center justify-center">
        {/* Breathing circle */}
        <div
          className="absolute inset-0 rounded-full transition-all"
          style={{
            background: current ? `${current.color}20` : '#e8f5e820',
            transform: phase === 'inhale' ? 'scale(1.15)' : phase === 'exhale' ? 'scale(0.85)' : 'scale(1)',
            transition: current ? `transform ${current.duration}s ease-in-out` : 'transform 0.5s ease',
            border: `3px solid ${current?.color ?? '#9dca9d'}40`,
          }}
        />
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{
            background: current?.color ?? '#468d46',
            opacity: isActive ? 1 : 0.5,
            transform: phase === 'inhale' ? 'scale(1.1)' : phase === 'exhale' ? 'scale(0.9)' : 'scale(1)',
            transition: current ? `transform ${current.duration}s ease-in-out` : 'transform 0.3s',
          }}
        >
          <span className="text-2xl">{isActive ? count : '🌬️'}</span>
        </div>
      </div>

      <div className="text-center">
        <p className="font-semibold text-sage-800 text-lg">
          {isActive ? current?.label : '4-4-6 Breathing'}
        </p>
        {isActive && (
          <p className="text-sm text-sage-500">Cycle {cycle + 1} of {totalCycles}</p>
        )}
      </div>

      {!isActive ? (
        <button
          onClick={() => { setCycle(0); setPhase('inhale') }}
          className="px-7 py-3 rounded-full bg-sky-500 text-white font-semibold hover:bg-sky-600 transition-all hover:shadow-lg active:scale-95"
        >
          Start Breathing
        </button>
      ) : (
        <button
          onClick={() => { setPhase('idle'); setCycle(0); setCount(0) }}
          className="px-5 py-2 rounded-full bg-sage-100 text-sage-600 text-sm font-semibold hover:bg-sage-200 transition-colors"
        >
          Stop
        </button>
      )}
    </div>
  )
}

const distractions = [
  { icon: '🚶', text: 'Take a 5-minute walk' },
  { icon: '💧', text: 'Drink a large glass of water' },
  { icon: '🦷', text: 'Brush your teeth' },
  { icon: '📱', text: 'Call or text a friend' },
  { icon: '🍎', text: 'Eat a piece of fruit' },
  { icon: '✍️', text: 'Write down how you\'re feeling' },
  { icon: '🎵', text: 'Play a favorite song' },
  { icon: '🧊', text: 'Hold an ice cube' },
  { icon: '🧩', text: 'Play a quick phone game' },
  { icon: '🌿', text: 'Step outside and breathe fresh air' },
  { icon: '🤸', text: 'Do 20 jumping jacks' },
  { icon: '🍵', text: 'Make herbal tea' },
]

function DistractionWheel() {
  const [picked, setPicked] = useState<typeof distractions[0] | null>(null)
  const [spinning, setSpinning] = useState(false)

  const spin = () => {
    setSpinning(true)
    setPicked(null)
    setTimeout(() => {
      const rand = distractions[Math.floor(Math.random() * distractions.length)]
      setPicked(rand)
      setSpinning(false)
    }, 800)
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="w-36 h-36 rounded-full border-4 border-amber-200 bg-amber-50 flex items-center justify-center relative overflow-hidden cursor-pointer hover:border-amber-300 transition-colors" onClick={spin}>
        {spinning ? (
          <div className="flex flex-col items-center gap-1">
            <div className="text-3xl animate-spin">🎲</div>
            <span className="text-xs text-amber-600 font-medium">Spinning...</span>
          </div>
        ) : picked ? (
          <div className="flex flex-col items-center gap-1 px-4 text-center" style={{ animation: 'fadeUp 0.4s ease-out both' }}>
            <span className="text-3xl">{picked.icon}</span>
            <span className="text-xs text-amber-700 font-medium leading-tight">{picked.text}</span>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-1">
            <span className="text-3xl">🎲</span>
            <span className="text-xs text-amber-600 font-medium">Tap to spin</span>
          </div>
        )}
      </div>

      <div className="text-center">
        <p className="font-semibold text-sage-800 text-lg">Distraction Spinner</p>
        <p className="text-sm text-sage-500">Get a random craving-buster</p>
      </div>

      <button
        onClick={spin}
        className="px-7 py-3 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-all hover:shadow-lg active:scale-95"
      >
        {picked ? 'Try Another' : 'Spin!'}
      </button>
    </div>
  )
}

export default function Tools() {
  return (
    <section id="tools" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-sm font-medium mb-4">
            Instant relief
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-sage-900 mb-4">
            Craving toolkit
          </h2>
          <p className="text-sage-600 max-w-xl mx-auto text-lg">
            Cravings peak within 5 minutes and then fade. Use these tools to get through them.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Craving Timer',
              subtitle: 'Wait out the 5-minute peak',
              bg: 'bg-sage-50',
              border: 'border-sage-100',
              component: <CravingTimer />,
            },
            {
              title: 'Breathing Exercise',
              subtitle: 'Calm your nervous system',
              bg: 'bg-sky-50',
              border: 'border-sky-100',
              component: <BreathingExercise />,
            },
            {
              title: 'Distraction Spinner',
              subtitle: 'Break the craving pattern',
              bg: 'bg-amber-50',
              border: 'border-amber-100',
              component: <DistractionWheel />,
            },
          ].map(({ title, subtitle, bg, border, component }) => (
            <div key={title} className={`rounded-3xl p-8 border ${bg} ${border} card-hover`}>
              <div className="text-center mb-6">
                <h3 className="font-display font-semibold text-xl text-sage-900">{title}</h3>
                <p className="text-sm text-sage-500 mt-1">{subtitle}</p>
              </div>
              {component}
            </div>
          ))}
        </div>

        {/* All distractions list */}
        <div className="mt-12 bg-sage-50 rounded-3xl p-8 border border-sage-100">
          <h3 className="font-display font-semibold text-xl text-sage-900 mb-6 text-center">12 instant craving-busters</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {distractions.map(d => (
              <div key={d.text} className="bg-white rounded-xl px-4 py-3 flex items-center gap-2.5 border border-sage-100 text-sm text-sage-700 font-medium hover:border-sage-300 transition-colors cursor-default">
                <span className="text-lg">{d.icon}</span>
                <span className="leading-tight">{d.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
