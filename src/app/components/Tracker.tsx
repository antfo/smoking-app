'use client'
import { useState, useEffect, useCallback } from 'react'

interface TrackerState {
  quitDate: string
  cigarettesPerDay: number
  pricePerPack: number
  cigarettesPerPack: number
}

function calcStats(state: TrackerState) {
  if (!state.quitDate) return null
  const quit = new Date(state.quitDate).getTime()
  const now  = Date.now()
  const diffMs = now - quit
  if (diffMs < 0) return null

  const diffMins = diffMs / 60000
  const diffHrs  = diffMs / 3600000
  const diffDays = diffMs / 86400000

  const cigAvoided = Math.floor((state.cigarettesPerDay / 24) * diffHrs)
  const moneySaved = (cigAvoided / state.cigarettesPerPack) * state.pricePerPack
  const lifeRegained = cigAvoided * 11 // ~11 min per cigarette

  const days    = Math.floor(diffDays)
  const hours   = Math.floor(diffHrs % 24)
  const minutes = Math.floor(diffMins % 60)

  return { days, hours, minutes, cigAvoided, moneySaved, lifeRegained }
}

const milestones = [
  { days: 1,    icon: '🌱', label: '1 Day Free' },
  { days: 7,    icon: '🌿', label: '1 Week Strong' },
  { days: 30,   icon: '🌳', label: '1 Month Smoke-Free' },
  { days: 100,  icon: '🏅', label: '100 Day Champion' },
  { days: 365,  icon: '🏆', label: '1 Year Legend' },
]

export default function Tracker() {
  const [state, setState] = useState<TrackerState>({
    quitDate: '',
    cigarettesPerDay: 20,
    pricePerPack: 10,
    cigarettesPerPack: 20,
  })
  const [stats, setStats] = useState<ReturnType<typeof calcStats>>(null)
  const [setup, setSetup] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('breathefree_tracker')
    if (saved) {
      const parsed = JSON.parse(saved) as TrackerState
      setState(parsed)
      setSetup(false)
    }
  }, [])

  useEffect(() => {
    if (!setup && state.quitDate) {
      const s = calcStats(state)
      setStats(s)
      const timer = setInterval(() => setStats(calcStats(state)), 30000)
      return () => clearInterval(timer)
    }
  }, [state, setup])

  const handleStart = () => {
    if (!state.quitDate) return
    localStorage.setItem('breathefree_tracker', JSON.stringify(state))
    setStats(calcStats(state))
    setSetup(false)
  }

  const handleReset = () => {
    localStorage.removeItem('breathefree_tracker')
    setState({ quitDate: '', cigarettesPerDay: 20, pricePerPack: 10, cigarettesPerPack: 20 })
    setStats(null)
    setSetup(true)
  }

  const activeMilestones = milestones.filter(m => stats && stats.days >= m.days)

  return (
    <section id="tracker" className="py-24 bg-sage-900 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 dot-pattern opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-700/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-sage-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-700/50 text-sage-200 text-sm font-medium mb-4 border border-sage-600">
            Free interactive tool
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">
            Your Smoke-Free Tracker
          </h2>
          <p className="text-sage-300 max-w-lg mx-auto">
            See your progress in real time. Every minute counts.
          </p>
        </div>

        {setup ? (
          /* Setup form */
          <div className="max-w-xl mx-auto bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
            <h3 className="font-display text-xl text-white mb-6">Set up your tracker</h3>

            <div className="flex flex-col gap-5">
              <div>
                <label className="block text-sage-200 text-sm font-medium mb-2">
                  My quit date & time
                </label>
                <input
                  type="datetime-local"
                  value={state.quitDate}
                  onChange={e => setState(s => ({ ...s, quitDate: e.target.value }))}
                  className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-sage-400 focus:ring-1 focus:ring-sage-400 placeholder-white/40"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sage-200 text-sm font-medium mb-2">Cigs/day</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={state.cigarettesPerDay}
                    onChange={e => setState(s => ({ ...s, cigarettesPerDay: +e.target.value }))}
                    className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-sage-400 focus:ring-1 focus:ring-sage-400 text-center"
                  />
                </div>
                <div>
                  <label className="block text-sage-200 text-sm font-medium mb-2">Pack price ($)</label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={state.pricePerPack}
                    onChange={e => setState(s => ({ ...s, pricePerPack: +e.target.value }))}
                    className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-sage-400 focus:ring-1 focus:ring-sage-400 text-center"
                  />
                </div>
                <div>
                  <label className="block text-sage-200 text-sm font-medium mb-2">Cigs/pack</label>
                  <input
                    type="number"
                    min="1"
                    value={state.cigarettesPerPack}
                    onChange={e => setState(s => ({ ...s, cigarettesPerPack: +e.target.value }))}
                    className="w-full rounded-xl bg-white/10 border border-white/20 text-white px-4 py-3 focus:outline-none focus:border-sage-400 focus:ring-1 focus:ring-sage-400 text-center"
                  />
                </div>
              </div>

              <button
                onClick={handleStart}
                disabled={!state.quitDate}
                className="mt-2 w-full py-4 rounded-2xl bg-sage-400 hover:bg-sage-300 text-sage-900 font-bold text-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-xl active:scale-95"
              >
                Start Tracking →
              </button>
            </div>
          </div>

        ) : (
          /* Stats dashboard */
          <div style={{ animation: 'fadeUp 0.6s ease-out both' }}>
            {/* Timer */}
            <div className="text-center mb-10">
              <div className="inline-flex items-baseline gap-4 text-white">
                {[
                  { val: stats?.days ?? 0, label: 'Days' },
                  { val: stats?.hours ?? 0, label: 'Hours' },
                  { val: stats?.minutes ?? 0, label: 'Min' },
                ].map(({ val, label }) => (
                  <div key={label} className="flex flex-col items-center">
                    <span className="font-display text-6xl md:text-8xl font-bold tabular-nums leading-none">
                      {String(val).padStart(2, '0')}
                    </span>
                    <span className="text-sage-400 text-sm mt-1 uppercase tracking-widest">{label}</span>
                  </div>
                ))}
              </div>
              <p className="text-sage-400 mt-3 text-sm">Smoke-free since {new Date(state.quitDate).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {[
                {
                  icon: '🚬',
                  val: (stats?.cigAvoided ?? 0).toLocaleString(),
                  label: 'Cigarettes not smoked',
                  color: 'text-rose-300',
                },
                {
                  icon: '💵',
                  val: `$${(stats?.moneySaved ?? 0).toFixed(2)}`,
                  label: 'Money saved',
                  color: 'text-amber-300',
                },
                {
                  icon: '⏱️',
                  val: (() => {
                    const mins = stats?.lifeRegained ?? 0
                    if (mins < 60) return `${mins} min`
                    if (mins < 1440) return `${(mins / 60).toFixed(1)} hrs`
                    return `${(mins / 1440).toFixed(1)} days`
                  })(),
                  label: 'Life regained',
                  color: 'text-sage-300',
                },
              ].map(({ icon, val, label, color }) => (
                <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center">
                  <div className="text-3xl mb-2">{icon}</div>
                  <div className={`text-3xl font-display font-bold ${color} tabular-nums`}>{val}</div>
                  <div className="text-sage-400 text-sm mt-1">{label}</div>
                </div>
              ))}
            </div>

            {/* Milestones */}
            {milestones.length > 0 && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 mb-6">
                <h4 className="text-sage-200 font-semibold mb-4 text-sm uppercase tracking-wide">Milestones</h4>
                <div className="flex flex-wrap gap-3">
                  {milestones.map(m => {
                    const earned = stats && stats.days >= m.days
                    return (
                      <div
                        key={m.days}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                          earned
                            ? 'bg-sage-400/30 text-sage-200 border border-sage-400/50'
                            : 'bg-white/5 text-sage-500 border border-white/5'
                        }`}
                      >
                        <span className={earned ? '' : 'opacity-30'}>{m.icon}</span>
                        <span>{m.label}</span>
                        {earned && <span className="text-sage-400">✓</span>}
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="text-center">
              <button
                onClick={handleReset}
                className="text-sm text-sage-500 hover:text-sage-300 transition-colors underline-offset-2 hover:underline"
              >
                Reset tracker
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
