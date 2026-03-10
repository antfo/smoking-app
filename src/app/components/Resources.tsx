'use client'
import { useState } from 'react'

const faqs = [
  {
    q: 'How long do nicotine withdrawal symptoms last?',
    a: 'Physical withdrawal symptoms typically peak at 2–3 days after quitting and largely resolve within 2–4 weeks. The most intense cravings are usually in the first week. Psychological cravings (triggered by habits and situations) can persist for months but become less frequent and intense over time.',
  },
  {
    q: 'Is nicotine replacement therapy (NRT) safe?',
    a: 'Yes. NRT is significantly safer than smoking. It delivers nicotine without the thousands of toxic chemicals in cigarette smoke. Options include patches, gum, lozenges, inhalers, and nasal sprays. NRT roughly doubles your chances of quitting successfully compared to willpower alone.',
  },
  {
    q: 'I\'ve tried quitting before and failed. Should I try again?',
    a: 'Absolutely. Most people who quit permanently needed multiple attempts first. Each attempt provides valuable information about your triggers and what doesn\'t work for you. Research shows that persistence significantly increases long-term success rates. Reframing "failed attempts" as learning experiences is both psychologically accurate and helpful.',
  },
  {
    q: 'Will I gain weight when I quit?',
    a: 'Some people gain a modest amount of weight (average 4–10 lbs) due to metabolic changes and using food as a substitute. This is manageable with mindful eating and increased physical activity. Importantly, the weight gain associated with quitting is far less dangerous than continuing to smoke.',
  },
  {
    q: 'Can I use e-cigarettes to quit smoking?',
    a: 'E-cigarettes are not FDA-approved cessation aids, but some evidence suggests they may help some people reduce or quit smoking. However, they are not risk-free and can perpetuate nicotine dependency. If you use them as a bridge, the goal should be to eventually quit vaping too. Discuss this approach with your healthcare provider.',
  },
  {
    q: 'What medications are available to help quit?',
    a: 'Two prescription medications have strong evidence for helping quit smoking: Varenicline (Champix/Chantix), which reduces cravings and the pleasure from smoking, and Bupropion (Zyban/Wellbutrin), an antidepressant that also reduces cravings. Both approximately double quit rates. Consult your doctor to see if either is appropriate for you.',
  },
]

const resources = [
  {
    category: 'Helplines',
    icon: '📞',
    color: 'bg-rose-50 border-rose-100 text-rose-700',
    items: [
      { name: 'Smokefree.gov Helpline', detail: '1-800-QUIT-NOW (USA)', url: 'https://smokefree.gov' },
      { name: 'NHS Stop Smoking', detail: 'Free UK support service', url: 'https://nhs.uk/quit-smoking' },
      { name: 'Nicotine Anonymous', detail: '12-step program worldwide', url: 'https://nicotine-anonymous.org' },
    ],
  },
  {
    category: 'Apps',
    icon: '📱',
    color: 'bg-sky-50 border-sky-100 text-sky-700',
    items: [
      { name: 'Smoke Free', detail: 'Tracker + health stats', url: '#' },
      { name: 'QuitNow!', detail: 'Community + achievements', url: '#' },
      { name: 'Craving To Quit', detail: 'Mindfulness-based program', url: '#' },
    ],
  },
  {
    category: 'Medical Support',
    icon: '🏥',
    color: 'bg-violet-50 border-violet-100 text-violet-700',
    items: [
      { name: 'Talk to your GP/PCP', detail: 'Free cessation support often covered', url: '#' },
      { name: 'Behavioral counseling', detail: 'Proven to double quit rates', url: '#' },
      { name: 'Prescription NRT', detail: 'Stronger doses available via Rx', url: '#' },
    ],
  },
]

export default function Resources() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  return (
    <section id="resources" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Resources */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-sm font-medium mb-4">
            You don't have to do this alone
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-sage-900 mb-4">
            Resources & support
          </h2>
          <p className="text-sage-600 max-w-xl mx-auto text-lg">
            Free help is available in most countries. Using it more than doubles your chances of success.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {resources.map(r => (
            <div key={r.category} className={`rounded-2xl border p-6 ${r.color}`}>
              <div className="flex items-center gap-2 mb-5">
                <span className="text-2xl">{r.icon}</span>
                <h3 className="font-display font-semibold text-lg text-sage-900">{r.category}</h3>
              </div>
              <div className="flex flex-col gap-3">
                {r.items.map(item => (
                  <a
                    key={item.name}
                    href={item.url}
                    className="block bg-white/70 rounded-xl p-3.5 hover:bg-white transition-all group border border-white/50"
                  >
                    <div className="font-semibold text-sage-800 text-sm group-hover:text-sage-600 flex items-center justify-between">
                      {item.name}
                      <svg className="w-3.5 h-3.5 text-sage-400 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </div>
                    <div className="text-xs text-sage-500 mt-0.5">{item.detail}</div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="font-display text-3xl text-sage-900 text-center mb-10">
            Frequently asked questions
          </h3>

          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  openFaq === i ? 'bg-sage-50 border-sage-200 shadow-sm' : 'bg-white border-sage-100 hover:border-sage-200'
                }`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sage-800">{faq.q}</span>
                  <span className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center border transition-all ${
                    openFaq === i
                      ? 'bg-sage-500 border-sage-500 text-white rotate-45'
                      : 'bg-white border-sage-200 text-sage-600'
                  }`}>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m-8-8h16" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div
                    className="px-6 pb-5 text-sage-600 leading-relaxed"
                    style={{ animation: 'fadeUp 0.25s ease-out both' }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
