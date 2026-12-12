import { useState, useEffect, useCallback, useRef } from 'react';
import { narrate, stopNarration, preloadNarration } from '../utils/audio';
import { getStoryNarration } from '../utils/narration';

const STORY_SLIDES = [
  {
    image: '/images/story_square_unit_1783155002486.png',
    title: "Meet the Square Unit",
    text: "This is a Square Unit! It is a special square where every side is exactly 1 unit long. We use these to measure the Area of flat shapes.",
    highlight: '"A perfect square for measuring!"',
    mascotText: "Let's find out how to measure Area! ⬛",
  },
  {
    image: '/images/story_picnic_blanket_1783155147460.png',
    title: "The Picnic Blanket",
    text: "Look at this colorful picnic blanket on the grass. To find its area, we can count the bright square patches it is made of. Every patch is a square unit!",
    highlight: '"Count the patches to find the Area!"',
    mascotText: "Area is the space inside! ✨",
  },
  {
    image: '/images/story_chocolate_bar_1783155190709.png',
    title: "The Giant Chocolate Bar",
    text: "Look at this giant chocolate bar! It is divided into perfect square pieces. Counting the square pieces gives us the total area of the chocolate bar.",
    highlight: '"Square pieces cover the whole shape!"',
    mascotText: "Yummy square units! 🍫",
  },
  {
    image: '/images/story_floor_tiles_1783155243179.png',
    title: "Kitchen Floor Tiles",
    text: "When laying down tiles on a floor, each tile acts like a square unit. Covering the flat space completely without gaps helps us measure the area.",
    highlight: '"No gaps, no overlaps!"',
    mascotText: "Cover the whole floor! 🏗️",
  },
  {
    image: '/images/story_garden_plots_1783155323524.png',
    title: "The Garden Plots",
    text: "Even in a garden! Measuring area is just counting how many square units fit inside a shape. Now you know what Area is and how we measure it!",
    highlight: '"Count rows and columns!"',
    mascotText: "You are an Area Explorer! 🚀",
  }
];

export default function StoryPhase({ onComplete, audioEnabled }) {
  const [slide, setSlide] = useState(0);
  const [anim, setAnim] = useState(false);
  const [textVis, setTextVis] = useState(false);
  const [hlVis, setHlVis] = useState(false);
  const narrationRef = useRef(null);
  const s = STORY_SLIDES[slide];
  const isLast = slide === STORY_SLIDES.length - 1;
  const pct = ((slide + 1) / STORY_SLIDES.length) * 100;

  // Preload audio
  useEffect(() => {
    if (audioEnabled) {
      preloadNarration(getStoryNarration(slide));
      if (slide + 1 < STORY_SLIDES.length) {
        preloadNarration(getStoryNarration(slide + 1));
      }
    }
  }, [slide, audioEnabled]);

  useEffect(() => {
    setTextVis(false); setHlVis(false);
    const t1 = setTimeout(() => setTextVis(true), 100);
    const t2 = setTimeout(() => setHlVis(true), 800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [slide]);

  useEffect(() => {
    if (textVis && audioEnabled) {
      narrationRef.current?.cancel();
      narrationRef.current = narrate(getStoryNarration(slide), true);
    }
    return () => { narrationRef.current?.cancel(); };
  }, [textVis, slide, audioEnabled]);

  const goNext = useCallback(() => {
    if (anim) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { isLast ? onComplete() : setSlide(i => i + 1); setAnim(false); }, 400);
  }, [anim, isLast, onComplete]);

  const goPrev = useCallback(() => {
    if (anim || slide === 0) return;
    narrationRef.current?.cancel();
    stopNarration();
    setAnim(true);
    setTimeout(() => { setSlide(i => i - 1); setAnim(false); }, 400);
  }, [anim, slide]);

  return (
    <div className="story-phase">
      <div className="story-progress">
        <div className="story-progress-bar"><div className="story-progress-fill" style={{ width: `${pct}%` }} /></div>
        <span className="story-progress-label">{slide + 1} / {STORY_SLIDES.length}</span>
      </div>
      <div className={`story-card ${anim ? 'flipping' : ''}`}>
        <div className="story-image-section">
          <img key={s.image} src={s.image} alt={s.title} className="story-image" style={slide === 3 ? { objectFit: 'contain', transform: 'scale(0.85)', transformOrigin: 'center top' } : {}} onError={(e) => { e.target.style.display = 'none'; }} />
          <div className="story-image-overlay" />
        </div>
        <div className="story-text-section">
          <h2 className="story-title">{s.title}</h2>
          <p className={`story-text ${textVis ? 'revealed' : ''}`}>{s.text}</p>
          <div className={`story-highlight ${hlVis ? 'visible' : ''}`}>
            <span>✨</span><span className="story-highlight-text">{s.highlight}</span><span>✨</span>
          </div>
          <div className="story-mascot">
            <div className="mascot" style={{ width: 50, height: 50, fontSize: '1.4rem' }}>🤖</div>
            <div className="speech-bubble" style={{ fontSize: '0.8rem', padding: '8px 14px', maxWidth: 180 }}>{s.mascotText}</div>
          </div>
        </div>
      </div>
      <div className="story-nav">
        <button className="btn btn-outline btn-sm" onClick={goPrev} disabled={slide === 0} style={{ opacity: slide === 0 ? 0.3 : 1 }}>← Back</button>
        <div className="story-dots">
          {STORY_SLIDES.map((_, i) => (<div key={i} className={`story-dot ${i === slide ? 'active' : i < slide ? 'completed' : ''}`} />))}
        </div>
        <button className={`btn ${isLast ? 'btn-green' : 'btn-primary'} btn-sm`} onClick={goNext}>
          {isLast ? "🚀 Let's Explore!" : 'Next →'}
        </button>
      </div>
    </div>
  );
}
