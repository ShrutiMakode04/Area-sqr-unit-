import { useEffect, useRef, useState } from 'react';
import { narrate, stopNarration } from '../utils/audio';
import { introNarration } from '../utils/narration';

const JOURNEY_PHASES = [
  { icon: '🔍', label: 'Wonder', desc: 'An area mystery!' },
  { icon: '📖', label: 'Story', desc: 'See area in action' },
  { icon: '🧪', label: 'Simulate', desc: 'Build area' },
  { icon: '🎮', label: 'Play', desc: 'Gamified challenges' },
  { icon: '📓', label: 'Reflect', desc: 'What did you learn?' },
];

export default function IntroScreen({ onStart, audioEnabled, onToggleAudio }) {
  const [startedLearning, setStartedLearning] = useState(false);
  const narrationRef = useRef(null);

  useEffect(() => {
    if (startedLearning && audioEnabled) {
      const timer = setTimeout(() => {
        narrationRef.current = narrate(introNarration(), true);
      }, 200);
      return () => {
        clearTimeout(timer);
        narrationRef.current?.cancel();
        stopNarration();
      };
    }
  }, [startedLearning, audioEnabled]);

  const handleStartClick = () => {
    if (!startedLearning) {
      setStartedLearning(true);
    } else {
      narrationRef.current?.cancel();
      stopNarration();
      onStart();
    }
  };

  return (
    <div className="intro-screen">
      {/* Curriculum badge */}
      <div className="intro-badge">
        ✨  · Grade 3 Geometry
      </div>

      {/* Title */}
      <h1 className="intro-title">
        <span style={{ color: 'var(--gold)' }}>Area</span>{' '}—{' '}
        <span style={{ color: 'var(--coral)' }}>using Square Units</span>
      </h1>

      {/* Mascot */}
      <div className="mascot-container">
        <div className="mascot">🤖</div>
        <div className="speech-bubble">
          Let's explore area! 🍓
        </div>
      </div>

      {/* Description */}
      <p className="intro-desc" style={{ fontSize: '1.4rem', color: 'white', lineHeight: '1.8' }}>
        <strong style={{ color: 'var(--gold)' }}>Welcome to the world of flat shapes!</strong><br/>
        Let's discover how much space they cover by counting magical square tiles.
      </p>

      {/* Journey map */}
      <div className="intro-journey-map">
        <h3 className="intro-journey-title">Your Learning Journey</h3>
        <div className="intro-journey-steps">
          {JOURNEY_PHASES.map((p, i) => (
            <div key={i} className="intro-journey-step">
              <div className="intro-journey-icon">{p.icon}</div>
              <div className="intro-journey-info">
                <div className="intro-journey-label">{p.label}</div>
                <div className="intro-journey-desc">{p.desc}</div>
              </div>
              {i < JOURNEY_PHASES.length - 1 && <div className="intro-journey-arrow">→</div>}
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <button className="btn btn-primary btn-lg intro-start-btn" onClick={handleStartClick} id="start-journey-btn" style={{ transform: !startedLearning ? 'scale(1.1)' : 'scale(1)', transition: 'all 0.3s ease' }}>
        {!startedLearning ? "📚 Start Learning" : "🚀 Begin Your Journey!"}
      </button>

      {/* Feature cards */}
      <div className="feature-cards">
        <div className="feature-card">
          <div className="feature-card-icon">🎯</div>
          <div className="feature-card-label">100 Challenges</div>
        </div>
        <div className="feature-card">
          <div className="feature-card-icon">🍓</div>
          <div className="feature-card-label">Area using Square Unit</div>
        </div>
        <div className="feature-card">
          <div className="feature-card-icon">✨</div>
          <div className="feature-card-label">Badges & XP</div>
        </div>
      </div>
    </div>
  );
}
