# Technical Requirements Document (TRD)

## Area Explorers — Measuring Space with Square Units | Grade 3 Math (Geometry & Measurement)

**Intellia SG | Global Primary Mathematics Curriculum Alignment**

| | |
|---|---|
| **Document Type** | TRD |
| **Companion Document** | `area-square-units-grade3-prd.md` |
| **Version** | 1.0 |
| **Date** | July 2026 |

---

## 1. Technical Overview

This document specifies the architecture, component design, state management, procedural question-generation engine, simulation logic, gamification implementation, audio pipeline, and quality standards for the **"Area Explorers — Measuring Space with Square Units"** interactive lesson module within Intellia SG's Grade 3 Math program.

The module is a **React 18 application (Vite)**, structured to mirror the verified reference repository `https://github.com/dsamyak/equal` (itself styled to match `https://numberbound.vercel.app/`), and visually identical in structure to `https://equal-tau.vercel.app/`. It will be embedded at:

```
https://intelliasg.com/courses/grade-3-math/lessons/area-square-units/
```

Audio narration uses ElevenLabs exclusively (no browser Web Speech API fallback), using the verified voice/model configuration from the reference TRD.

**Key architectural difference from the reference lesson:** the reference module used a **static 100-question bank**, shuffled per session. This module instead uses **10 parameterised question generator functions** that produce freshly randomised instances (new numbers, names, object skins, and MCQ distractor positions) every session — directly implementing the "every question should be random" requirement. See §5 and §9.

---

## 2. Technology Stack

Verified against the reference repo's actual `package.json` (not assumed) to keep this document grounded in what really ships:

| Layer | Technology | Rationale |
|---|---|---|
| UI Framework | React 18.3.1 (JSX, Vite) | Matches verified `dsamyak/equal` dependency versions exactly |
| Build Tool | Vite ^6.0.0 | Matches repo (`vite.config.js` present) |
| State Management | `useState` + `useReducer` | Sufficient for single-module complexity; matches reference pattern |
| Styling | Hand-authored CSS / CSS Modules | Verified: the reference `package.json` has **no Tailwind dependency** — styling is plain CSS, not a utility framework. This TRD follows that verified ground truth rather than assuming Tailwind. |
| Icons | `lucide-react` ^1.16.0 | Verified dependency in reference repo |
| Animation | CSS keyframes + transitions | No external animation library |
| SVG Diagrams | Inline SVG (React) | For the Area Grid Diagram component |
| Persistence | `localStorage` | Session state; no backend needed for v1.0 |
| Audio (Primary) | ElevenLabs API | Premium, consistent voice (Alice) |
| Audio (Playback) | HTML5 Audio API (`new Audio()`) | Browser-native |
| Math | Vanilla JS | No library required |
| Env handling | `dotenv` ^16.4.5 | Verified dev dependency, for `VITE_ELEVENLABS_API_KEY` |
| Type hints | `@types/react`, `@types/react-dom` | Verified dev dependencies (JSDoc-style hinting, not full TS) |

---

## 3. Project Structure (mirrors the verified `dsamyak/equal` repo layout)

```
area-square-units/
├── public/
│   ├── assets/
│   │   ├── audio/                         # Pre-generated .mp3 (ElevenLabs)
│   │   │   ├── audio_sarah_found_an_old_wooden_deck_0.mp3
│   │   │   ├── audio_lets_find_out_what_area_really_means_1.mp3
│   │   │   ├── audio_each_one_is_a_unit_square_2.mp3
│   │   │   ├── audio_drag_the_tiles_to_cover_the_floor_3.mp3
│   │   │   ├── audio_amazing_thats_exactly_the_right_area_4.mp3
│   │   │   └── ...  (naming convention verified from reference repo:
│   │   │            audio_<slugified_text_snippet>_<index>.mp3)
│   │   └── images/
│   │       ├── mascot-idle.svg
│   │       ├── mascot-happy.svg
│   │       ├── mascot-thinking.svg
│   │       ├── mascot-celebrate.svg
│   │       └── world-map-bg.svg
├── src/
│   ├── main.jsx                            # React entry point
│   ├── App.jsx                             # Root component, global state (useReducer)
│   ├── App.css                             # Global styles (mirrors equal-tau.vercel.app CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx
│   │   ├── ProgressMap.jsx                 # 5-phase dot tracker (top bar)
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx
│   │   │   ├── StoryPhase.jsx              # 7 panels, "The Great Clubhouse Build"
│   │   │   ├── SimulatePhase.jsx           # Station wrapper (4 stations)
│   │   │   ├── PlayPhase.jsx               # IntelliPlay™ quiz engine
│   │   │   └── ReflectPhase.jsx
│   │   ├── simulations/
│   │   │   ├── TileFloorStation.jsx        # Station A (Concrete)
│   │   │   ├── GridDetectiveStation.jsx    # Station B (Pictorial)
│   │   │   ├── FormulaFactoryStation.jsx   # Station C (Abstract)
│   │   │   └── ShapeSplitterStation.jsx    # Station D (Applied/Composite)
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx        # Polymorphic dispatcher
│   │   │   ├── CountSquaresQ.jsx           # Q1
│   │   │   ├── PictureAreaQ.jsx            # Q2
│   │   │   ├── FillAreaQ.jsx               # Q3
│   │   │   ├── FillMissingSideQ.jsx        # Q4
│   │   │   ├── TrueFalseTileQ.jsx          # Q5
│   │   │   ├── WordProbAreaQ.jsx           # Q6
│   │   │   ├── WordProbCompositeQ.jsx      # Q7
│   │   │   ├── SameAreaMatchQ.jsx          # Q8
│   │   │   ├── CompareAreaQ.jsx            # Q9
│   │   │   ├── MultiplyAreaLinkQ.jsx       # Q10
│   │   │   └── HintOverlay.jsx
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx
│   │   │   ├── StarRating.jsx
│   │   │   ├── BadgePanel.jsx
│   │   │   ├── StreakCounter.jsx
│   │   │   └── WorldMap.jsx
│   │   └── shared/
│   │       ├── Mascot.jsx
│   │       ├── AreaGridDiagram.jsx         # Reusable SVG grid (equiv. of EqualGroupDiagram)
│   │       ├── TilePool.jsx
│   │       ├── GridCell.jsx
│   │       ├── NumberPad.jsx
│   │       └── FeedbackOverlay.jsx
│   ├── data/
│   │   ├── questionGenerators.js           # 10 generator functions (replaces static bank)
│   │   ├── nameObjectPools.js              # Global names/objects/unit pools
│   │   └── storyContent.js                 # 7-panel story data
│   ├── hooks/
│   │   ├── useAudio.js
│   │   ├── useGameState.js
│   │   └── useLocalStorage.js
│   └── utils/
│       ├── audioMap.js                     # AUTO-GENERATED: text → .mp3 path map
│       ├── shuffle.js                      # Fisher-Yates
│       ├── sessionBuilder.js               # generateSession() + assignWorlds()
│       ├── distractors.js                  # Misconception-aware distractor generation
│       ├── scoring.js                      # XP + star calculation
│       └── badgeEngine.js                  # Badge unlock condition logic
├── scripts/
│   ├── generate_audio.js                   # Offline ElevenLabs pre-generation (phase narration only)
│   └── clean_audio.js
├── api/
│   └── elevenlabs.js                       # ElevenLabs proxy (server-side key option)
├── index.html
├── package.json
├── vite.config.js
└── .gitignore
```

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx` — `useReducer`)

```js
const initialState = {
  // Navigation
  phase: 'intro',            // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0,              // 0–6 (7 story panels)
  currentSimStation: 0,       // 0=TileFloor,1=GridDetective,2=FormulaFactory,3=ShapeSplitter
  simStationsComplete: [false, false, false, false],
  simRound: 0,                // Round index within current station

  // Play / Challenge phase
  questionSet: [],            // 100 procedurally-generated Question objects (see §5)
  currentQuestion: 0,         // 0–99
  currentWorld: 0,            // 0–9 (10 worlds)
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,            // Attempts on current question (max 3)

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],                 // Array of unlocked badge IDs
  stationBPerfect: false,     // Tracked for "Grid Detective" badge
  compositeCorrectCount: 0,   // Tracked for "Shape Splitter Pro" badge (Q7 correct count)

  // Session metadata
  phaseComplete: {
    wonder: false, story: false, simulate: false,
    play: false, reflect: false,
  },
  sessionId: crypto.randomUUID(),
  unitSystem: 'mixed',        // 'mixed' | 'metric' | 'imperial' — Settings toggle (§ PRD 7.4)

  // Settings
  audioEnabled: true,
  musicEnabled: false,
};
```

### 4.2 Reducer Action Types

```js
const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  ADVANCE_SIM_STATION: 'ADVANCE_SIM_STATION',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  NEXT_SIM_ROUND: 'NEXT_SIM_ROUND',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  SET_UNIT_SYSTEM: 'SET_UNIT_SYSTEM',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_MUSIC: 'TOGGLE_MUSIC',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```js
// ANSWER_CORRECT
case ACTIONS.ANSWER_CORRECT: {
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const updatedWorldScores = [...state.worldScores];
  updatedWorldScores[worldIndex] = (updatedWorldScores[worldIndex] || 0) + 1;

  const q = state.questionSet[state.currentQuestion];
  const newCompositeCount = q.type === 'word_problem_composite'
    ? state.compositeCorrectCount + 1
    : state.compositeCorrectCount;

  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores: updatedWorldScores,
    totalStars: calcTotalStars(updatedWorldScores),
    compositeCorrectCount: newCompositeCount,
    hintsUsed: 0,
    attemptCount: 0,
  };
}

// ANSWER_INCORRECT
case ACTIONS.ANSWER_INCORRECT: {
  const q = state.questionSet[state.currentQuestion];
  const stationBFlagBroken = q.type === 'same_area_match' && state.attemptCount === 0;
  return {
    ...state,
    streak: 0,
    attemptCount: state.attemptCount + 1,
    stationBPerfect: stationBFlagBroken ? false : state.stationBPerfect,
  };
}
```

---

## 5. Question Data Model — Procedural Generators (replaces static bank)

### 5.1 Design Rationale

The reference lesson's `questionBank.js` held 100 hand-authored, fixed objects. Per the explicit "every question should be random" requirement, this module instead defines **10 generator functions**, one per question type, each producing a fresh `Question` object on every call — new dimensions, new names, new object skins, new distractor ordering — bounded only by the difficulty tier's number range. A session therefore contains 100 freshly rolled instances, not 100 reordered fixed ones.

### 5.2 Question Schema

```ts
interface Question {
  id: string;                 // e.g. "Q1_a3f9" (generator type + random suffix, not a fixed index)
  type: QuestionType;         // One of 10 enum values
  world: number;               // 0–9, assigned post-generation by assignWorlds()
  difficulty: 'easy' | 'medium' | 'hard';

  // Core geometry values
  length: number;
  width: number;
  area: number;                // length × width
  missingSlot: 'length' | 'width' | 'area';

  // Composite-only (Q7, Station D)
  composite?: { length: number; width: number }[];  // 2–3 sub-rectangles
  compositeTotal?: number;

  // Rendering
  questionText: string;        // Full narrated question text (ElevenLabs reads this)
  visual: VisualType;
  unit: 'square units' | 'cm²' | 'm²' | 'in²' | 'ft²';
  objectEmoji?: string;

  // MCQ
  options?: (number | string)[];   // 4 options, always includes correctAnswer, freshly shuffled

  // Hints
  hint1: string;
  hint2: string;
  explanation: string;

  // Word problems only
  characterName?: string;
  objectName?: string;
  characterNameB?: string;     // Q9 comparison uses two characters
  objectNameB?: string;

  // True/False only
  isTrue?: boolean;

  correctAnswer: number | string;
}

type QuestionType =
  | 'count_squares'          // Q1
  | 'picture_area'           // Q2
  | 'fill_area'              // Q3
  | 'fill_missing_side'      // Q4
  | 'true_false_tiling'      // Q5
  | 'word_problem_area'      // Q6
  | 'word_problem_composite' // Q7
  | 'same_area_match'        // Q8
  | 'compare_area'           // Q9
  | 'multiply_area_link';    // Q10

type VisualType = 'areaGrid' | 'picture' | 'sentence' | 'trueFalse' | 'compareGrid';
```

### 5.3 Core Randomisation Primitives

```js
// utils/random.js
export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
export function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// data/nameObjectPools.js
export const NAMES = ['John','Mike','Sarah','Emma','Liam','Olivia','Noah','Zara','Carlos','Yuki','Amara','Lucas','Priya','Diego'];
export const OBJECTS = [
  { name: 'bedroom rug', emoji: '🟦' }, { name: 'garden patch', emoji: '🌻' },
  { name: 'mural', emoji: '🎨' },       { name: 'chocolate bar', emoji: '🍫' },
  { name: 'bulletin board', emoji: '📌' }, { name: 'pool deck', emoji: '🏊' },
  { name: 'kitchen floor', emoji: '🍳' },  { name: 'picture frame mat', emoji: '🖼️' },
  { name: 'quilt square', emoji: '🧵' },   { name: 'park lawn', emoji: '🌳' },
];
export const METRIC_UNITS = ['cm', 'm'];
export const IMPERIAL_UNITS = ['in', 'ft'];

export const TIERS = {
  easy:   { min: 1, max: 5,  maxArea: 25  },
  medium: { min: 2, max: 9,  maxArea: 60  },
  hard:   { min: 3, max: 12, maxArea: 100 },
};

export function rollDimensions(tier) {
  const { min, max, maxArea } = TIERS[tier];
  let length, width;
  do {
    length = randInt(min, max);
    width = randInt(min, max);
  } while (length * width > maxArea);
  return { length, width, area: length * width };
}

export function rollUnit(unitSystem = 'mixed') {
  if (unitSystem === 'metric') return pick(METRIC_UNITS);
  if (unitSystem === 'imperial') return pick(IMPERIAL_UNITS);
  return pick([...METRIC_UNITS, ...IMPERIAL_UNITS]);
}
```

### 5.4 Sample Generator Functions (4 of 10 shown in full; remaining 6 follow the identical pattern)

```js
// data/questionGenerators.js
import { randInt, pick } from '../utils/random.js';
import { rollDimensions, rollUnit, NAMES, OBJECTS } from './nameObjectPools.js';
import { generateAreaDistractors } from '../utils/distractors.js';
import { shuffleArray } from '../utils/shuffle.js';

// Q1 — Count Unit Squares (direct grid counting)
export function generateQ1(tier) {
  const { length, width, area } = rollDimensions(tier);
  const options = generateAreaDistractors(length, width, area, tier);
  return {
    id: `Q1_${crypto.randomUUID().slice(0, 6)}`,
    type: 'count_squares',
    difficulty: tier,
    length, width, area, missingSlot: 'area',
    questionText: `Count the squares. What is the area of this shape?`,
    visual: 'areaGrid',
    unit: 'square units',
    hint1: `Count every small square inside the shape, one at a time.`,
    hint2: `Try counting row by row: ${Array(width).fill(length).join(' + ')}.`,
    explanation: `There are ${length} squares in each of the ${width} rows, so the area is ${area} square units.`,
    options,
    correctAnswer: area,
  };
}

// Q4 — Fill Blank: Find Missing Side (reverse reasoning)
export function generateQ4(tier) {
  const { length, width, area } = rollDimensions(tier);
  const missingSlot = pick(['length', 'width']);
  const known = missingSlot === 'length' ? width : length;
  const missingVal = missingSlot === 'length' ? length : width;
  const options = generateAreaDistractors(1, missingVal, missingVal, tier, /*isSideLength*/ true);
  return {
    id: `Q4_${crypto.randomUUID().slice(0, 6)}`,
    type: 'fill_missing_side',
    difficulty: tier,
    length, width, area, missingSlot,
    questionText: `Area = ${area}. ${missingSlot === 'length' ? 'Width' : 'Length'} = ${known}. ${missingSlot === 'length' ? 'Length' : 'Width'} = ___?`,
    visual: 'sentence',
    unit: 'square units',
    hint1: `Think: what number times ${known} gives ${area}?`,
    hint2: `${area} ÷ ${known} = ${missingVal}.`,
    explanation: `Since area = length × width, the missing side is ${area} ÷ ${known} = ${missingVal}.`,
    options,
    correctAnswer: missingVal,
  };
}

// Q7 — Word Problem: Composite / Decompose
export function generateQ7(tier) {
  const r1 = rollDimensions(tier === 'easy' ? 'easy' : 'medium');
  const r2 = rollDimensions('easy');
  const total = r1.area + r2.area;
  const name = pick(NAMES);
  const obj = pick(OBJECTS);
  const unit = rollUnit();
  const options = shuffleArray([
    total, r1.area + r2.area + Math.max(r1.length, r2.length), // off-by-a-row error
    r1.area, r2.area,                                          // forgot-the-other-piece errors
  ].slice(0, 4));
  return {
    id: `Q7_${crypto.randomUUID().slice(0, 6)}`,
    type: 'word_problem_composite',
    difficulty: tier,
    composite: [r1, r2], compositeTotal: total,
    questionText: `${name}'s ${obj.name} is L-shaped. One part is ${r1.length}×${r1.width} ${unit}, the other is ${r2.length}×${r2.width} ${unit}. What is the total area?`,
    visual: 'areaGrid',
    unit: `${unit}²`,
    objectEmoji: obj.emoji,
    characterName: name, objectName: obj.name,
    hint1: `Find the area of each part first: ${r1.length}×${r1.width} and ${r2.length}×${r2.width}.`,
    hint2: `${r1.area} + ${r2.area} = ?`,
    explanation: `${r1.area} + ${r2.area} = ${total} square ${unit}.`,
    options,
    correctAnswer: total,
  };
}

// Q10 — Multiplication–Area Link
export function generateQ10(tier) {
  const { length, width, area } = rollDimensions(tier);
  const options = generateAreaDistractors(length, width, area, tier);
  return {
    id: `Q10_${crypto.randomUUID().slice(0, 6)}`,
    type: 'multiply_area_link',
    difficulty: tier,
    length, width, area, missingSlot: 'area',
    questionText: `${length} × ${width} = ___. A rectangle has sides ${length} and ${width} units. What is its area?`,
    visual: 'sentence',
    unit: 'square units',
    hint1: `This is the same as the multiplication fact ${length} × ${width}.`,
    hint2: `${length} × ${width} = ${area}.`,
    explanation: `A rectangle's area is its length times its width: ${length} × ${width} = ${area} square units.`,
    options,
    correctAnswer: area,
  };
}

// Q2, Q3, Q5, Q6, Q8, Q9 follow the identical pattern:
// roll dimensions from the tier → build questionText/visual/hints from a template →
// generate options via generateAreaDistractors() or a shape-comparison variant →
// return a fully-typed Question object. See §5.2 schema for exact field contracts.
```

### 5.5 Generator Registry & Distribution Table (encodes PRD §7.3)

```js
export const GENERATORS = {
  count_squares: generateQ1, picture_area: generateQ2, fill_area: generateQ3,
  fill_missing_side: generateQ4, true_false_tiling: generateQ5,
  word_problem_area: generateQ6, word_problem_composite: generateQ7,
  same_area_match: generateQ8, compare_area: generateQ9,
  multiply_area_link: generateQ10,
};

export const QUESTION_DISTRIBUTION = {
  count_squares:          { easy: 5, medium: 3, hard: 2 },
  picture_area:            { easy: 5, medium: 3, hard: 2 },
  fill_area:                { easy: 4, medium: 4, hard: 2 },
  fill_missing_side:        { easy: 3, medium: 4, hard: 3 },
  true_false_tiling:        { easy: 5, medium: 3, hard: 2 },
  word_problem_area:        { easy: 3, medium: 4, hard: 3 },
  word_problem_composite:   { easy: 2, medium: 4, hard: 4 },
  same_area_match:          { easy: 4, medium: 4, hard: 2 },
  compare_area:              { easy: 4, medium: 3, hard: 3 },
  multiply_area_link:       { easy: 4, medium: 4, hard: 2 },
}; // Sums to 100 (39 easy / 36 medium / 25 hard) — matches PRD §7.3 exactly
```

---

## 6. Area Grid Diagram — SVG Component

```jsx
// components/shared/AreaGridDiagram.jsx
const AreaGridDiagram = ({
  length,
  width,
  missingSlot = null,          // 'length' | 'width' | 'area' | null
  cellColor = '#5FBF7A',
  animated = false,
  size = 'medium',              // 'small' | 'medium' | 'large'
  composite = null,             // optional: [{length, width, color}, ...] for Station D / Q7
}) => {
  const cell = size === 'large' ? 40 : size === 'medium' ? 32 : 24;
  const gap = 2;
  const rects = composite ?? [{ length, width, color: cellColor }];
  const totalCols = Math.max(...rects.map(r => r.length));
  const totalRows = rects.reduce((sum, r) => sum + r.width, 0);
  const svgWidth = totalCols * (cell + gap) + 40;
  const svgHeight = totalRows * (cell + gap) + 60;

  let rowOffset = 0;
  const allCells = rects.flatMap((rect, ri) => {
    const cells = [];
    for (let r = 0; r < rect.width; r++) {
      for (let c = 0; c < rect.length; c++) {
        const x = c * (cell + gap) + 20;
        const y = (r + rowOffset) * (cell + gap) + 20;
        const delay = (r * rect.length + c) * 60;
        cells.push(
          <rect key={`${ri}-${r}-${c}`} x={x} y={y} width={cell} height={cell} rx="4"
            fill={rect.color ?? cellColor} stroke="#4A90D9" strokeWidth="1.5"
            style={animated ? { animation: `tileDrop 0.3s ease-out ${delay}ms backwards` } : undefined} />
        );
      }
    }
    rowOffset += rect.width;
    return cells;
  });

  const labelValue = missingSlot === 'area'
    ? `${length} × ${width} = ?`
    : composite
      ? `${rects.map(r => `${r.length}×${r.width}`).join(' + ')} = ${rects.reduce((s, r) => s + r.length * r.width, 0)} sq. units`
      : `${length} × ${width} = ${length * width} square units`;

  return (
    <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg"
      style={{ maxWidth: '100%', height: 'auto' }}>
      {allCells}
      <text x={svgWidth / 2} y={svgHeight - 8} textAnchor="middle" fontSize="15"
        fill="#333" fontWeight="bold">{labelValue}</text>
    </svg>
  );
};

export default AreaGridDiagram;
```

**Animation variants:**
`animated=true` → `tileDrop` keyframe, staggered 60ms per cell · shake variant on wrong answer · `bounceIn` on correct · composite mode renders each sub-rectangle in a distinct pastel colour (passed via `rect.color`) so Station D / Q7's decomposition is visually legible.

---

## 7. Simulation Station Component Specs

### 7.1 `TileFloorStation.jsx` — Station A (Concrete)

```js
const [floorConfig, setFloorConfig] = useState(getStationARound(state.simRound));
// floorConfig: { length: 5, width: 4, theme: '🧱' }
const [placedCells, setPlacedCells] = useState(
  Array(floorConfig.length * floorConfig.width).fill(false)
);
const [tilePool, setTilePool] = useState(
  Array(floorConfig.length * floorConfig.width).fill(floorConfig.theme)
);
```

- `ObjectPool`-equivalent (`TilePool`) renders draggable tile elements; `GridCell` renders each droppable target cell
- `onDrop(cellIndex)`: if `placedCells[cellIndex]` is already `true`, reject (enforces "no overlaps"); else mark filled and decrement pool
- Counter: `"12 / 20 tiles placed"`
- Submit enabled only when `placedCells.every(Boolean)`
- Correct → mascot celebrates + ElevenLabs celebration line; the four rounds are defined in PRD §6.1 table (3×4, 4×5, 5×5, 4×6)

### 7.2 `GridDetectiveStation.jsx` — Station B (Pictorial)

```js
const [cards, setCards] = useState(generateGridCards(round));  // 4 shape cards
const [selected, setSelected] = useState([]);
const [submitted, setSubmitted] = useState(false);
```

`generateGridCards(round)` produces 4 grid-paper shapes: for "Same Area, Different Shape" rounds, exactly 2 of the 4 share an identical area with different length/width factor pairs (e.g., 3×8 and 4×6, both area 24) while the other 2 differ by ±1 row (plausible distractor, matching PRD §7.6 philosophy). Multi-select allowed; correct selections glow green, incorrect glow red for 1.5s on submit.

### 7.3 `FormulaFactoryStation.jsx` — Station C (Abstract)

```js
const [problem, setProblem] = useState(getSentenceProblem(state.simRound)); // {length, width, area, missingSlot}
const [inputValue, setInputValue] = useState('');
const [showDiagram, setShowDiagram] = useState(false);
```

Layout mirrors the reference Station C's blank-highlighting pattern exactly, with `AreaGridDiagram` as the optional scaffold (`showDiagram` toggle) instead of the reference's `EqualGroupDiagram`. `NumberPad` component reused unchanged (topic-agnostic).

### 7.4 `ShapeSplitterStation.jsx` — Station D (Applied / Composite — new station type, no reference equivalent)

```js
const [shape, setShape] = useState(getCompositeShape(state.simRound)); // {outline, validSplitLine}
const [splitLine, setSplitLine] = useState(null);
const [subAreas, setSubAreas] = useState(['', '']);
const [totalInput, setTotalInput] = useState('');
```

- Student drags a single straight dividing line onto the rectilinear outline; the line snaps to grid intersections only (prevents non-rectangular results)
- On valid split, the two resulting rectangles render via `AreaGridDiagram` with `composite=[...]`, each in a distinct colour
- Student fills each sub-area, then the total; submit checks `subArea1 + subArea2 === totalInput === shape.correctTotal`
- Invalid split (line doesn't fully bisect into two rectangles) → shape gently resets, mascot: "Try splitting along a straight edge!"
- Rounds defined in PRD §6.4 table (L-shape 3×4+2×3=18, L-shape 5×3+2×4=23, T-shape 6×2+3×3=21)

---

## 8. Audio Pipeline (ElevenLabs — Verified Configuration)

### 8.1 Voice Configuration

| Setting | Value |
|---|---|
| Voice Name | Alice |
| Voice ID | `Xb7hH8MSUJpSbSDYk0k2` |
| Model | `eleven_multilingual_v2` |
| API Key Var | `VITE_ELEVENLABS_API_KEY` (`.env.local`) |

### 8.2 Speech Style Settings

| Style | stability | similarity_boost | style_exaggeration |
|---|---|---|---|
| statement | 0.75 | 0.75 | 0.0 |
| instruction | 0.80 | 0.75 | 0.0 |
| question | 0.60 | 0.80 | 0.3 |
| encouragement | 0.55 | 0.85 | 0.6 |
| emphasis | 0.85 | 0.70 | 0.1 |
| thinking | 0.65 | 0.80 | 0.2 |
| celebration | 0.45 | 0.90 | 0.8 |

### 8.3 Offline Pre-generation (fixed narration only — `scripts/generate_audio.js`)

```js
const phrases = [
  // Phase 1 — Wonder
  { text: "Sarah found an old wooden deck. She wants to turn it into a clubhouse.", style: 'thinking' },
  { text: "But first she needs to know how much floor there is to cover.", style: 'thinking' },
  { text: "Let us find out what area really means!", style: 'encouragement' },

  // Phase 2 — Story Panels
  { text: "John and Sarah find an old deck behind John's house.", style: 'statement' },
  { text: "Let's turn this into our secret clubhouse!", style: 'statement' },
  { text: "Each one is a unit square. Lay them with no gaps and no overlaps.", style: 'emphasis' },
  { text: "Counting them gives us the area!", style: 'emphasis' },
  { text: "Four rows of five. Count with me: five, ten, fifteen, twenty!", style: 'statement' },
  { text: "Four rows of five is just four times five!", style: 'emphasis' },
  { text: "They split the L-shape into two rectangles and added the areas.", style: 'statement' },

  // Phase 3 — Simulation Instructions
  { text: "Drag the tiles to cover the floor. No gaps and no overlaps!", style: 'instruction' },
  { text: "Tap the shapes that show equal area, even if they look different.", style: 'instruction' },
  { text: "Fill in the missing number. Length times width equals what?", style: 'question' },
  { text: "Split this shape into two rectangles along a straight edge.", style: 'instruction' },

  // Phase 4 — Feedback
  { text: "Amazing! That's exactly the right area! You're an Area Explorer!", style: 'celebration' },
  { text: "Not quite! Let's look at the tiles again.", style: 'encouragement' },
  { text: "Watch me count the squares! Can you count with me?", style: 'thinking' },

  // Phase 5 — Reflect
  { text: "What a journey today! Can you find something in your room and figure out its area?", style: 'thinking' },
  { text: "Lesson complete! You are an Area Champion!", style: 'celebration' },

  // Badge unlocks (8 total — text mirrors PRD §8.2 badge descriptions)
  { text: "Badge unlocked! You are an Area Explorer!", style: 'celebration' },
  { text: "Badge unlocked! Tile Master! You completed all four stations!", style: 'celebration' },
];
// Saves to public/assets/audio/, auto-generates src/utils/audioMap.js
```

> **Note:** unlike the reference lesson, Play-phase question narration is **not** pre-generated here, because question text is procedurally different every session (§5). All Play-phase narration goes through the dynamic path below.

### 8.4 Frontend Audio Engine (`src/hooks/useAudio.js`)

```js
const elevenLabsCache = new Map(); // In-memory; cleared on refresh

export async function getAudioUrl(text, style = 'statement', apiKey) {
  if (audioMap[text]) return audioMap[text];                 // 1. Static map (fixed narration)
  const cacheKey = `${text}::${style}`;
  if (elevenLabsCache.has(cacheKey)) return elevenLabsCache.get(cacheKey); // 2. Memory cache
  if (!apiKey) return null;                                  // 3. Silent skip — no fallback

  const styleSettings = STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement;
  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/Xb7hH8MSUJpSbSDYk0k2`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: 'eleven_multilingual_v2', voice_settings: styleSettings }),
    }
  );
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  elevenLabsCache.set(cacheKey, url);
  return url;
}

export async function narrate(segments, apiKey, onSegmentStart) {
  for (let i = 0; i < segments.length; i++) {
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style, apiKey);
    if (!url) continue;
    if (i + 1 < segments.length) getAudioUrl(segments[i + 1].text, segments[i + 1].style, apiKey); // eager preload
    if (onSegmentStart) onSegmentStart(i);
    await playAudio(url);
  }
}

async function playAudio(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    audio.onended = resolve;
    audio.onerror = resolve; // never block UX
    audio.play().catch(resolve);
  });
}
```

### 8.5 Audio Cleanup

`scripts/clean_audio.js` — imports `audioMap.js`, scans `public/assets/audio/`, deletes any `.mp3` not referenced (orphan cleanup). Run after any phrase edit.

### 8.6 Narration Synchronisation Rules (1:1 Parity)

Identical rule to the verified reference: every on-screen narrated string must match `narration.js`/generator output exactly (same words, punctuation, capitalisation). Because word-problem text is generated at runtime (§5), the generator functions themselves are the single source of truth — the same template string used to render on-screen text is passed verbatim to `narrate()`, eliminating any possibility of drift.

**British/American spelling handling:** generator templates use a `spellingVariant` param (`'US' | 'UK'`) that swaps `meter↔metre`, `center↔centre` at generation time, so both the visible text and its audio stay in sync for either convention.

---

## 9. Randomisation & Session-Generation Engine

### 9.1 Fisher-Yates Shuffle (`utils/shuffle.js`)

```js
export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
```

### 9.2 Misconception-Aware Distractor Generation (`utils/distractors.js`)

```js
export function generateAreaDistractors(length, width, correctArea, tier, isSideLength = false) {
  if (isSideLength) {
    // Used by Q4: distractors are plausible wrong side-lengths, not areas
    const offsets = shuffleArray([-2, -1, 1, 2, 3]);
    const distractors = new Set();
    offsets.forEach(o => { const d = correctArea + o; if (d > 0 && d !== correctArea) distractors.add(d); });
    return shuffleArray([correctArea, ...Array.from(distractors).slice(0, 3)]);
  }

  const distractors = new Set();
  const additiveConfusion = length + width;                 // mistook area for perimeter-style addition
  const perimeterFormula = 2 * (length + width);              // used the perimeter formula instead
  const offByOneRow = correctArea + width;                    // one extra row miscount
  const offByOneCol = correctArea > length ? correctArea - length : correctArea + length; // one missing column

  [additiveConfusion, perimeterFormula, offByOneRow, offByOneCol].forEach(d => {
    if (d > 0 && d !== correctArea) distractors.add(d);
  });

  // Fallback padding if the misconception set collides or is too small
  const offsets = shuffleArray([-4, -3, -2, -1, 1, 2, 3, 4]);
  let i = 0;
  while (distractors.size < 3 && i < offsets.length) {
    const d = correctArea + offsets[i]; i++;
    if (d > 0 && d !== correctArea) distractors.add(d);
  }
  return shuffleArray([correctArea, ...Array.from(distractors).slice(0, 3)]);
}
```

### 9.3 Session Assembly (`utils/sessionBuilder.js`)

```js
import { GENERATORS, QUESTION_DISTRIBUTION } from '../data/questionGenerators.js';
import { shuffleArray } from './shuffle.js';

function questionSignature(q) {
  // Used to detect and regenerate accidental duplicate value-sets within one session
  return `${q.type}:${q.length}:${q.width}:${q.missingSlot}:${q.characterName ?? ''}`;
}

export function generateSession(unitSystem = 'mixed') {
  const pool = [];
  const seen = new Set();

  Object.entries(QUESTION_DISTRIBUTION).forEach(([type, { easy, medium, hard }]) => {
    const rolls = [
      ...Array(easy).fill('easy'),
      ...Array(medium).fill('medium'),
      ...Array(hard).fill('hard'),
    ];
    rolls.forEach(tier => {
      let q = GENERATORS[type](tier, unitSystem);
      let sig = questionSignature(q);
      let attempts = 0;
      while (seen.has(sig) && attempts < 5) {          // regenerate on collision, don't just re-shuffle
        q = GENERATORS[type](tier, unitSystem);
        sig = questionSignature(q);
        attempts++;
      }
      seen.add(sig);
      pool.push(q);
    });
  });

  return assignWorlds(shuffleArray(pool));
}

function assignWorlds(questions) {
  // Sort into a difficulty-ascending order (easy → medium → hard) while keeping
  // intra-tier shuffle, then chunk into 10 worlds of 10 so difficulty ramps across
  // worlds but each world still mixes several question types.
  const order = { easy: 0, medium: 1, hard: 2 };
  const sorted = [...questions].sort((a, b) => order[a.difficulty] - order[b.difficulty]);
  return sorted.map((q, i) => ({ ...q, world: Math.floor(i / 10) }));
}
```

### 9.4 Session Persistence (24-hour resume)

```js
const SESSION_KEY = 'intellia_area_squnits_v1';

const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 86400000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

useEffect(() => {
  localStorage.setItem(SESSION_KEY, JSON.stringify({
    phase: state.phase, storyPanel: state.storyPanel,
    simStationsComplete: state.simStationsComplete,
    questionSet: state.questionSet,       // persist the generated set itself, so a resumed
    currentQuestion: state.currentQuestion, // session doesn't silently re-roll different questions
    xp: state.xp, streak: state.streak, maxStreak: state.maxStreak,
    badges: state.badges, worldScores: state.worldScores,
    phaseComplete: state.phaseComplete, unitSystem: state.unitSystem,
    timestamp: Date.now(),
  }));
}, [state]);
```

> Note the deliberate difference from a naive re-randomising resume: the **generated** `questionSet` is persisted verbatim, not regenerated on reload — "every question is random" means random *across sessions*, not unstable *within* a single in-progress session.

---

## 10. Gamification Implementation

### 10.1 XP Calculation (unchanged formula shape from verified reference — topic-agnostic)

```js
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 10.2 Star Rating

```js
export function calcStars(correct, total = 10) {
  if (correct >= 9) return 3;
  if (correct >= 7) return 2;
  if (correct >= 5) return 1;
  return 0;
}
export function canUnlockWorld(worldScore) { return worldScore !== null && worldScore >= 5; }
export function calcTotalStars(worldScores) {
  return worldScores.reduce((sum, ws) => sum + (ws !== null ? calcStars(ws) : 0), 0);
}
```

### 10.3 Badge Engine (`utils/badgeEngine.js`)

```js
export const BADGES = [
  { id: 'area_explorer', label: '🏅 Area Explorer', description: 'Complete Wonder and Story phases',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'tile_master', label: '🧱 Tile Master', description: 'Complete all 4 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean) },
  { id: 'area_champion', label: '🏆 Area Champion', description: 'Score 80%+ in Play phase',
    condition: (s) => s.worldScores.reduce((sum, ws) => sum + (ws || 0), 0) >= 80 },
  { id: 'perfect_grid', label: '💎 Perfect Grid', description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some(ws => ws === 10) },
  { id: 'streak_star', label: '🔥 Streak Star', description: 'Achieve a streak of 10',
    condition: (s) => s.maxStreak >= 10 },
  { id: 'full_journey', label: '🌟 Full Journey', description: 'Complete all 5 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean) },
  { id: 'grid_detective', label: '🕵️ Grid Detective', description: 'Complete Station B with zero wrong picks',
    condition: (s) => s.stationBPerfect === true },
  { id: 'shape_splitter_pro', label: '🧩 Shape Splitter Pro', description: 'Answer 5 composite-shape questions correctly',
    condition: (s) => s.compositeCorrectCount >= 5 },
];

export function checkBadges(state) {
  return BADGES.filter(b => !state.badges.includes(b.id) && b.condition(state)).map(b => b.id);
}
```

---

## 11. CSS Animation Keyframes

Core set carried over unchanged from the verified reference (topic-agnostic), plus 3 new Area-specific keyframes:

```css
/* --- Carried over unchanged --- */
@keyframes bounceIn {
  0%   { transform: scale(0.3); opacity: 0; }
  50%  { transform: scale(1.05); opacity: 1; }
  70%  { transform: scale(0.9); }
  100% { transform: scale(1); }
}
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  20%      { transform: translateX(-8px); }
  40%      { transform: translateX(8px); }
  60%      { transform: translateX(-6px); }
  80%      { transform: translateX(6px); }
}
@keyframes floatUp {
  0%   { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-60px) scale(1.5); opacity: 0; }
}
@keyframes pulseGlow {
  0%, 100% { box-shadow: 0 0 0 0 rgba(74, 144, 217, 0.4); }
  50%      { box-shadow: 0 0 0 12px rgba(74, 144, 217, 0); }
}
@keyframes celebrate {
  0%   { transform: rotate(-5deg) scale(1); }
  25%  { transform: rotate(5deg) scale(1.1); }
  50%  { transform: rotate(-3deg) scale(1.05); }
  75%  { transform: rotate(3deg) scale(1.1); }
  100% { transform: rotate(0deg) scale(1); }
}
@keyframes slideInUp {
  from { transform: translateY(30px); opacity: 0; }
  to   { transform: translateY(0); opacity: 1; }
}

/* --- New: Area-specific --- */
@keyframes tileDrop {
  0%   { transform: translateY(-12px) scale(0.6); opacity: 0; }
  60%  { transform: translateY(2px) scale(1.05); opacity: 1; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
}
@keyframes gridLineDraw {
  from { stroke-dashoffset: 400; }
  to   { stroke-dashoffset: 0; }
}
@keyframes splitDivide {
  0%   { stroke-dashoffset: 200; opacity: 0.3; }
  100% { stroke-dashoffset: 0; opacity: 1; }
}
/* Stagger: each grid cell gets animation-delay: (index * 60ms) — see AreaGridDiagram §6 */
```

---

## 12. Component Prop Contracts

| Component | Props | Returns |
|---|---|---|
| `AreaGridDiagram` | `{ length, width, missingSlot?, cellColor?, animated?, size?, composite? }` | SVG element (inline, responsive) |
| `GridCell` | `{ index, filled, onDrop, highlighted? }` | Droppable div, single unit-square target |
| `TilePool` | `{ tiles, onDragStart, onTap }` | Flex row of draggable/tappable tile spans |
| `NumberPad` | `{ max, value, onChange, onSubmit }` | Digit grid (min 44×44px), backspace, submit |
| `Mascot` | `{ mood: 'idle'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | img/svg + mood animation class |
| `QuestionRenderer` | `{ question: Question, onAnswer: (answer) => void, hints: number }` | Type-specific question component |
| `FeedbackOverlay` | `{ isCorrect, explanation?, xpEarned, onContinue }` | Animated modal (bounceIn / shake) |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld }` | Horizontal scroll, star ratings, lock icons |
| `BadgePanel` | `{ badges, newBadgeId? }` | Badge grid + unlock toast |
| `ShapeSplitterStation` | `{ round, onComplete }` | Composite-shape splitting interaction |

---

## 13. Performance Requirements

| Metric | Target |
|---|---|
| Initial load time | < 2 seconds (Vite production build) |
| Time to first meaningful paint | < 1 second |
| SVG animation frame rate | 60 fps |
| Memory usage | < 60 MB |
| Bundle size (gzipped) | < 600 KB |
| Lighthouse Performance score | ≥ 90 |
| Lighthouse Accessibility score | ≥ 90 |
| Session generation time (`generateSession()`) | < 50 ms (pure JS, no network) |
| ElevenLabs dynamic audio TTFB | < 2 seconds |

---

## 14. Browser & Device Support

| Environment | Support Level |
|---|---|
| Chrome 110+ (desktop) | Full |
| Safari 15+ (iPad) | Full — primary classroom device |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| Android Chrome | Full |
| iOS Safari 15+ | Full |
| IE 11 | Not supported |

Primary test device: iPad (768px, touch). Secondary: Desktop Chrome (1280px+). Tertiary: iPhone (375px, stacked layout).

---

## 15. Hosting / Embedding (Intellia SG)

**Option A — React CDN Bundle (preferred)**
```html
<div id="area-square-units-app"></div>
<script src="https://cdn.intelliasg.com/lessons/area-square-units.js"></script>
```

**Option B — iframe Embed**
```html
<iframe
  src="https://lessons.intelliasg.com/grade3/area-square-units"
  width="100%" height="780px" frameborder="0"
  allow="autoplay; microphone"
  style="border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.12);"
></iframe>
```

Dimensions: 100% width, 780px height (internally scrollable on mobile).

---

## 16. Quality Assurance Checklist

| Category | Test Case | Status |
|---|---|---|
| Randomisation | Two sessions in a row produce zero identical question instances | TBD |
| Randomisation | All 10 generator types appear exactly 10× per session | TBD |
| Randomisation | Session regenerates on value-set collision, not silent duplicate | TBD |
| Audio | Pre-generated `.mp3` plays for all fixed phase narration | TBD |
| Audio | Dynamic ElevenLabs generation works for procedurally-generated question text | TBD |
| Audio | Silent skip (no crash) when API key absent | TBD |
| Audio | Segment preloading eliminates gaps between sentences | TBD |
| Questions | MCQ always includes correct answer in options, no duplicates | TBD |
| Questions | Distractors match the misconception design in §9.2 (spot-check sample) | TBD |
| Simulations | Station A: drag + tap-fallback placement works; overlap rejected | TBD |
| Simulations | Station B: same-area match logic correct across all rounds | TBD |
| Simulations | Station C: number pad + "show grid" scaffold work | TBD |
| Simulations | Station D: split-line snapping prevents non-rectangular results | TBD |
| Simulations | `AreaGridDiagram` renders correctly for 1–12 × 1–12 and composite shapes | TBD |
| Phases | All 5 phases navigate end-to-end; gate logic enforced (no skipping) | TBD |
| Gamification | XP, star, badge, streak logic all match §10 formulas | TBD |
| Gamification | World unlock gate (≥5/10) and 3-star bonus challenge trigger correctly | TBD |
| Persistence | Restored session resumes with the **same** generated question set, not a new one | TBD |
| Persistence | Session expires and resets after 24 hours | TBD |
| Responsive | Layout correct at 768px / 375px / 1280px | TBD |
| Accessibility | All tap targets ≥ 44×44px; WCAG AA contrast; keyboard nav | TBD |
| Performance | Lighthouse Performance ≥ 90; bundle < 600KB gzipped | TBD |
| Curriculum | All LO1–LO9 (PRD §4.3) covered across phases + question types | TBD |
| Curriculum | §4.2 cross-system alignment table holds for every station and question type (see §19 traceability matrix) | TBD |
| i18n | US/UK spelling variant renders consistently in text and matching audio | TBD |

---

## 17. Audio File Management Workflow

| Step | Action |
|---|---|
| 1 | Add fixed-narration phrase to `scripts/generate_audio.js` phrases array |
| 2 | Run `node scripts/generate_audio.js` (hits ElevenLabs API, saves `.mp3`) |
| 3 | Verify playback quality matches intended speech style |
| 4 | Auto-generated `audioMap.js` updates (text → `/assets/audio/*.mp3`) |
| 5 | Update matching text in the React UI component (exact match required) |
| 6 | For question-generator text, confirm the same template string feeds both the UI and `narrate()` — no separate copy to keep in sync |
| 7 | Optional: `node scripts/clean_audio.js` (remove orphaned `.mp3`) |
| 8 | Commit `audioMap.js` + `.mp3` files + component changes together |

---

## 18. Deployment Pipeline

| Step | Action |
|---|---|
| 1 | `npm install` (React 18 + Vite 6 + lucide-react + dotenv) |
| 2 | `node scripts/generate_audio.js` (pre-generate fixed-narration `.mp3` files) |
| 3 | `npm run build` (Vite production bundle) |
| 4 | Upload `dist/` to CDN or Vercel (preview deploy) |
| 5 | QA pass on preview URL (full checklist, §16) |
| 6 | Embed into WordPress via Option A or B (§15) |
| 7 | Final QA on `intelliasg.com/courses/grade-3-math/lessons/area-square-units/` |
| 8 | Set lesson status = Live in LMS |
| 9 | Verify `VITE_ELEVENLABS_API_KEY` is set in production (critical — Play-phase audio is 100% dynamic in this module, see §8.3 note) |

---

## 19. Global Curriculum Traceability Matrix (Appendix)

Maps each simulation station and question type to the specific standard code in each system researched for PRD §4.2 — engineering-testable, so QA can assert curriculum coverage directly rather than just "looks aligned."

| Component | 🇺🇸 CCSS | 🇬🇧 UK NC | 🇸🇬 SG MOE | 🇮🇳 CBSE/NCERT | 🇦🇺 ACARA v9 | Cambridge Primary |
|---|---|---|---|---|---|---|
| Station A (concrete tiling) | 3.MD.C.5a/b | Y4 counting squares | P3 concrete stage | Cl.3–4 informal covering | Y3 informal units | Stage 3 |
| Station B (pictorial grid) | 3.MD.C.6 | Y4 counting squares | P3 pictorial stage | Cl.4 comparison | Y3–4 | Stage 3–4 |
| Station C (abstract formula) | 3.MD.C.7a | Y5 cm²/m² formalisation | P3 abstract stage | Cl.5 l × b formula | Y4 square units | Stage 4 |
| Station D (composite) | 3.MD.C.7d | Y5 composite shapes | P4 (extension) | Cl.5+ | Y4–5 | Stage 5 |
| Q1 (count squares) | 3.MD.C.6 | Y4 | P3 | Cl.3–4 | Y3 | Stage 3 |
| Q3 (fill formula) | 3.MD.C.7a | Y5 | P3 | Cl.5 | Y4 | Stage 4 |
| Q6 (word problem, direct) | 3.MD.C.7b | Y5 | P3 | Cl.5 | Y4 | Stage 4 |
| Q7 (word problem, composite) | 3.MD.C.7d | Y5 | P4 | Cl.5+ | Y4–5 | Stage 5 |
| Q8/Q9 (compare/same-area) | 3.MD.D.8 | Y5 | P3–4 | Cl.5 | Y4 | Stage 4 |

---

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 3 Math, Geometry & Measurement Unit
**Companion Document:** `area-square-units-grade3-prd.md`
**Reference UI (verified live):** `https://equal-tau.vercel.app/`
**Reference Repo (verified live):** `https://github.com/dsamyak/equal`
**Audio Pipeline:** ElevenLabs — Voice: Alice (`Xb7hH8MSUJpSbSDYk0k2`), `eleven_multilingual_v2`
**Curriculum References:** US Common Core (CCSS-M 3.MD), UK DfE National Curriculum (KS2), Singapore MOE Primary Mathematics Syllabus, CBSE/NCERT, Australian Curriculum v9, Cambridge Primary Mathematics
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/area-square-units/`
