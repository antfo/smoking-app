'use client'
import { useEffect, useRef } from 'react'

const timeline = [
  {
    time: '20 minutes',
    color: 'from-rose-400 to-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    icon: '💓',
    title: 'Heart Rate Normalizes',
    desc: 'Your heart rate and blood pressure drop toward normal levels. The immediate stress of nicotine on your cardiovascular system begins to ease.',
  },
  {
    time: '8 hours',
    color: 'from-orange-400 to-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    icon: '🩸',
    title: 'Carbon Monoxide Halves',
    desc: 'Carbon monoxide levels in your blood drop by 50%. Your blood can now carry significantly more oxygen to organs and muscles.',
  },
  {
    time: '24 hours',
    color: 'from-yellow-400 to-yellow-500',
    bg: 'bg-yellow-50',
    border: 'border-yellow-100',
    icon: '⚡',
    title: 'Heart Attack Risk Drops',
    desc: 'Your risk of having a heart attack already begins to decrease. The most dangerous period for nicotine-related cardiac events starts to pass.',
  },
  {
    time: '48 hours',
    color: 'from-lime-500 to-green-500',
    bg: 'bg-lime-50',
    border: 'border-lime-100',
    icon: '🌸',
    title: 'Senses Reawaken',
    desc: 'Nerve endings begin regenerating. Your sense of smell and taste return — foods taste richer, flowers smell sweeter. A genuinely noticeable change.',
  },
  {
    time: '2 weeks',
    color: 'from-sage-400 to-sage-600',
    bg: 'bg-sage-50',
    border: 'border-sage-100',
    icon: '🏃',
    title: 'Circulation Improves',
    desc: 'Blood circulation improves throughout your body. Walking becomes easier. You\'ll notice you\'re less out of breath climbing stairs or exercising.',
  },
  {
    time: '1 month',
    color: 'from-cyan-400 to-sky-500',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
    icon: '🫁',
    title: 'Cilia Regrow',
    desc: 'Cilia — tiny hairs in your airways — regrow and begin sweeping toxins out. Coughing and shortness of breath reduce significantly.',
  },
  {
    time: '1 year',
    color: 'from-violet-400 to-purple-500',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    icon: '🏆',
    title: 'Heart Disease Risk Halved',
    desc: 'Your risk of coronary heart disease is now half that of a smoker. This is one of the most significant milestones in your health recovery.',
  },
  {
    time: '10 years',
    color: 'from-sage-600 to-sage-800',
    bg: 'bg-sage-50',
    border: 'border-sage-200',
    icon: '🌲',
    title: 'Lung Cancer Risk Halved',
    desc: 'Your risk of lung cancer drops to half that of a current smoker. Risk of mouth, throat, esophagus, bladder, kidney, and pancreatic cancers also decrease.',
  },
]

export default function WhyQuit() {
  const revealRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    )

    revealRefs.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="why" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-sm font-medium mb-4">
            Your body heals itself
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-sage-900 mb-4">
            What happens when you quit
          </h2>
          <p className="text-sage-600 max-w-xl mx-auto text-lg">
            Your body starts recovering within minutes. Here's the remarkable timeline of healing.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-sage-200 to-transparent -translate-x-1/2" />

          <div className="flex flex-col gap-8">
            {timeline.map((item, i) => (
              <div
                key={item.time}
                ref={(el) => { revealRefs.current[i] = el }}
                className={`reveal grid md:grid-cols-2 gap-6 items-center ${i % 2 === 0 ? '' : 'md:[&>*:first-child]:order-2'}`}
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                {/* Card */}
                <div className={`card-hover rounded-2xl p-6 border ${item.bg} ${item.border} relative`}>
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">{item.icon}</div>
                    <div>
                      <h3 className="font-display font-semibold text-xl text-sage-900 mb-1">{item.title}</h3>
                      <p className="text-sage-600 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>

                {/* Time badge */}
                <div className={`flex ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} justify-start`}>
                  <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r ${item.color} text-white font-bold shadow-lg`}>
                    <span className="text-white/70 text-sm">After</span>
                    <span>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
