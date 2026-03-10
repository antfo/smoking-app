'use client'
import { useEffect, useRef, useState } from 'react'

export default function Hero() {
  const [days, setDays] = useState(0)
  const [money, setMoney] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    // Animate counters
    const animateCount = (target: number, setter: (v: number) => void, duration: number) => {
      let start = 0
      const step = target / (duration / 16)
      const timer = setInterval(() => {
        start = Math.min(start + step, target)
        setter(Math.floor(start))
        if (start >= target) clearInterval(timer)
      }, 16)
    }

    setTimeout(() => animateCount(847, setDays, 1800), 600)
    setTimeout(() => animateCount(6200, setMoney, 2000), 800)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden hero-bg">
      {/* Dot pattern overlay */}
      <div className="absolute inset-0 dot-pattern opacity-40" />

      {/* Floating organic shapes */}
      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-sage-200/30 blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-sky-100/40 blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full bg-amber-50/50 blur-2xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sage-100 border border-sage-200 text-sage-700 text-sm font-medium mb-8"
              style={{ animation: 'fadeUp 0.6s ease-out both', animationDelay: '0.1s' }}>
              <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse-slow" />
              Science-backed cessation program
            </div>

            <h1
              className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-sage-900 mb-6"
              style={{ animation: 'fadeUp 0.7s ease-out both', animationDelay: '0.2s' }}
            >
              Your last
              <br />
              <em className="italic text-sage-500 not-italic">cigarette</em>
              <br />
              <span className="relative">
                starts here.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 8 Q75 2 150 8 Q225 14 298 8" stroke="#9dca9d" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            <p
              className="text-lg text-sage-700/80 max-w-lg mb-10 leading-relaxed"
              style={{ animation: 'fadeUp 0.7s ease-out both', animationDelay: '0.35s' }}
            >
              Every quit attempt brings you closer. We provide the tools, science, and community
              to make this one permanent — on your terms, at your pace.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4"
              style={{ animation: 'fadeUp 0.7s ease-out both', animationDelay: '0.5s' }}
            >
              <a
                href="#tracker"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-sage-500 text-white font-semibold text-lg hover:bg-sage-600 transition-all hover:shadow-xl hover:shadow-sage-300/50 active:scale-95 group"
              >
                Begin My Journey
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#why"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/70 border border-sage-200 text-sage-700 font-semibold text-lg hover:bg-white transition-all hover:shadow-lg"
              >
                Learn More
              </a>
            </div>

            {/* Social proof */}
            <div
              className="mt-10 flex items-center gap-4"
              style={{ animation: 'fadeUp 0.7s ease-out both', animationDelay: '0.65s' }}
            >
              <div className="flex -space-x-2">
                {['#a8d5a8', '#7ab87a', '#5a9e5a', '#468d46', '#347034'].map((c, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                    {['M','J','S','A','R'][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-sage-600">
                <strong className="text-sage-800">48,200+</strong> people quit in the last 30 days
              </p>
            </div>
          </div>

          {/* Right — visual card */}
          <div
            className="flex flex-col gap-4"
            style={{ animation: 'fadeIn 1s ease-out both', animationDelay: '0.4s' }}
          >
            {/* Main stat card */}
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-sage-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sage-50 rounded-bl-full opacity-60" />

              <p className="text-sm font-medium text-sage-500 mb-2 uppercase tracking-wider">If you quit today</p>
              <div className="grid grid-cols-2 gap-6 mt-4">
                <div>
                  <div className="text-4xl font-display font-bold text-sage-700 tabular-nums">{days.toLocaleString()}</div>
                  <div className="text-sm text-sage-500 mt-1">extra days of life gained*</div>
                </div>
                <div>
                  <div className="text-4xl font-display font-bold text-amber-600 tabular-nums">${money.toLocaleString()}</div>
                  <div className="text-sm text-sage-500 mt-1">saved over 5 years*</div>
                </div>
              </div>
              <p className="text-xs text-sage-400 mt-4">*Based on 1 pack/day smoker, 10+ years, average US cigarette price</p>
            </div>

            {/* Timeline recovery cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { time: '20 min', icon: '❤️', desc: 'Heart rate drops to normal' },
                { time: '8 hours', icon: '🫁', desc: 'CO levels halve in blood' },
                { time: '48 hours', icon: '👃', desc: 'Smell & taste restored' },
                { time: '2 weeks', icon: '🏃', desc: 'Lung capacity improves' },
              ].map(({ time, icon, desc }) => (
                <div key={time} className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 border border-sage-100 card-hover">
                  <div className="text-xl mb-1">{icon}</div>
                  <div className="text-xs font-bold text-sage-600 uppercase tracking-wide">{time}</div>
                  <div className="text-xs text-sage-600 mt-0.5 leading-snug">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-sage-500 tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 rounded-full border-2 border-sage-400 flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-sage-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
