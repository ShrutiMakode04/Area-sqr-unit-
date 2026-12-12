import React, { useState, useCallback, useEffect, useRef } from 'react';
import { narrate, stopNarration, sounds } from '../utils/audio';
import { celebrate, cheer, say } from '../utils/audio';
import EqualGroupDiagram from './EqualGroupDiagram';
import { simulateStation1Intro, simulateStation2Intro, simulateStation3Intro } from '../utils/narration';

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

const STATIONS = [
  { id: 0, title: 'Build Area', subtitle: 'Concrete Grouping', icon: '⬛' },
  { id: 1, title: 'Spot Area', subtitle: 'Pictorial Recognition', icon: '👁️' },
  { id: 2, title: 'Area Sentence', subtitle: 'Abstract Math', icon: '📝' },
  { id: 3, title: 'Plant the Garden', subtitle: 'Interactive Grid', icon: '🌻' },
  { id: 4, title: 'Paint the Area', subtitle: 'Freestyle Draw', icon: '🎨' },
];

// ═══════════════════════════════════════════════════
// STATION 1: Build Area (Concrete)
// ═══════════════════════════════════════════════════
function Station1({ audioEnabled, onNext }) {
  const [numRows, setNumGroups] = useState(0);
  const [cols, setGroupSize] = useState(0);
  const [rows, setGroups] = useState([]);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const narRef = useRef(null);
  const emoji = '⬛';

  useEffect(() => {
    const ng = randInt(2, 4);
    const gs = randInt(2, 4);
    setNumGroups(ng);
    setGroupSize(gs);
    setGroups(Array(ng).fill(0));
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (audioEnabled && numRows > 0) {
      narRef.current = narrate(simulateStation1Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [numRows, audioEnabled]);

  const handleAddToGroup = (gi) => {
    if (done) return;
    if (rows[gi] >= cols) return;
    sounds.click();
    const newGroups = [...rows];
    newGroups[gi]++;
    setGroups(newGroups);

    // Check if all rows are full
    if (newGroups.every(g => g === cols)) {
      setDone(true);
      sounds.correct();
      narRef.current?.cancel();
    }
  };

  const totalPlaced = rows.reduce((a, b) => a + b, 0);
  const totalNeeded = numRows * cols;

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>⬛ Build Area</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Put <strong style={{ color: 'var(--gold)' }}>{cols}</strong> {emoji} square units in each of the{' '}
        <strong style={{ color: 'var(--coral)' }}>{numRows}</strong> rows. Tap a row to add square units!
      </p>

      {/* Group Circles */}
      <div className="group-circles-area">
        {rows.map((count, gi) => (
          <div key={gi}
               className={`group-circle ${count < cols ? 'highlight' : 'complete'}`}
               onClick={() => handleAddToGroup(gi)}>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
              {Array(count).fill(0).map((_, i) => (
                <span key={i} style={{ fontSize: '1.4rem', animation: 'dotCountUp 0.3s ease' }}>{emoji}</span>
              ))}
            </div>
            <div className="group-circle-counter">{count}/{cols}</div>
          </div>
        ))}
      </div>

      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 16 }}>
        Placed: {totalPlaced} / {totalNeeded}
      </p>

      {done && (
        <div style={{ animation: 'bounceIn 0.5s' }}>
          <div className="group-diagram-label">
            {numRows} rows of {cols} = {totalNeeded} 🎉
          </div>
          <div style={{ margin: '16px 0' }}>
            <EqualGroupDiagram numRows={numRows} cols={cols} objectEmoji={emoji} animated={true} size="small" />
          </div>
          <button className={`btn ${round < 2 ? 'btn-outline' : 'btn-primary'}`} onClick={() => round < 2 ? setRound(r => r + 1) : onNext()}>
            {round < 2 ? 'Try Another →' : 'Next Station →'}
          </button>
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 2: Spot the Area (Pictorial)
// ═══════════════════════════════════════════════════
function Station2({ audioEnabled, onNext }) {
  const [round, setRound] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const narRef = useRef(null);

  // Generate arrangements: one equal, others unequal
  const [arrangements, setArrangements] = useState([]);
  const [correctIdx, setCorrectIdx] = useState(0);

  useEffect(() => {
    const ng = randInt(2, 4);
    const gs = randInt(2, 5);
    // Equal arrangement
    const equalArr = { rows: Array(ng).fill(gs), label: `${ng} × ${gs}`, isEqual: true };
    // Unequal arrangements
    const unequalArrs = [
      { rows: Array.from({ length: ng }, (_, i) => i === 0 ? gs + 1 : gs), label: 'Unequal A', isEqual: false },
      { rows: Array.from({ length: ng }, (_, i) => i === ng - 1 ? gs - 1 : gs), label: 'Unequal B', isEqual: false },
      { rows: [...Array(ng - 1).fill(gs), gs + 2], label: 'Unequal C', isEqual: false },
    ];
    const shuffled = [equalArr, ...unequalArrs.slice(0, 3)].sort(() => Math.random() - 0.5);
    setArrangements(shuffled);
    setCorrectIdx(shuffled.findIndex(a => a.isEqual));
    setAnswered(false);
    setSelectedIdx(null);
  }, [round]);

  useEffect(() => {
    if (audioEnabled && arrangements.length > 0) {
      narRef.current = narrate(simulateStation2Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [arrangements, audioEnabled]);

  const handleSelect = (idx) => {
    if (answered) return;
    setSelectedIdx(idx);
    setAnswered(true);
    if (idx === correctIdx) {
      sounds.correct();
      narRef.current?.cancel();
    } else {
      sounds.wrong();
    }
  };

  const emoji = '⭐';

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>👁️ Spot the Rectangular Area</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 16 }}>
        Which arrangement shows <strong style={{ color: 'var(--gold)' }}>equal rows</strong>? Tap to choose!
      </p>

      <div className="arrangement-grid">
        {arrangements.map((arr, idx) => (
          <div key={idx}
               className={`arrangement-card ${answered && idx === correctIdx ? 'correct-reveal' : ''} ${answered && idx === selectedIdx && idx !== correctIdx ? 'wrong-reveal' : ''} ${selectedIdx === idx && !answered ? 'selected' : ''}`}
               onClick={() => handleSelect(idx)}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
              {arr.rows.map((count, gi) => (
                <div key={gi} style={{ display: 'flex', gap: 4, padding: '4px 8px', background: 'rgba(255,255,255,0.08)', borderRadius: 8 }}>
                  {Array(count).fill(0).map((_, i) => (
                    <span key={i} style={{ fontSize: '1.1rem' }}>{emoji}</span>
                  ))}
                </div>
              ))}
            </div>
            {answered && idx === correctIdx && <div style={{ color: 'var(--green)', fontSize: '0.8rem', marginTop: 8, fontWeight: 700 }}>✅ Rectangle!</div>}
          </div>
        ))}
      </div>

      {answered && (
        <div style={{ marginTop: 20, animation: 'bounceIn 0.5s' }}>
          <button className={`btn ${round < 2 ? 'btn-outline' : 'btn-primary'}`} onClick={() => round < 2 ? setRound(r => r + 1) : onNext()}>
            {round < 2 ? 'Try Another →' : 'Next Station →'}
          </button>
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 3: Area Sentence (Abstract)
// ═══════════════════════════════════════════════════
function Station3({ audioEnabled, onNext }) {
  const [numRows, setNumGroups] = useState(0);
  const [cols, setGroupSize] = useState(0);
  const [inputVal, setInputVal] = useState('');
  const [round, setRound] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [done, setDone] = useState(false);
  const narRef = useRef(null);

  useEffect(() => {
    const ng = randInt(2, 5);
    const gs = randInt(2, 5);
    setNumGroups(ng);
    setGroupSize(gs);
    setInputVal('');
    setShowHint(false);
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (audioEnabled && numRows > 0) {
      narRef.current = narrate(simulateStation3Intro(), true);
    }
    return () => { narRef.current?.cancel(); };
  }, [numRows, audioEnabled]);

  const total = numRows * cols;

  const handleNumClick = (n) => {
    if (done) return;
    const newVal = inputVal + n;
    setInputVal(newVal);
    sounds.click();

    if (parseInt(newVal) === total) {
      setDone(true);
      sounds.correct();
      narRef.current?.cancel();
    } else if (newVal.length >= String(total).length) {
      sounds.wrong();
      setTimeout(() => setInputVal(''), 500);
    }
  };

  const handleComplete = () => { narRef.current?.cancel(); onNext(); };

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>📝 Area Sentence</h2></div>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24 }}>
        Fill in the blank! Use the number pad.
      </p>

      <div className="sentence-row">
        <span className="given-value">{numRows}</span>
        <span className="sentence-label">rows of</span>
        <span className="given-value">{cols}</span>
        <span className="sentence-equals">=</span>
        <div className={`blank-input ${done ? 'correct' : inputVal ? 'filled' : ''}`}>
          {inputVal || (done ? total : '?')}
        </div>
      </div>

      <button className="btn btn-sm btn-outline" onClick={() => setShowHint(!showHint)} style={{ marginBottom: 24 }}>
        {showHint ? 'Hide Hint' : 'Show Hint ⬛'}
      </button>

      {showHint && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24, animation: 'slideUp 0.3s' }}>
          <EqualGroupDiagram numRows={numRows} cols={cols} missingSlot="total" objectEmoji="⬛" animated={true} size="small" />
        </div>
      )}

      {/* Number Pad */}
      {!done && (
        <div className="number-pad">
          {[1,2,3,4,5,6,7,8,9,0].map(n => (
            <button key={n} className="num-pad-btn" onClick={() => handleNumClick(String(n))}>
              {n}
            </button>
          ))}
          <button className="num-pad-btn" onClick={() => setInputVal('')} style={{ gridColumn: 'span 2' }}>Clear</button>
        </div>
      )}

      {done && (
        <div style={{ marginTop: 24, animation: 'bounceIn 0.5s' }}>
          {round < 2 ? (
            <button className="btn btn-outline" onClick={() => setRound(r => r + 1)}>Try Another →</button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={handleComplete}>Next Station →</button>
          )}
        </div>
      )}

      <div style={{ marginTop: 24, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 4: Sort the Areas (Drag & Drop Ordering)
// ═══════════════════════════════════════════════════
function Station4({ audioEnabled, onNext }) {
  const [shapes, setShapes] = useState([]);
  const [slots, setSlots] = useState([null, null, null]);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const [draggedItem, setDraggedItem] = useState(null);
  const narRef = useRef(null);

  useEffect(() => {
    const generated = [];
    while (generated.length < 3) {
      const w = randInt(2, 4);
      const h = randInt(2, 5);
      const area = w * h;
      if (!generated.some(g => g.area === area)) {
        generated.push({ id: generated.length, w, h, area });
      }
    }
    // Sort to determine correct order
    generated.sort((a, b) => a.area - b.area);
    generated.forEach((g, i) => g.correctIndex = i);
    
    // Shuffle available shapes
    setShapes([...generated].sort(() => Math.random() - 0.5));
    setSlots([null, null, null]);
    setDone(false);
  }, [round]);

  const handleDragStart = (e, item) => {
    setDraggedItem(item);
    e.dataTransfer.setData('text/plain', item.id);
  };
  const handleDragEnd = () => setDraggedItem(null);
  const handleDragOver = (e) => e.preventDefault();

  const handleDrop = (e, slotIndex) => {
    e.preventDefault();
    if (done || slots[slotIndex] !== null) return;
    
    sounds.click();
    const newSlots = [...slots];
    newSlots[slotIndex] = draggedItem;
    setSlots(newSlots);
    setShapes(shapes.filter(s => s.id !== draggedItem.id));

    if (newSlots.every(s => s !== null)) {
      const isCorrect = newSlots.every((s, i) => s.correctIndex === i);
      if (isCorrect) {
        setDone(true);
        sounds.correct();
      } else {
        sounds.wrong();
        setTimeout(() => {
          setShapes([...newSlots].sort(() => Math.random() - 0.5));
          setSlots([null, null, null]);
        }, 1000);
      }
    }
  };

  const renderShape = (s) => (
    <div style={{
      display: 'grid', gridTemplateColumns: `repeat(${s.w}, 25px)`, gap: '2px', padding: '4px',
      background: 'rgba(255,255,255,0.1)', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.3)'
    }}>
      {Array(s.area).fill(0).map((_, i) => (
        <div key={i} style={{ width: '25px', height: '25px', background: 'var(--blue-bright)', borderRadius: '4px' }} />
      ))}
    </div>
  );

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>📊 Sort the Areas</h2></div>
      <p style={{ color: 'var(--text-secondary)', margin: '0 auto 16px', maxWidth: 450 }}>
        Drag the shapes into the boxes to order them from <strong>Smallest Area</strong> to <strong>Largest Area</strong>!
      </p>

      {/* Available Shapes */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', margin: '20px 0', minHeight: '120px', alignItems: 'center' }}>
        {shapes.map(s => (
          <div key={s.id} draggable onDragStart={(e) => handleDragStart(e, s)} onDragEnd={handleDragEnd}
               style={{ cursor: 'grab', animation: draggedItem?.id === s.id ? 'pulse 0.5s infinite' : 'none' }}>
            {renderShape(s)}
          </div>
        ))}
      </div>

      {/* Drop Slots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', margin: '30px 0' }}>
        {['Smallest', 'Medium', 'Largest'].map((label, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ color: 'var(--gold)', fontWeight: 'bold', fontSize: '1.2rem' }}>{label}</div>
            <div onDragOver={handleDragOver} onDrop={(e) => handleDrop(e, i)}
                 style={{
                   width: '140px', height: '140px', border: '2px dashed rgba(255,255,255,0.4)', borderRadius: '12px',
                   display: 'flex', alignItems: 'center', justifyContent: 'center', background: slots[i] ? 'rgba(255,255,255,0.05)' : 'transparent',
                   transition: 'all 0.3s ease'
                 }}>
              {slots[i] ? renderShape(slots[i]) : <span style={{ opacity: 0.3 }}>Drop Here</span>}
            </div>
            {done && slots[i] && (
              <div style={{ color: 'var(--green-light)', fontWeight: 'bold' }}>Area: {slots[i].area}</div>
            )}
          </div>
        ))}
      </div>

      {done && (
        <div style={{ animation: 'bounceIn 0.5s' }}>
          <div className="group-diagram-label" style={{ marginBottom: 16 }}>Sorted Perfectly! 🎉</div>
          {round < 2 ? (
            <button className="btn btn-outline" onClick={() => setRound(r => r + 1)}>Try Another →</button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => { narRef.current?.cancel(); onNext(); }}>Next Station →</button>
          )}
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// STATION 5: Grid Builder (Sliders)
// ═══════════════════════════════════════════════════
function Station5({ audioEnabled, onComplete }) {
  const [targetArea, setTargetArea] = useState(0);
  const [w, setW] = useState(1);
  const [h, setH] = useState(1);
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  const narRef = useRef(null);
  
  useEffect(() => {
    const tgts = [12, 16, 20, 24];
    setTargetArea(tgts[randInt(0, tgts.length - 1)]);
    setW(2);
    setH(2);
    setDone(false);
  }, [round]);

  useEffect(() => {
    if (w * h === targetArea && !done) {
      setDone(true);
      sounds.correct();
    }
  }, [w, h, targetArea, done]);

  const handleSliderChange = (setter, val) => {
    if (done) return;
    sounds.click();
    setter(Number(val));
  };

  const currentArea = w * h;

  return (
    <div style={{ textAlign: 'center' }}>
      <div className="station-header"><h2>🏗️ Grid Builder</h2></div>
      <p style={{ color: 'var(--text-secondary)', margin: '0 auto 16px', maxWidth: 450 }}>
        Adjust the sliders to build a rectangle with an Area of exactly <strong style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>{targetArea}</strong> square units!
      </p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--coral)' }}>Width: {w}</label>
          <input type="range" min="2" max="6" value={w} onChange={(e) => handleSliderChange(setW, e.target.value)} disabled={done} style={{ cursor: done ? 'default' : 'pointer' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--green-light)' }}>Rows: {h}</label>
          <input type="range" min="2" max="6" value={h} onChange={(e) => handleSliderChange(setH, e.target.value)} disabled={done} style={{ cursor: done ? 'default' : 'pointer' }} />
        </div>
      </div>

      <div style={{ 
        display: 'grid', gridTemplateColumns: `repeat(${w}, 40px)`, gap: '2px', justifyContent: 'center', margin: '20px 0',
        padding: '10px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'inline-grid'
      }}>
        {Array(w * h).fill(0).map((_, i) => (
          <div key={i} style={{ width: '40px', height: '40px', border: '1px solid rgba(255,193,7,0.4)', borderRadius: '4px', background: done ? 'rgba(76,175,80,0.4)' : 'rgba(255,193,7,0.2)', transition: 'background 0.3s ease' }} />
        ))}
      </div>

      <div style={{ 
        display: 'block', padding: '8px 24px', borderRadius: '20px', margin: '0 auto 20px', width: 'fit-content',
        background: done ? 'var(--green)' : 'rgba(255,255,255,0.1)', fontWeight: 'bold', fontSize: '1.2rem', transition: 'all 0.3s ease'
      }}>
        Current Area: {currentArea} / {targetArea}
      </div>

      {done && (
        <div style={{ animation: 'bounceIn 0.5s' }}>
          <div className="group-diagram-label" style={{ marginBottom: 16 }}>You are an Area Master! 🎉</div>
          {round < 2 ? (
            <button className="btn btn-outline" onClick={() => setRound(r => r + 1)}>Try Another →</button>
          ) : (
            <button className="btn btn-primary btn-lg" onClick={() => { narRef.current?.cancel(); stopNarration(); onComplete(); }}>🎉 Complete Simulation!</button>
          )}
        </div>
      )}
      <div style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>Round {Math.min(round + 1, 3)} / 3</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════
// Main SimulatePhase
// ═══════════════════════════════════════════════════
export default function SimulatePhase({ onComplete, audioEnabled }) {
  const [station, setStation] = useState(0);
  const nextStation = useCallback(() => { if (station < 4) setStation(s => s + 1); }, [station]);

  return (
    <div className="simulate-phase">
      <div className="simulate-header">
        <h3 className="simulate-label">🧪 Simulate</h3>
        <p className="simulate-sublabel">Explore and discover — no wrong answers!</p>
      </div>
      <div className="progress-dots">
        {STATIONS.map((s, i) => (
          <div key={i} className="simulate-dot-wrapper">
            <div className={`progress-dot ${i === station ? 'active' : i < station ? 'completed' : ''}`} />
            <span className="simulate-dot-label">{s.icon}</span>
          </div>
        ))}
      </div>
      <div className="glass-card" style={{ maxWidth: 800, width: '100%', animation: 'slideUp 0.4s ease' }}>
        {station === 0 && <Station1 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 1 && <Station2 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 2 && <Station3 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 3 && <Station4 audioEnabled={audioEnabled} onNext={nextStation} />}
        {station === 4 && <Station5 audioEnabled={audioEnabled} onComplete={onComplete} />}
      </div>
    </div>
  );
}
