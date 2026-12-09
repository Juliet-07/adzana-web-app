import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'
import { prefersReducedMotion } from '../lib/dom'

const order = ['digital', 'training', 'research']
const steps = [
  {
    k: 'digital',
    tone: 't-digital',
    title: 'Digital solutions',
    text: 'We build tools that help healthcare systems run smoothly and use information well.',
  },
  {
    k: 'training',
    tone: 't-training',
    title: 'Professional training',
    text: 'We equip health professionals to use those tools and strengthen their practice.',
  },
  {
    k: 'research',
    tone: 't-research',
    title: 'Research',
    text: 'We study what works, and what we learn flows back into better solutions and training.',
  },
]

/** The Adzana loop: digital solutions -> training -> research -> back again. Auto-cycles; pauses on hover/focus. */
export default function LoopSection() {
  const [active, setActive] = useState('digital')
  const [hold, setHold] = useState(false)
  const reduce = useRef(prefersReducedMotion()).current

  useEffect(() => {
    if (reduce || hold) return
    const id = setInterval(() => setActive((k) => order[(order.indexOf(k) + 1) % order.length]), 4200)
    return () => clearInterval(id)
  }, [hold, reduce])

  return (
    <section
      className="section band dark"
      aria-labelledby="loop-h"
      id="loopSection"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <div
        className="aurora"
        aria-hidden="true"
        style={{ '--a1': 'var(--violet-600)', '--a2': 'var(--blue-500)', '--a3': 'var(--coral-500)', '--a4': 'var(--mint-500)' }}
      >
        <i></i>
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="wrap loop-grid">
        <div>
          <h2 id="loop-h">A loop that keeps strengthening systems.</h2>
          <p className="lead" style={{ marginTop: '20px' }}>
            We build digital solutions and train the people who use them. Research shows what works. What we learn makes the next solution
            and the next course better, and the cycle begins again.
          </p>
          <div className="loop-steps" id="loopSteps">
            {steps.map((st) => (
              <button
                key={st.k}
                className="loop-step"
                aria-pressed={active === st.k}
                onClick={() => setActive(st.k)}
                onMouseEnter={() => setActive(st.k)}
              >
                <span className={`tile ${st.tone}`}>
                  <Icon name={st.k} />
                </span>
                <span>
                  <b>{st.title}</b>
                  <span>{st.text}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="loop-fig" id="loopFig" data-active={active}>
          <svg
            viewBox="0 0 520 480"
            role="img"
            aria-label="Diagram of a loop: digital solutions support professional training, which supports research, which feeds back into better digital solutions."
          >
            <defs>
              <linearGradient id="lg1" gradientUnits="userSpaceOnUse" x1="260" y1="94" x2="412" y2="358">
                <stop offset="0" stopColor="#71B7FF" />
                <stop offset="1" stopColor="#8F72FF" />
              </linearGradient>
              <linearGradient id="lg2" gradientUnits="userSpaceOnUse" x1="412" y1="358" x2="108" y2="358">
                <stop offset="0" stopColor="#8F72FF" />
                <stop offset=".5" stopColor="#F5475B" />
                <stop offset="1" stopColor="#47D7A3" />
              </linearGradient>
              <linearGradient id="lg3" gradientUnits="userSpaceOnUse" x1="108" y1="358" x2="260" y2="94">
                <stop offset="0" stopColor="#47D7A3" />
                <stop offset="1" stopColor="#71B7FF" />
              </linearGradient>
              <radialGradient id="lcore" cx=".5" cy=".5" r=".5">
                <stop offset="0" stopColor="#2A3A8A" stopOpacity=".55" />
                <stop offset="1" stopColor="#2A3A8A" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="260" cy="270" r="176" fill="none" stroke="rgba(255,255,255,.08)" strokeDasharray="2 9" />
            <circle cx="260" cy="270" r="120" fill="url(#lcore)" />
            <path className="glow" d="M260 94A176 176 0 0 1 412.4 358" stroke="url(#lg1)" />
            <path className="glow" d="M412.4 358A176 176 0 0 1 107.6 358" stroke="url(#lg2)" />
            <path className="glow" d="M107.6 358A176 176 0 0 1 260 94" stroke="url(#lg3)" />
            <path className="arc a1" d="M260 94A176 176 0 0 1 412.4 358" stroke="url(#lg1)" />
            <path className="arc a2" d="M412.4 358A176 176 0 0 1 107.6 358" stroke="url(#lg2)" />
            <path className="arc a3" d="M107.6 358A176 176 0 0 1 260 94" stroke="url(#lg3)" />
            <path id="loopPath" d="M260 94A176 176 0 0 1 412.4 358A176 176 0 0 1 107.6 358A176 176 0 0 1 260 94" fill="none" />
            {!reduce && (
              <>
                <g className="pulse-dot">
                  <circle r="13" fill="#fff" opacity=".22">
                    <animateMotion dur="10s" repeatCount="indefinite">
                      <mpath href="#loopPath" />
                    </animateMotion>
                  </circle>
                  <circle r="5" fill="#fff">
                    <animateMotion dur="10s" repeatCount="indefinite">
                      <mpath href="#loopPath" />
                    </animateMotion>
                  </circle>
                </g>
                <g className="pulse-dot">
                  <circle r="4" fill="#fff" opacity=".8">
                    <animateMotion dur="10s" begin="-5s" repeatCount="indefinite">
                      <mpath href="#loopPath" />
                    </animateMotion>
                  </circle>
                </g>
              </>
            )}

            <use href="#adzana-mark" x="236" y="224" width="48" height="50" style={{ color: '#71B7FF' }} />
            <text
              x="260"
              y="306"
              textAnchor="middle"
              fill="#fff"
              fontSize="15"
              fontWeight="600"
              fontFamily="Sora Variable,Sora Variable,Sora,sans-serif"
              letterSpacing="-.2"
            >
              Systems that learn
            </text>

            <g transform="translate(260 94)">
              <g className="node n-digital" data-k="digital" onMouseEnter={() => setActive('digital')}>
                <circle r="40" fill="#0E1A42" stroke="url(#lg1)" strokeWidth="3" />
                <use href="#i-digital" x="-15" y="-15" width="30" height="30" />
              </g>
            </g>
            <g transform="translate(412.4 358)">
              <g className="node n-training" data-k="training" onMouseEnter={() => setActive('training')}>
                <circle r="40" fill="#0E1A42" stroke="url(#lg2)" strokeWidth="3" />
                <use href="#i-training" x="-15" y="-15" width="30" height="30" />
              </g>
            </g>
            <g transform="translate(107.6 358)">
              <g className="node n-research" data-k="research" onMouseEnter={() => setActive('research')}>
                <circle r="40" fill="#0E1A42" stroke="url(#lg3)" strokeWidth="3" />
                <use href="#i-research" x="-15" y="-15" width="30" height="30" />
              </g>
            </g>
          </svg>
          <span className="loop-lbl l-digital">Digital solutions</span>
          <span className="loop-lbl l-training">Professional training</span>
          <span className="loop-lbl l-research">Research</span>
        </div>
      </div>
    </section>
  )
}
