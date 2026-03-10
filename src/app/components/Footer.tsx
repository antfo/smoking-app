export default function Footer() {
  return (
    <footer className="bg-sage-900 text-sage-300 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sage-400 to-sage-600 flex items-center justify-center">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3C9 3 6 6 6 10c0 5 4 9 6 11 2-2 6-6 6-11 0-4-3-7-6-7z" fill="white" opacity="0.9"/>
                  <path d="M12 9v6M9 12h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="font-display font-semibold text-white text-lg">
                Breathe<span className="text-sage-400">Free</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              A science-backed guide to quitting smoking. Free tools, real stories, and evidence-based advice to help you quit for good.
            </p>
            <p className="text-xs text-sage-600 mt-4">
              This site is for informational purposes only and does not replace professional medical advice. If you have health concerns, consult a qualified healthcare provider.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Content</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {['Why Quit', 'The 5-Step Plan', 'Craving Toolkit', 'Success Stories', 'Resources & FAQ', 'Smoke-Free Tracker'].map(l => (
                <li key={l}>
                  <a href="#" className="hover:text-sage-200 transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Quick Help</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              {[
                { label: 'I\'m craving right now', href: '#tools' },
                { label: 'Just had a relapse', href: '#plan' },
                { label: 'Find a quitline', href: '#resources' },
                { label: 'Track my progress', href: '#tracker' },
                { label: 'Read success stories', href: '#stories' },
              ].map(l => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-sage-200 transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-sage-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-sage-500">
          <p>© 2025 BreatheFree. Made with care for every quit attempt.</p>
          <p className="text-sage-600">
            Remember: every day smoke-free is a victory 🌱
          </p>
        </div>
      </div>
    </footer>
  )
}
