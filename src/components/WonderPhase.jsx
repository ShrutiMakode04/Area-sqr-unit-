import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration } from '../utils/audio';
import { wonderNarration, wonderDiscoverNarration } from '../utils/narration';

const WONDER_QUESTIONS = [
  {
    question: "Look at this rectangular rug. How much flat space does it cover on the floor?",
    subtext: "When we measure the flat space inside a shape, we call it Area!",
    emoji: "⬛",
    bgEmojis: ["⬛", "📏", "✨", "🔢"],
  },
  {
    question: "The rug is 4 units long and 3 units wide. How many square units cover it?",
    subtext: "Square units help us measure area perfectly!",
    emoji: "🧮",
    bgEmojis: ["🧮", "⬜", "🔢", "💡"],
  }
];

export default function WonderPhase({ onComplete, audioEnabled }) {
  const [page, setPage] = useState(0);
  const wonder = WONDER_QUESTIONS[page];
  const [stage, setStage] = useState(0);
  const [particles, setParticles] = useState([]);
  const narrationRef = useRef(null);

  useEffect(() => {
    const p = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: wonder.bgEmojis[i % wonder.bgEmojis.length],
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 12,
      size: 1.2 + Math.random() * 1.5,
    }));
    setParticles(p);
  }, [wonder]);

  useEffect(() => {
    setStage(0);
    const t1 = setTimeout(() => setStage(1), 300);
    const t2 = setTimeout(() => setStage(2), 1200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [page]);

  useEffect(() => {
    if (stage === 1 && audioEnabled) {
      narrationRef.current = narrate(
        wonderNarration(wonder.question, wonder.subtext),
        true
      );
    }
    return () => {
      narrationRef.current?.cancel();
    };
  }, [stage, wonder.question, wonder.subtext, audioEnabled]);

  const handleDiscover = useCallback(() => {
    if (page === 0) {
      setPage(1);
    } else {
      narrationRef.current?.cancel();
      stopNarration();
      if (audioEnabled) {
        const n = narrate(wonderDiscoverNarration(), true);
        n.promise.then(() => onComplete());
        setTimeout(() => onComplete(), 3000);
      } else {
        setTimeout(() => onComplete(), 600);
      }
    }
  }, [page, onComplete, audioEnabled]);

  return (
    <div className="wonder-phase">
      <div className="wonder-particles">
        {particles.map(p => (
          <span key={p.id} className="wonder-particle" style={{
            left: `${p.x}%`, top: `${p.y}%`,
            animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
            fontSize: `${p.size}rem`,
          }}>{p.emoji}</span>
        ))}
      </div>
      <div className="wonder-content">
        <div className={`wonder-qmark ${stage >= 1 ? 'revealed' : ''}`}>
          <span className="wonder-qmark-icon">?</span>
          <div className="wonder-qmark-glow" />
        </div>
        <div className={`wonder-mascot ${stage >= 1 ? 'visible' : ''}`}>
          <div className="mascot thinking">🤖</div>
          <div className="speech-bubble wonder-bubble">Hmm... I wonder... 🤔</div>
        </div>
        <div className={`wonder-question-card ${stage >= 1 ? 'visible' : ''}`}>
          <div className="wonder-emoji">{wonder.emoji}</div>
          <h2 className="wonder-question-text">{wonder.question}</h2>
          <p className="wonder-subtext">{wonder.subtext}</p>
        </div>
        <button className={`btn btn-wonder ${stage >= 2 ? 'visible' : ''}`} onClick={handleDiscover} id="discover-btn">
          <span className="wonder-btn-sparkle">✨</span>
          {page === 0 ? "Next Question" : "Let's Discover!"}
          <span className="wonder-btn-sparkle">✨</span>
        </button>
      </div>
    </div>
  );
}
