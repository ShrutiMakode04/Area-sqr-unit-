# Product Requirements Document (PRD)

## Area Explorers — Measuring Space with Square Units | Grade 3 Math (Geometry & Measurement)

**Intellia SG | Global Primary Mathematics Curriculum Alignment**

| | |
|---|---|
| **Document Type** | PRD |
| **Product** | Intellia SG — Grade 3 Math, Geometry Module |
| **Lesson Title** | Area Explorers — Measuring Space with Square Units |
| **Story Arc** | "The Great Clubhouse Build" |
| **Version** | 1.0 |
| **Date** | July 2026 |
| **Status** | Draft for engineering handoff |

---

## 0. Source & Reference Transparency Notice

This PRD was built to **strictly mirror** the structure, phase model, gamification system, and documentation depth of Intellia SG's existing lesson, which was fetched and verified directly:

- **UI reference (verified live):** `https://equal-tau.vercel.app/` — confirmed via page metadata to be *"Equal Groups — Introduction to Multiplication & Division | Grade 1 Math | Intellia SG."*
- **Repo reference (verified live):** `https://github.com/dsamyak/equal` — React 18.3.1 + Vite 6 app. Its own `equal_groups_multiplication_division_prd.txt` and `_trd.txt` files were read in full and used as the structural template for this document (6-phase journey, station-based simulation design, ElevenLabs audio pipeline, XP/badge/world-map gamification, reducer-based state architecture).
- **Not accessible:** `intelliasg.com/courses/grade-3-math` was referenced as "the link I will upload," but no file was received in this conversation and the live URL is not publicly reachable/indexed. This PRD therefore follows the **exact lesson-URL naming pattern** already established by the reference repo (`.../courses/grade-1-math/lessons/equal-groups/` → `.../courses/grade-3-math/lessons/area-square-units/`) rather than inventing unrelated structure. If you upload the course page or a course-outline file, I will re-align section 4 and 13 to it exactly.
- **Not accessible:** No audio sample file was uploaded. Section 9 (Audio) therefore carries over the **verified** ElevenLabs configuration (voice, model, style-settings table) from the reference TRD as the safe, brand-consistent default. Upload the audio file and I will re-tune pace/tone/accent notes to match it precisely.
- **Curriculum data** in Section 4 is drawn from live standards sources (US Common Core, UK DfE National Curriculum, Singapore MOE, CBSE/NCERT, Australian Curriculum, Cambridge Primary) — only the Area/Geometric-Measurement strand was extracted from each, per your instruction to pull topic-relevant data only.

---

## 1. Executive Summary

This document defines product requirements for **"Area Explorers — Measuring Space with Square Units,"** an interactive lesson module for **Grade 3 students (age 8–9)**, teaching the Geometry/Measurement concept of **Area using square units** — recognizing area as an attribute of a plane figure, measuring it by counting unit squares, and relating it to multiplication (length × width) and addition (composite/rectilinear shapes).

Unlike the reference lesson (which targets one country's syllabus), this module is built for a **global student base**. Curriculum content is cross-mapped against six major systems — US Common Core, UK National Curriculum, Singapore MOE, India's CBSE/NCERT, the Australian Curriculum, and Cambridge Primary — so the lesson is honestly describable as globally aligned rather than a relabeled single-country product.

The product is a standalone web page intended to be hosted at:

```
https://intelliasg.com/courses/grade-3-math/lessons/area-square-units/
```

It is built using **React 18 (Vite + JSX, JavaScript/CSS)**, and is designed to **strictly mirror** the visual language, component structure, and UX pacing of `https://equal-tau.vercel.app/` and its repository `https://github.com/dsamyak/equal`. Audio narration uses **ElevenLabs exclusively** (Voice: Alice, Voice ID `Xb7hH8MSUJpSbSDYk0k2`, Model `eleven_multilingual_v2`), matching the verified pipeline in the reference TRD, with pre-generated static `.mp3` files for phase narration and dynamic generation for practice questions.

The module follows Intellia's proven **learning-first, then-practice** pedagogy — three full "learning" phases (Wonder → Story → Simulate) always precede the gamified "practice" phase (Play) — and implements a **procedural randomisation engine** so that, unlike a static question bank, every question is freshly generated with new numbers, names, and contexts each time a student plays (see §7 and TRD §5/§9). No two sessions are alike.

The 6-screen learner journey:

```
Phase 0 — INTRO      → Welcome screen + phase progress map
Phase 1 — WONDER     → Curiosity hook (a floor that needs covering)
Phase 2 — STORY      → "The Great Clubhouse Build" narrative
Phase 3 — SIMULATE   → 4-station hands-on simulation lab
Phase 4 — PLAY       → IntelliPlay™ gamified practice (100 procedurally-randomised questions)
Phase 5 — REFLECT     → Journal / LearnFlow AI prompt + completion badge
```

---

## 2. Product Vision & Goals

**Vision**

To make "area" — an abstract idea for an 8-year-old — feel as concrete as stacking tiles on a floor. Students build a physical intuition (concrete tiling) before they ever see a formula, then discover the length × width shortcut themselves, through a relatable global story, hands-on simulation, and a game they want to keep playing.

**Goals**

| Goal | Metric |
|---|---|
| Learning Completion | ≥85% of students complete all 5 phases |
| Practice Engagement | ≥90% attempt at least 10 practice questions |
| Score Achievement | Average challenge score ≥75% on first attempt |
| Session Duration | Average engagement ≥15 minutes per session |
| Global Curriculum Alignment | 100% of core LOs traceable to ≥3 national standards (§4) |
| Phase Progression | ≥80% reach the Play phase in a single session |
| Simulation Interaction Rate | ≥95% attempt all 4 simulation stations |
| Question Uniqueness | 0% identical question instances across two consecutive sessions for the same student (procedural generation, not shuffle-only) |

---

## 3. Target Users

**Primary: Grade 3 Students (Age 8–9), Global**

- Comfortable readers but still benefit heavily from visuals, animation, and audio narration read alongside on-screen text
- Ready to move from concrete counting into early multiplicative reasoning (rows × columns), per the Concrete–Pictorial–Abstract (CPA) progression used across nearly every system studied (Singapore MOE, Cambridge Primary, and CCSS all explicitly build this way)
- Short attention spans; need frequent micro-rewards, streaks, and mascot feedback
- **Global context, not single-country:** names, objects, and settings are drawn from a broad, neutral global pool (parks, gardens, bedrooms, murals, classrooms) rather than one country's cultural references, so the lesson travels well across markets

**Secondary: Parents & Teachers, Worldwide**

- May assign as classwork, homeschool material, or enrichment
- Expect the module to map to *their* local standard, not just one country's — hence §4's multi-system alignment table
- Monitor via the in-page phase-completion indicators (no login required for v1.0, see §13)

---

## 4. Global Curriculum Alignment

### 4.1 Topic

**Area using square units** — Geometry / Measurement strand, Grade 3 (or the closest local equivalent level, all in the 8–9-year-old band).

Programme: Intellia SG Grade 3 Math — Geometry & Measurement Unit
Lesson URL: `https://intelliasg.com/courses/grade-3-math/lessons/area-square-units/`

### 4.2 Cross-System Standards Table

Only the Area/geometric-measurement portion of each syllabus is extracted below — not the full national curriculum — per your instruction to use topic-relevant data only.

| System | Level (age 8–9 band) | Code / Reference | What it requires |
|---|---|---|---|
| 🇺🇸 US Common Core (CCSS-M) | Grade 3 | 3.MD.C.5(a,b) | Recognize area as an attribute of plane figures; a unit square = "one square unit"; a figure covered by *n* unit squares (no gaps/overlaps) has area *n* square units |
| 🇺🇸 US Common Core (CCSS-M) | Grade 3 | 3.MD.C.6 | Measure area by counting unit squares (sq cm, sq m, sq in, sq ft, improvised units) |
| 🇺🇸 US Common Core (CCSS-M) | Grade 3 | 3.MD.C.7(a,b,d) | Tile a rectangle to show area = length × width; use area in real-world problems; decompose rectilinear figures into non-overlapping rectangles and add areas |
| 🇺🇸 US Common Core (CCSS-M) | Grade 3 | 3.MD.D.8 | Perimeter problems, incl. same-area/different-perimeter and same-perimeter/different-area reasoning (feeds Q8/Q9 comparison items) |
| 🇬🇧 UK National Curriculum (England) | Year 4 (age 8–9) | Measurement (KS2) | "Find the area of rectilinear shapes by counting squares," on squared paper, building to Year 5's cm²/m² formula work |
| 🇸🇬 Singapore MOE | Primary 3 | Measurement & Geometry strand | Area and perimeter of plane figures; measuring area by counting unit squares; CPA progression mandated |
| 🇮🇳 India CBSE/NCERT | Class 3–4 (foundational) → Class 5 (formal) | Maths Mela / Math-Magic, "Area and its Boundary" | Informal covering/comparison of surfaces introduced Class 3–4; formal Area = length × breadth with cm²/m² formalized by Class 5 |
| 🇦🇺 Australian Curriculum (v9) | Year 3–4 | Measurement strand | Comparing and measuring area using uniform informal units, progressing to square centimetres/metres |
| 🌍 Cambridge Primary Mathematics | Stage 3–4 | Measure strand | Understand area as a measure of surface; estimate/measure by counting squares; progress to cm²/m² |

> **Honest note on level differences:** most systems place the *counting-squares* introduction squarely in the Grade 3 / age 8–9 band. India's CBSE/NCERT sequence is the one exception — its **formal** length × breadth formula with standard units typically consolidates a level or two later (around Class 5), though informal covering/comparison work starts at Class 3–4. The module is built so its **Easy tier** (pure counting, no formula required) is appropriate everywhere in the 8–9 band, while the **Medium/Hard tiers** (formula, composite shapes) serve systems that formalize area earlier, and remain useful as an advanced/preview module where it's formalized later.

### 4.3 Synthesized Learning Objectives (this module)

| # | Objective |
|---|---|
| LO1 | Recognize area as the amount of flat space a shape covers |
| LO2 | Understand a unit square (1 unit × 1 unit) as the building block of area measurement |
| LO3 | Measure area by counting unit squares that cover a shape with no gaps or overlaps |
| LO4 | Represent area using diagrams, grids, and tiling |
| LO5 | Connect area to multiplication: Area = length × width (rows × columns) |
| LO6 | Recognize area as additive: decompose a rectilinear (composite) shape into rectangles and sum their areas |
| LO7 | Compare areas of different shapes, including recognizing that two shapes can share the same area while looking different (and, conversely, the same perimeter but different areas) |
| LO8 | Solve real-world word problems involving area, using both metric (cm², m²) and imperial (in², ft²) units |
| LO9 | Use correct area vocabulary: "area," "square unit," "unit square," "row," "column," "length," "width," "cover," "tile" |

### 4.4 CPA Progression for This Lesson

| Stage | What the student does |
|---|---|
| **Concrete** | Physically drags unit-square tiles to cover a shape (Station A), digitally simulating hands-on tiling |
| **Pictorial** | Reads pre-drawn grids/diagrams and counts squares; visually compares shapes of equal/different area (Station B) |
| **Abstract** | Uses the multiplication sentence "length × width = area" with numerals only, with an optional grid scaffold toggle (Station C) |
| **Applied** | Extends CPA to composite shapes — decomposes an irregular figure into rectangles and adds (Station D) |

### 4.5 Number Ranges (Difficulty Tiers)

| Tier | Side lengths | Max area | Shape complexity | Units used |
|---|---|---|---|---|
| **Easy** | 1–5 units | ≤ 25 sq units | Single rectangle only | Generic "square units" (abstract tiles) |
| **Medium** | 2–9 units | ≤ 60 sq units | Single rectangle + simple 2-rectangle composites | Introduces sq cm / sq ft |
| **Hard** | 3–12 units | ≤ 100 sq units | Composite shapes up to 3 rectangles; reverse (find-a-side) problems | Mixed: sq cm, sq m, sq in, sq ft |

Bounding the hardest tier at ≤100 sq units is intentional: it keeps every multiplication fact inside the "fluently multiply within 100" range Grade-3 students are simultaneously building (a natural cross-strand link, mirrored from how the reference lesson bounded its own totals to Primary-1-appropriate multiplication facts).

### 4.6 Vocabulary Focus (Global-Neutral English)

`area` · `square unit` · `unit square` · `row` · `column` · `length` · `width` · `cover` · `tile` · `gaps and overlaps` · `altogether` · `in all` · `square centimetre / centimeter (cm²)` · `square metre / meter (m²)` · `square inch (in²)` · `square foot (ft²)`

Both British and American spellings of "metre/meter" and "centre/center" are supported in the copy layer (see TRD §8.6) so the same build serves both spelling conventions without a fork.

---

## 5. The 6-Screen Learner Journey (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│  INTRO SCREEN → Progress Map (5-step visual tracker, top bar)               │
│  Welcome: "Hi Explorer! Today we're measuring space with square units! 🧱"  │
│  Lesson badge shown (locked). 5 glowing phase dots visible.                 │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  PHASE 1 — WONDER (≈ 1–2 min)                                               │
│                                                                              │
│  Hook: "Sarah found an old wooden deck. She wants to turn it into a         │
│  clubhouse — but first she needs to know how much floor there is to        │
│  cover. How can she find out, without a ruler that measures 'space'?"      │
│                                                                              │
│  Visual: Animated deck outline; square tiles floating in, unsure where     │
│  to land. Mascot (LearnFlow) appears puzzled.                              │
│  Narration (ElevenLabs): Alice voice reads the hook warmly                 │
│  → "Let's find out what AREA really means!"                                │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  PHASE 2 — STORY: "The Great Clubhouse Build" (≈ 2–3 min)                   │
│                                                                              │
│  Panel 1: John and Sarah find an old deck behind John's house.             │
│           "Let's turn this into our secret clubhouse!"                     │
│  Panel 2: But they need to know how many square tiles will cover the       │
│           floor. "How do we figure that out?"                              │
│  Panel 3: Mike arrives with a box of tiles, each exactly 1 unit by 1       │
│           unit. "Each one is a UNIT SQUARE. Lay them with no gaps and      │
│           no overlaps — counting them gives us the AREA!"                  │
│  Panel 4: They lay 4 rows of 5 tiles. Counting them all: 5, 10, 15, 20 —   │
│           the floor has an area of 20 square units!                        │
│  Panel 5: Sarah notices a shortcut: "4 rows of 5 is just 4 × 5!" Same      │
│           answer, found by multiplying length by width — much faster.     │
│  Panel 6: Emma arrives with an L-shaped mat for the doorway — not a        │
│           simple rectangle. They split it into two rectangles, find each  │
│           area, and add them for the total.                                │
│  Panel 7: The clubhouse floor is finished! "We're Area Explorers now!"     │
│                                                                              │
│  → Illustrated story panels (animated slide-in), ElevenLabs narration      │
│  → Key vocabulary highlighted: "unit square," "area," "length × width"     │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  PHASE 3 — SIMULATE (≈ 6–8 min)                                             │
│                                                                              │
│  4 Interactive Stations — student must complete all 4 to advance            │
│                                                                              │
│  Station A — "Tile the Floor" (Concrete)                                    │
│  Station B — "Grid Detective" (Pictorial)                                   │
│  Station C — "Formula Factory" (Abstract)                                   │
│  Station D — "Shape Splitter" (Applied / Composite)                         │
│  (full spec in §6)                                                          │
│                                                                              │
│  → Mascot reacts to each completed station                                  │
│  → ElevenLabs narrates each station instruction and feedback               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  PHASE 4 — PLAY (≈ 8–10 min)                                                │
│                                                                              │
│  IntelliPlay™ Level: 100 procedurally-randomised questions, 10 worlds      │
│  10 questions per world, world unlocks at ≥6/10 correct                    │
│  Stars (1–3), XP, badges, and streak fire counter active                    │
│  → Mastery gates the world map; encouragement-first feedback               │
└────────────────────────────────────────────────────────────────────────────┘
                                      │
                                      ▼
┌────────────────────────────────────────────────────────────────────────────┐
│  PHASE 5 — REFLECT (≈ 1–2 min)                                              │
│                                                                              │
│  Journal prompt: "Can you find something in your room and figure out its   │
│  area? Draw it and tell me what you found!"                                │
│  Or: LearnFlow AI chat — type/speak your understanding                      │
│  Lesson-complete badge unlocks here. XP + badge summary shown.             │
│  → "Share with your teacher!" button (screenshot / export)                 │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Phase 3 — Simulation Design (Detailed)

### 6.1 Station A — "Tile the Floor" (Concrete)

**Visual:** A rectangular deck/floor outline (the clubhouse floor from the story) drawn on-screen, divided into an invisible *rows × columns* grid. A pool of draggable unit-square tiles sits to the side.

**Interaction:**
- Student drags tiles one at a time to cover the outline, OR taps a tile then taps a target cell (accessibility mode)
- A live counter shows "12 / 20 tiles placed"
- The system rejects overlapping placement (visual "no gaps or overlaps" rule is enforced, not just suggested — this is LO3/3.MD.C.5b made tangible)

**Feedback:**
- Floor fully and correctly tiled → mascot celebrates: "You covered it perfectly! The area is 20 square units!" 🎉
- Attempt to overlap two tiles → gentle bounce-back + "Tiles can't overlap — try an empty spot!"

**Rounds (randomised order, 4 rounds):**

| Round | Dimensions | Area | Theme skin |
|---|---|---|---|
| 1 | 3 × 4 | 12 | 🧱 deck tiles |
| 2 | 4 × 5 | 20 | 🌻 garden bed |
| 3 | 5 × 5 | 25 | 🎨 mosaic panel |
| 4 | 4 × 6 | 24 | 🍫 chocolate tray |

### 6.2 Station B — "Grid Detective" (Pictorial)

**Visual:** 4 shapes shown on squared-grid paper. Each is a rectangle or simple rectilinear shape, gridlines visible, no numbers shown.

**Interaction:**
- Round type 1 — *Find the Area:* tap the shape matching a stated target area
- Round type 2 — *Same Area, Different Shape:* select the **two** shapes (of four) that have equal area despite looking different — directly builds LO7 / CCSS 3.MD.D.8 reasoning
- "Check" button submits; correct selections glow green, incorrect glow red for 1.5s

**Distractor design:** unequal shapes differ by exactly one row or one column (plausible, not obvious) — same distractor philosophy as the reference lesson's Station B.

**Rounds (3 rounds, increasing grid size):** 3×3 grids → 4×5 grids → 5×6 grids (with one rectilinear/composite outline in round 3)

### 6.3 Station C — "Formula Factory" (Abstract)

**Visual:**

```
_____ × _____ = _____ square units
```
(one blank highlighted for input; the other two values are given)

**Interaction:**
- Large tap-friendly number pad (0–9)
- "Show me the grid" toggle reveals a scaffold `AreaGridDiagram` (see §10.3) above the sentence
- Correct → bounce animation; incorrect → shake + hint

**Variants (rotated across 3 rounds):**

| Round | Missing value | Example |
|---|---|---|
| 1 | Area (total) | 4 × 5 = ___ |
| 2 | Width | 6 × ___ = 24 |
| 3 | Length | ___ × 4 = 28 |

ElevenLabs narrates the sentence aloud on display: *"Four times five equals what? Type the answer!"*

### 6.4 Station D — "Shape Splitter" (Applied / Composite)

**Visual:** An L-shaped or T-shaped rectilinear figure (the doorway mat from Story Panel 6) on a grid.

**Interaction:**
- Student drags a single dividing line to split the figure into exactly two rectangles
- Each resulting rectangle highlights in a distinct pastel colour; a mini `AreaGridDiagram` for each appears beside it, showing its own length × width = area
- Student enters each sub-area, then the total; system checks that sub-area 1 + sub-area 2 = total

**Feedback:** correct split + correct sums → mascot does a "puzzle solved" spin animation; incorrect split (creates non-rectangular pieces) → the shape gently resets with "Try splitting along a straight edge!"

**Rounds (3 rounds, increasing complexity):**

| Round | Shape | Sub-rectangles | Total area |
|---|---|---|---|
| 1 | L-shape | 3×4 + 2×3 | 18 |
| 2 | L-shape | 5×3 + 2×4 | 23 |
| 3 | T-shape | 6×2 + 3×3 | 21 |

> **v2 roadmap (not in v1.0):** "Area vs. Perimeter Race" (a timed comparison mini-game) and a free-play "Build-Your-Own-Room" designer are natural follow-on simulations for this same topic — see §13 Out of Scope.

---

## 7. Phase 4 — Question Bank (100 Procedurally-Randomised Questions)

### 7.1 A Note on "Every Question Is Random"

This module does **not** use a static bank of 100 pre-written questions reshuffled in order (that gives repeated content across sessions, just reordered). Instead, each of the 10 question **types** below is a **generator function** that produces a freshly randomised instance — new numbers, new names, new object/context skins, new MCQ distractor positions — every time it runs, constrained to the difficulty tier's number range (§4.5). A session assembles 10 fresh instances per type (100 total), so **the values themselves, not just their order, are different every session.** Full mechanism in TRD §5 and §9.

### 7.2 Question Types (10 types × 10 questions = 100 total)

| Type | Description | Example (values are re-rolled every session) |
|---|---|---|
| Q1 | Count unit squares — grid counting | Count the squares. What is the area? |
| Q2 | Picture MCQ — spot the area | Which shape has an area of 12 square units? (4 picture choices) |
| Q3 | Fill blank — multiply for area | 5 rows of 4 = ___ square units |
| Q4 | Fill blank — find missing side | Area = 24. Length = 6. Width = ___ |
| Q5 | True/False — tiling check | This shape is covered by 15 tiles, no gaps or overlaps. True or False: its area is 15 square units? |
| Q6 | Word problem — real-world rectangle | Mike's bedroom rug is 4 feet by 6 feet. What is its area? |
| Q7 | Word problem — composite/decompose | Sarah's garden is L-shaped: a 3×4 patch plus a 2×3 patch. What is the total area? |
| Q8 | Same-area match | Which two shapes have the SAME area, even though they look different? |
| Q9 | Compare areas | Which shape has the LARGER area? |
| Q10 | Multiplication–area link | 6 × 7 = ___. A rectangle has sides 6 and 7 units — what is its area? |

### 7.3 Question Distribution by Difficulty

| Type | Count | Easy | Medium | Hard |
|---|---|---|---|---|
| Q1 | 10 | 5 | 3 | 2 |
| Q2 | 10 | 5 | 3 | 2 |
| Q3 | 10 | 4 | 4 | 2 |
| Q4 | 10 | 3 | 4 | 3 |
| Q5 | 10 | 5 | 3 | 2 |
| Q6 | 10 | 3 | 4 | 3 |
| Q7 | 10 | 2 | 4 | 4 |
| Q8 | 10 | 4 | 4 | 2 |
| Q9 | 10 | 4 | 3 | 3 |
| Q10 | 10 | 4 | 4 | 2 |
| **Total** | **100** | **39** | **36** | **25** |

### 7.4 Global Names, Objects & Contexts

**Names (rotating pool, globally diverse, matching your "John, Mike, Sarah" direction):**
John, Mike, Sarah, Emma, Liam, Olivia, Noah, Zara, Carlos, Yuki, Amara, Lucas, Priya, Diego

**Objects/contexts (neutral, not tied to one culture):**
bedroom rug, garden patch, mural/mosaic, sticker sheet, chocolate bar, classroom bulletin board, swimming-pool deck, kitchen floor tile, picture-frame mat, quilt square, city park lawn, playground rubber mat

**Unit system:** randomised per question by default (mix of metric `cm²`/`m²` and imperial `in²`/`ft²`), with a Settings toggle to lock the whole session to **Metric only** or **Imperial only** for regional classroom consistency.

### 7.5 Word Problem Formats

**Direct area (multiplication sense):**
> "[Name]'s [object] is [length] [unit] by [width] [unit]. What is its area?"

**Composite (decomposition sense):**
> "[Name]'s [object] is shaped like an L. One part is [l1]×[w1], the other is [l2]×[w2]. What is the total area?"

**Comparison sense:**
> "[Name A]'s [object] covers [area1] square [unit]. [Name B]'s [object] covers [area2] square [unit]. Whose is bigger?"

### 7.6 Distractor Design (Misconception-Aware)

MCQ distractors are not just "nearby numbers" — they specifically encode the two most common Grade-3 area errors, so incorrect answers teach the teacher (and the child, via the hint) *what* went wrong:

| Distractor type | Misconception it represents |
|---|---|
| `length + width` | Confusing area with perimeter-style addition |
| `2 × (length + width)` | Applying the perimeter formula instead of the area formula |
| `length × width ± 1 row/column` | Off-by-one row/column miscount |

---

## 8. Gamification Design

### 8.1 Reward System

| Mechanic | Rule |
|---|---|
| Stars ⭐ | Earned per 10-question world (1–3 stars based on score) |
| XP | 10 XP correct first try · 7 XP second try · 5 XP with hint used |
| Streak 🔥 | Fire counter for consecutive correct answers |
| Streak Bonus | +5 XP per correct answer once streak ≥ 5 |

### 8.2 Badges (Unlockable)

| Badge | Condition |
|---|---|
| 🏅 Area Explorer | Complete Wonder + Story phases |
| 🧱 Tile Master | Complete all 4 Simulation stations |
| 🏆 Area Champion | Score ≥80% on Play phase |
| 💎 Perfect Grid | Score 10/10 in any world |
| 🔥 Streak Star | Achieve a streak of 10 consecutive correct answers |
| 🌟 Full Journey | Complete all 5 phases |
| 🕵️ Grid Detective | Complete Station B with zero wrong picks |
| 🧩 Shape Splitter Pro | Answer 5 composite-shape (Q7) questions correctly |

### 8.3 Feedback Mechanics

✅ **Correct:** bounce animation + mascot happy mood; ElevenLabs: *"Amazing! That's exactly the right area!"* 🎉; XP floats up; streak increments

❌ **Attempt 1 wrong:** gentle shake; ElevenLabs: *"Not quite! Let's look at the tiles again 🧱"*; Hint 1 activates — grid diagram highlighted

❌ **Attempt 2 wrong:** stronger shake + Hint 2 — animated tile-counting walkthrough; ElevenLabs: *"Watch me count the squares! Can you count with me?"*

❌ **Attempt 3 wrong:** answer revealed with animated explanation (mascot explains), no score penalty — encouragement only

No negative scoring, ever. Encouragement-first, matching the reference lesson's philosophy exactly.

### 8.4 World Map (IntelliPlay™ Level Progression)

| World | Theme | Questions | Difficulty focus |
|---|---|---|---|
| 1 | Tile Town Beginnings | 1–10 | Easy, single rectangles ≤12 |
| 2 | Grid Garden | 11–20 | Easy–medium, ≤20 |
| 3 | Mosaic Studio | 21–30 | Medium, rows × columns fluency, ≤30 |
| 4 | Chocolate Factory | 31–40 | Medium, formula fluency, ≤40 |
| 5 | Clubhouse Construction | 41–50 | Medium–hard, real-world word problems, ≤50 |
| 6 | City Block Builders | 51–60 | Hard, composite shapes introduced |
| 7 | Same-Area Safari | 61–70 | Hard, comparison/matching reasoning |
| 8 | Puzzle Park | 71–80 | Hard, reverse find-a-side problems |
| 9 | Global Landmarks Tour | 81–90 | Hard, mixed word problems, diverse global settings |
| 10 | Master Architect Tower | 91–100 | Hardest, mixed types + multi-rectangle composites |

Unlock gate: ≥6/10 correct (1-star minimum) to advance. 3 stars unlocks a hidden 3-question Bonus Challenge per world.

### 8.5 Mascot (LearnFlow AI Companion)

Same cross-lesson Intellia mascot as the reference module, for brand continuity: friendly robot "LearnFlow." Mood states: `idle | curious | happy | thinking | celebrating | encouraging`. Appears at Wonder hook, Story narration, Simulation feedback, and Reflect phase. All mascot speech via ElevenLabs Alice voice (pre-generated `.mp3`).

---

## 9. Audio & Narration Design

### 9.1 ElevenLabs Pipeline (verified configuration, carried over — no custom audio sample supplied)

| Setting | Value |
|---|---|
| Voice Provider | ElevenLabs (ONLY — no browser Web Speech API fallback) |
| Voice Name | Alice (Clear, Engaging Educator) |
| Voice ID | `Xb7hH8MSUJpSbSDYk0k2` |
| Model | `eleven_multilingual_v2` |
| API Key Env Var | `VITE_ELEVENLABS_API_KEY` |

### 9.2 Speech Styles → ElevenLabs Settings

| Style | stability | similarity_boost | style | Use case |
|---|---|---|---|---|
| statement | 0.75 | 0.75 | 0.0 | Story narration, instructions |
| instruction | 0.80 | 0.75 | 0.0 | Simulation station prompts |
| question | 0.60 | 0.80 | 0.3 | Practice question read-aloud |
| encouragement | 0.55 | 0.85 | 0.6 | Correct-answer feedback |
| emphasis | 0.85 | 0.70 | 0.1 | Key vocabulary highlight |
| thinking | 0.65 | 0.80 | 0.2 | Mascot thinking moments |
| celebration | 0.45 | 0.90 | 0.8 | Badge unlock, world complete |

### 9.3 Pre-generated Audio

All phase narration lines (Wonder, Story panels, Simulate instructions, Reflect prompt, badge-unlock messages, world-completion lines) are pre-generated offline via `scripts/generate_audio.js` and stored as static `.mp3` files in `public/assets/audio/`, using the verified naming convention observed in the reference repo: `audio_<slugified_text_snippet>_<index>.mp3`. `audioMap.js` is auto-generated and maps exact text strings → file paths.

### 9.4 Dynamic Generation

Because questions are now procedurally generated (§7.1) rather than a fixed 100-item bank, **all Play-phase question narration is generated dynamically** at runtime (not pre-cached), using an in-memory `elevenLabsCache` to avoid re-fetching identical phrases within a session (e.g., repeated instruction lines). Silent skip — no browser TTS fallback — if `VITE_ELEVENLABS_API_KEY` is absent.

### 9.5 Segment Synchronisation

Narration is parsed as an array of sentence-level segments; while segment *i* plays, segment *i+1* is eagerly preloaded, guaranteeing gap-free multi-sentence narration. HTML5 `Audio` API for playback.

### 9.6 Sample Narration Script (New — Area/Global-name specific)

| Phase | Style | Line |
|---|---|---|
| Wonder | thinking | "Sarah found an old wooden deck. She wants to turn it into a clubhouse — but first she needs to know how much floor there is to cover." |
| Wonder | question | "How can she find out, without a ruler that measures 'space'?" |
| Wonder | encouragement | "Let's find out what area really means!" |
| Story panel 3 | emphasis | "Each one is a unit square. Lay them with no gaps and no overlaps — counting them gives us the area!" |
| Story panel 5 | statement | "Four rows of five is just four times five. Multiplying length by width is a fast way to find area!" |
| Station A instruction | instruction | "Drag the tiles to cover the floor. Make sure there are no gaps and no overlaps!" |
| Correct feedback | celebration | "Amazing! That's exactly the right area! You're an Area Explorer!" |
| Reflect | thinking | "What a journey today! Can you find something in your room and figure out its area?" |

> Audio Script Parity Rule applies (see §11.4): every narrated string must match the on-screen text exactly, including punctuation.

---

## 10. UX & Visual Design Requirements

### 10.1 Visual Theme

**Brand:** Intellia SG — Think. Explore. Become.
**Reference UI (strict mirror):** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`

**Colours** — core brand palette carried over unchanged for consistency, plus one new topic-specific accent:

| Role | Colour | Notes |
|---|---|---|
| Primary Blue | `#4A90D9` | Carried over from reference brand |
| Accent Gold | `#F5B841` | Rewards, stars, XP |
| Coral/Red | `#FF6B6B` | Wrong-answer shake state |
| **New — Tile Green** | `#5FBF7A` | Filled grid cells / successful tiling states (Area-specific addition) |
| **New — Grid Line Grey** | `#B8C4D9` | Unit-square gridlines, unobtrusive |
| Card background | `#FFFFFF` | Soft drop shadows |

**Typography:** Rounded, playful — Nunito or Fredoka One (same as reference)
**Illustrations:** Cartoon-style, globally-neutral settings (backyard, garden, classroom, park) rather than one region's imagery

### 10.2 Layout Structure (mirrors equal-tau.vercel.app exactly)

| Region | Content |
|---|---|
| Top Bar | Intellia logo · Lesson title "Area Explorers" · 5-phase dot tracker |
| Main Area | Phase content (fills screen, responsive, smooth phase transitions) |
| Bottom Bar | XP counter · Star count · Streak fire · Phase navigation arrows |
| Sidebar | Hidden on mobile; shown on tablet+ as vertical phase map |

### 10.3 Area Grid Diagram — Primary Visual Component

Used throughout all phases (the Area-topic equivalent of the reference's Equal Group Diagram). Visual spec:

- A grid of `rows × columns` unit-square cells, each cell a small rounded square
- Filled cells animate in with a staggered "tile drop" (count-up animation, ~80ms per cell)
- Composite shapes (Station D, Q7/Q9): each constituent rectangle renders in a distinct pastel hue so the decomposition is visually obvious
- Missing value (in fill-blank contexts) shown as a dashed-border ghost row/column with "?"
- Label underneath: `"4 × 5 = 20 square units"` (or `"?"` where the missing value belongs)

### 10.4 Accessibility

- Minimum 44×44px tap targets on all interactive elements
- WCAG AA colour contrast throughout
- All narration via ElevenLabs (consistent premium voice)
- Keyboard navigable (Tab + Enter)
- No mandatory time pressure (optional timer toggle in challenge mode only)
- Every drag interaction has a tap+tap fallback

### 10.5 Responsive Design

Primary: iPad/tablet (768px+, classroom context) · Secondary: Desktop (1024px+) · Tertiary: Mobile (375px+, stacked single-column)

---

## 11. Content Requirements

### 11.1 Simulation Visuals

Grid diagrams: rounded-square SVG cells; tile pool: colourful draggable unit squares (🧱🌻🎨🍫 theme skins rotated per session); Station B cards: 4 grid-paper arrangement cards; Station D: two-colour split rectangles.

### 11.2 Question Bank Coverage

All 10 generator types must be exercised at least once per 100-question session; generators must guarantee an MCQ's correct answer is always included in its options, with no duplicate options; generated sessions must produce zero duplicate question instances within the same session (dedup by rendered value-set, not just id).

### 11.3 Word Problem Templates

See §7.5 — three sentence templates (direct, composite, comparison), each parameterised by name/object/unit pools (§7.4).

### 11.4 Audio Script Parity (1:1 Strict Parity Rule)

Every on-screen narrated string must match its corresponding audio-generation phrase exactly — same words, same punctuation. Any UI text change requires updating both `generate_audio.js` and the React component text together (carried over unchanged from the reference TRD's rule, since it is topic-agnostic).

---

## 12. Success Criteria (v1.0)

| Criterion | Target |
|---|---|
| All 4 simulation stations functional | ✅ Required |
| All 5 phases navigable end-to-end | ✅ Required |
| Question generators produce valid, de-duplicated 100-question sessions | ✅ Required |
| Gamification (XP, stars, 8 badges) working | ✅ Required |
| World map 10-world progression logic correct | ✅ Required |
| ElevenLabs audio plays for all phase narration + dynamic questions | ✅ Required |
| Mobile/tablet responsive layout | ✅ Required |
| Global curriculum alignment traceable (§4.2 table) for every LO | ✅ Required |
| Loads in < 3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible | ✅ Required |
| UI matches equal-tau.vercel.app structure | ✅ Required |
| Hosted correctly at intelliasg.com lesson URL | ✅ Required |

---

## 13. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student login / account persistence across devices
- Multiplayer or class competition features
- Parent progress-report emails
- Print worksheet generation
- Perimeter as a standalone lesson (companion module, not this one — though comparison reasoning appears in Q8/Q9)
- Volume/3D measurement (future Grade-4/5 module)
- "Area vs. Perimeter Race" mini-game and free-play "Build-Your-Own-Room" designer (§6.4 v2 roadmap ideas)
- Assessment against a full curriculum test-engine

---

**Document Version:** 1.0 | July 2026
**Product:** Intellia SG — Grade 3 Math, Geometry & Measurement Unit
**Lesson Title:** Area Explorers — Measuring Space with Square Units
**Curricula Referenced:** US Common Core (3.MD.C.5–8), UK National Curriculum (Year 4), Singapore MOE (Primary 3), CBSE/NCERT (Class 3–5), Australian Curriculum v9 (Year 3–4), Cambridge Primary (Stage 3–4)
**Reference UI:** `https://equal-tau.vercel.app/`
**Reference Repo:** `https://github.com/dsamyak/equal`
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`)
**Parent Course Page:** `https://intelliasg.com/courses/grade-3-math/`
**Lesson URL:** `https://intelliasg.com/courses/grade-3-math/lessons/area-square-units/`
**Companion Document:** `area-square-units-grade3-trd.md`
