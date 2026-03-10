'use client'
import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    number: '01',
    title: 'Set Your Quit Date',
    icon: '📅',
    color: 'text-sage-500',
    bg: 'bg-sage-50',
    desc: 'Choose a specific date within the next 2 weeks. Not "someday" — a real date. Studies show people who set a quit date are 3x more likely to succeed than those who try to cut back gradually.',
    tips: [
      'Pick a meaningful day (birthday, new month, Monday)',
      'Tell someone you trust about your date',
      'Mark it clearly in your calendar',
      'Remove cigarettes from your environment the night before',
    ],
    cta: 'Pick your date below →',
  },
  {
    number: '02',
    title: 'Know Your Triggers',
    icon: '🎯',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    desc: 'Cravings are triggered by situations, emotions, and habits. Most only last 3–5 minutes. Identifying your personal triggers lets you prepare specific responses.',
    tips: [
      'Morning coffee or tea',
      'After meals or drinking alcohol',
      'Stress at work or arguments',
      'Driving, boredom, or social settings',
    ],
    cta: 'Common triggers & responses →',
  },
  {
    number: '03',
    title: 'Choose Your Method',
    icon: '🧬',
    color: 'text-sky-600',
    bg: 'bg-sky-50',
    desc: 'There is no single "right" way. Combining approaches dramatically increases success rates. Cold turkey works for some; NRT or medication works better for others.',
    tips: [
      'Cold turkey — immediate, no aids',
      'Nicotine Replacement Therapy (patch, gum, lozenge)',
      'Prescription medication (Varenicline/Champix)',
      'Combination therapy (often most effective)',
    ],
    cta: 'Compare methods →',
  },
  {
    number: '04',
    title: 'Build Your Support',
    icon: '🤝',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    desc: 'Quitters with social support are significantly more successful. You don\'t have to do this alone — and you shouldn\'t. Tell people, join a community, consider counseling.',
    tips: [
      'Tell family and friends your quit date',
      'Ask someone to be your accountability partner',
      'Join an online or local cessation group',
      'Consider a quit-smoking helpline (free in most countries)',
    ],
    cta: 'Find support near you →',
  },
  {
    number: '05',
    title: 'Handle Relapses',
    icon: '🔄',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    desc: 'Most people need 8–10 attempts before quitting permanently. A slip is not a failure — it\'s information. What triggered it? What will you do differently? Get back on track immediately.',
    tips: [
      'One cigarette doesn\'t erase your progress',
      'Analyze what triggered the slip without judgment',
      'Reset your quit date — don\'t wait',
      'Adjust your strategy based on what you learned',
    ],
    cta: 'Relapse recovery plan →',
  },
]

export default function ThePlan() {
  const [activeStep, setActiveStep] = useState(0)
  const revealRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible') },
      { threshold: 0.1 }
    )
    if (revealRef.current) observer.observe(revealRef.current)
    return () => observer.disconnect()
  }, [])

  const step = steps[activeStep]

  return (
    <section id="plan" className="py-24 bg-gradient-to-br from-sage-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white border border-sage-200 text-sage-700 text-sm font-medium mb-4">
            Step-by-step guide
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-sage-900 mb-4">
            Your 5-step quit plan
          </h2>
          <p className="text-sage-600 max-w-xl mx-auto text-lg">
            Follow this proven framework that has helped millions quit for good.
          </p>
        </div>

        <div ref={revealRef} className="reveal grid lg:grid-cols-3 gap-8 items-start">
          {/* Step selector */}
          <div className="flex flex-col gap-3">
            {steps.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`text-left rounded-2xl p-4 border transition-all duration-300 group ${
                  activeStep === i
                    ? `${s.bg} border-sage-200 shadow-md`
                    : 'bg-white border-transparent hover:border-sage-100 hover:bg-sage-50/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`text-2xl transition-transform group-hover:scale-110 ${activeStep === i ? 'scale-110' : ''}`}>
                    {s.icon}
                  </span>
                  <div>
                    <div className={`text-xs font-bold uppercase tracking-wider mb-0.5 ${activeStep === i ? s.color : 'text-sage-400'}`}>
                      Step {s.number}
                    </div>
                    <div className={`font-semibold text-sm ${activeStep === i ? 'text-sage-900' : 'text-sage-600'}`}>
                      {s.title}
                    </div>
                  </div>
                  {activeStep === i && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-sage-400" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Step detail */}
          <div className="lg:col-span-2">
            <div
              key={activeStep}
              className={`rounded-3xl p-8 md:p-10 border ${step.bg} border-sage-100 shadow-lg`}
              style={{ animation: 'fadeUp 0.4s ease-out both' }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-5xl">{step.icon}</div>
                <div>
                  <div className={`text-sm font-bold uppercase tracking-wider ${step.color} mb-1`}>
                    Step {step.number}
                  </div>
                  <h3 className="font-display text-2xl md:text-3xl text-sage-900">{step.title}</h3>
                </div>
              </div>

              <p className="text-sage-700 text-lg leading-relaxed mb-8">{step.desc}</p>

              <div className="bg-white/70 rounded-2xl p-6 mb-6">
                <h4 className="font-semibold text-sage-800 mb-3 text-sm uppercase tracking-wide">Key actions:</h4>
                <ul className="flex flex-col gap-2.5">
                  {step.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-3 text-sage-700">
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-sage-100 flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-sage-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-sm">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between">
                <button className={`text-sm font-semibold ${step.color} hover:underline`}>
                  {step.cta}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                    disabled={activeStep === 0}
                    className="w-9 h-9 rounded-full bg-white border border-sage-200 flex items-center justify-center hover:bg-sage-50 disabled:opacity-30 transition-colors"
                  >
                    <svg className="w-4 h-4 text-sage-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                    disabled={activeStep === steps.length - 1}
                    className="w-9 h-9 rounded-full bg-sage-500 flex items-center justify-center hover:bg-sage-600 disabled:opacity-30 transition-colors"
                  >
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
