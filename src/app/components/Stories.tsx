'use client'
import { useState } from 'react'

const stories = [
  {
    name: 'Maria Chen',
    age: 42,
    smokedFor: '20 years',
    quitFor: '3 years',
    avatar: 'MC',
    color: '#5a9e5a',
    quote: 'I tried 6 times before it stuck. Each attempt taught me something. The seventh time I used the patch and told my whole family — having their support made all the difference. My doctor says my lung function has improved by 30%.',
    method: 'NRT + family support',
  },
  {
    name: 'James R.',
    age: 55,
    smokedFor: '35 years',
    quitFor: '18 months',
    avatar: 'JR',
    color: '#347034',
    quote: 'I smoked since I was 20. A health scare finally made it real. I used varenicline for 12 weeks and joined an online forum. The daily check-ins with strangers who "got it" were more valuable than I expected. Still smoke-free.',
    method: 'Varenicline + online community',
  },
  {
    name: 'Priya S.',
    age: 31,
    smokedFor: '10 years',
    quitFor: '2 years',
    avatar: 'PS',
    color: '#0284c7',
    quote: 'I quit cold turkey during a camping trip with no access to cigarettes. When I got back to the city, I knew I couldn\'t let that progress go. The first 3 weeks were brutal but the cravings did get weaker. Now I barely think about it.',
    method: 'Cold turkey',
  },
  {
    name: 'David K.',
    age: 38,
    smokedFor: '15 years',
    quitFor: '6 months',
    avatar: 'DK',
    color: '#7c3aed',
    quote: 'Hypnotherapy combined with nicotine gum worked for me after nothing else did. I was skeptical, but two sessions changed how I thought about smoking. I went from 25 cigarettes a day to zero in two weeks.',
    method: 'Hypnotherapy + NRT gum',
  },
  {
    name: 'Sarah T.',
    age: 47,
    smokedFor: '25 years',
    quitFor: '4 years',
    avatar: 'ST',
    color: '#d97706',
    quote: 'I used an app to track my cravings and built a habit of going for a walk whenever one hit. The money tracker was motivating — in one year I saved over $4,000 which I put toward a vacation. That trip was my greatest reward.',
    method: 'Tracking app + exercise habit',
  },
]

export default function Stories() {
  const [active, setActive] = useState(0)
  const story = stories[active]

  return (
    <section id="stories" className="py-24 bg-gradient-to-b from-sage-50 to-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-sage-200 text-sage-700 text-sm font-medium mb-4">
            Real people, real results
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-sage-900 mb-4">
            Stories from quitters
          </h2>
          <p className="text-sage-600 max-w-xl mx-auto text-lg">
            Everyone's path is different. Here are people who found theirs.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Story selector */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col gap-3 overflow-x-auto pb-2 lg:pb-0">
            {stories.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`flex items-center gap-3 rounded-2xl p-4 border text-left flex-shrink-0 w-52 lg:w-auto transition-all duration-300 ${
                  active === i
                    ? 'bg-white border-sage-200 shadow-lg'
                    : 'bg-transparent border-transparent hover:bg-white/60'
                }`}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 shadow-md" style={{ background: s.color }}>
                  {s.avatar}
                </div>
                <div>
                  <div className="font-semibold text-sage-800 text-sm">{s.name}, {s.age}</div>
                  <div className="text-xs text-sage-500">{s.quitFor} smoke-free</div>
                </div>
              </button>
            ))}
          </div>

          {/* Story detail */}
          <div className="lg:col-span-3">
            <div
              key={active}
              className="bg-white rounded-3xl p-8 shadow-xl border border-sage-100"
              style={{ animation: 'fadeUp 0.4s ease-out both' }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold shadow-lg" style={{ background: story.color }}>
                  {story.avatar}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-xl text-sage-900">{story.name}</h3>
                  <p className="text-sage-500 text-sm">Smoked for {story.smokedFor} · Quit for {story.quitFor}</p>
                </div>
                <div className="ml-auto">
                  <div className="px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: story.color }}>
                    ✓ Smoke-free
                  </div>
                </div>
              </div>

              {/* Quote */}
              <div className="relative">
                <div className="absolute -top-2 -left-2 text-6xl text-sage-200 font-display leading-none select-none">"</div>
                <p className="relative z-10 text-sage-700 text-lg leading-relaxed pl-6 italic">
                  {story.quote}
                </p>
              </div>

              {/* Method */}
              <div className="mt-6 pt-6 border-t border-sage-100 flex items-center gap-3">
                <span className="text-xs text-sage-500 uppercase tracking-wide font-medium">Method used:</span>
                <span className="px-3 py-1 rounded-full bg-sage-100 text-sage-700 text-sm font-medium">
                  {story.method}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-16 bg-sage-900 rounded-3xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { val: '48M+', label: 'Ex-smokers in the US' },
            { val: '68%', label: 'Want to quit smoking' },
            { val: '8–10', label: 'Avg attempts before quitting' },
            { val: '2.5×', label: 'Success with support vs alone' },
          ].map(({ val, label }) => (
            <div key={label}>
              <div className="font-display text-3xl font-bold text-white mb-1">{val}</div>
              <div className="text-sage-400 text-sm">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
