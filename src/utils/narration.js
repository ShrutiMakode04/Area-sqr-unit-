// ──────────────────────────────────────────────────
// Narration Scripts — Area Using Square Units
// ──────────────────────────────────────────────────

import { say, ask, cheer, emphasize, think, celebrate, instruct, pause } from './audio';

// ─── INTRO SCREEN ────────────────────────────────
export function introNarration() {
  return [
    say("Welcome to the world of flat shapes!"),
    say("Let's discover how much space they cover by counting magical square tiles."),
  ];
}

// ─── WONDER PHASE ────────────────────────────────
export function wonderNarration(questionText, subtext) {
  // Reads the full wonder text
  return [
    ask(questionText),
    say(subtext),
  ];
}

export function wonderDiscoverNarration() {
  return [];
}

// ─── STORY PHASE ─────────────────────────────────
export function getStoryNarration(slideIndex) {
  switch (slideIndex) {
    case 0:
      return [
        say("This is a Square Unit! It is a special square where every side is exactly 1 unit long. We use these to measure the Area of flat shapes."),
        say("A perfect square for measuring!"),
      ];
    case 1:
      return [
        say("Look at this colorful picnic blanket on the grass. To find its area, we can count the bright square patches it is made of. Every patch is a square unit!"),
        say("Count the patches to find the Area!"),
      ];
    case 2:
      return [
        say("Look at this giant chocolate bar! It is divided into perfect square pieces. Counting the square pieces gives us the total area of the chocolate bar."),
        say("Square pieces cover the whole shape!"),
      ];
    case 3:
      return [
        say("When laying down tiles on a floor, each tile acts like a square unit. Covering the flat space completely without gaps helps us measure the area."),
        say("No gaps, no overlaps!"),
      ];
    case 4:
      return [
        say("Even in a garden! Measuring area is just counting how many square units fit inside a shape. Now you know what Area is and how we measure it!"),
        say("Count rows and columns!"),
      ];
    default:
      return [];
  }
}

// ─── SIMULATE PHASE ──────────────────────────────
export function simulateStation1Intro() {
  return [];
}

export function simulateStation2Intro() {
  return [];
}

export function simulateStation3Intro() {
  return [];
}

export function simulateAllComplete() {
  return [];
}

// ─── PLAY PHASE ──────────────────────────────────
export function playWorldIntro(worldName) {
  return [
    say("Welcome to the Play Phase! Choose a world and complete the challenges!"),
  ];
}

export function playReadQuestion(questionText) {
  // Purposely empty to not read play phase questions
  return [];
}

export function playCorrectNarration(streak = 0) {
  return [];
}

export function playWrongNarration() {
  return [];
}

export function playWorldComplete(worldName, score, total) {
  return [];
}

// ─── REFLECT PHASE ───────────────────────────────
export function reflectIntroNarration() {
  return [
    ask("What did you learn about Area?"),
  ];
}

export function reflectCorrectNarration() {
  return [
    cheer("That is correct!"),
  ];
}

export function reflectWrongNarration() {
  return [
    say("Not quite, but that is okay! Keep thinking about Area."),
  ];
}

export function reflectConfidenceNarration() {
  return [
    ask("How confident do you feel about measuring Area?"),
  ];
}

export function reflectCertificateNarration(pct) {
  return [
    say(`Congratulations! You scored ${Math.round(pct)} percent. You are an Area Master!`),
  ];
}
