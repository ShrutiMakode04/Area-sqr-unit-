// ──────────────────────────────────────────────────
// Question Bank — Area using Square Units
// 5 Distinct Worlds, 10 Questions Each
// ──────────────────────────────────────────────────

const sgNames = ['Wei Ming','Priya','Raju','Ahmad','Mia','Jun','Siti','Ryan','Xiao Ling','Aisha'];
const femaleNames = ['Priya','Mia','Siti','Xiao Ling','Aisha'];
const emojis = ['🍓','⭐','🍪','🐟','🎈','🍎','📚','🧁','🥭','✏️'];

export function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

export function generateDistractors(correct, min = 0, max = 50, count = 3) {
  const distractors = new Set();
  const offsets = [-3, -2, -1, 1, 2, 3, 4, 5];
  shuffleArray(offsets).forEach(offset => {
    const d = correct + offset;
    if (d > min && d <= max && d !== correct && distractors.size < count) distractors.add(d);
  });
  while (distractors.size < count) {
    const d = correct + (distractors.size + 1);
    if (d <= max && d !== correct) distractors.add(d);
    else {
      const d2 = correct - (distractors.size + 1);
      if (d2 > min && d2 !== correct) distractors.add(d2);
    }
  }
  return shuffleArray([correct, ...distractors]);
}

// ──────────────────────────────────────────────────
// GENERATORS
// ──────────────────────────────────────────────────

function genVisualGrid(id, w) {
  const wNum = randInt(2, 5);
  const hNum = randInt(2, 5);
  const total = wNum * hNum;
  return {
    id, type: 'visual_grid', difficulty: 1, world: w,
    numGroups: hNum, groupSize: wNum, total, missingSlot: 'total',
    questionText: `Look at this grid. It has ${hNum} rows and ${wNum} columns. What is its total Area?`,
    visual: 'groupDiagram', objectEmoji: '⬛',
    hint1: `Count all the square units inside the grid.`,
    hint2: `Multiply the rows by the columns: ${hNum} x ${wNum} = ?`,
    explanation: `The area is ${hNum} rows of ${wNum}, which is exactly ${total} square units.`,
    options: generateDistractors(total, 1, 30, 3),
    correctAnswer: total,
  };
}

function genTrueFalse(id, w) {
  const wNum = randInt(2, 6);
  const hNum = randInt(2, 6);
  const total = wNum * hNum;
  const isTrue = Math.random() > 0.5;
  const shownTotal = isTrue ? total : total + pick([-2, -1, 1, 2]);
  return {
    id, type: 'true_false', difficulty: 2, world: w,
    numGroups: hNum, groupSize: wNum, total, missingSlot: 'none', isTrue,
    questionText: `True or False: A rectangle with ${hNum} rows and ${wNum} columns has an Area of ${shownTotal} square units.`,
    visual: 'sentence', objectEmoji: '⭐',
    hint1: `Check the math! What is ${hNum} times ${wNum}?`,
    hint2: `${hNum} rows of ${wNum} equals ${total}. Does that match ${shownTotal}?`,
    explanation: `${hNum} rows of ${wNum} is exactly ${total} square units. So the statement is ${isTrue ? 'True' : 'False'}!`,
    options: ['True', 'False'],
    correctAnswer: isTrue ? 'True' : 'False',
  };
}

function genMissingDim(id, w) {
  const wNum = randInt(2, 5);
  const hNum = randInt(2, 5);
  const total = wNum * hNum;
  const missingWidth = Math.random() > 0.5;
  return {
    id, type: 'missing_dim', difficulty: 2, world: w,
    numGroups: hNum, groupSize: wNum, total, missingSlot: missingWidth ? 'groupSize' : 'numGroups',
    questionText: `A rectangle has a total Area of ${total} square units. It is ${missingWidth ? hNum + " units tall (rows)" : wNum + " units wide (columns)"}. What is the missing dimension?`,
    visual: 'sentence', objectEmoji: '⬛',
    hint1: `Think of division: ${total} ÷ ${missingWidth ? hNum : wNum} = ?`,
    hint2: `What number times ${missingWidth ? hNum : wNum} gives you ${total}?`,
    explanation: `Because ${hNum} x ${wNum} = ${total}, the missing dimension is ${missingWidth ? wNum : hNum}.`,
    options: generateDistractors(missingWidth ? wNum : hNum, 1, 10, 3),
    correctAnswer: missingWidth ? wNum : hNum,
  };
}

function genWordProblem(id, w) {
  const wNum = randInt(2, 5);
  const hNum = randInt(2, 5);
  const total = wNum * hNum;
  const name = pick(sgNames);
  return {
    id, type: 'word_problem', difficulty: 3, world: w,
    numGroups: hNum, groupSize: wNum, total, missingSlot: 'total',
    questionText: `${name} is painting a rectangular wall. The wall is ${hNum} units high and ${wNum} units wide. What is the total Area of the wall?`,
    visual: 'sentence', objectEmoji: '🎨',
    hint1: `Imagine a grid that is ${hNum} by ${wNum}.`,
    hint2: `Multiply the height by the width to find the area!`,
    explanation: `${name}'s wall is ${hNum} rows of ${wNum}, giving a total Area of ${total} square units.`,
    options: generateDistractors(total, 1, 30, 3),
    correctAnswer: total,
  };
}

function genCompare(id, w) {
  const w1 = randInt(2, 4);
  const h1 = randInt(2, 4);
  let w2 = randInt(2, 4);
  let h2 = randInt(2, 4);
  while (w1*h1 === w2*h2) {
    w2 = randInt(2,5);
    h2 = randInt(2,5);
  }
  const area1 = w1 * h1;
  const area2 = w2 * h2;
  const largest = area1 > area2 ? 'Shape A' : 'Shape B';
  return {
    id, type: 'compare_area', difficulty: 3, world: w,
    numGroups: h1, groupSize: w1, total: area1, missingSlot: 'none',
    questionText: `Shape A is ${h1}x${w1}. Shape B is ${h2}x${w2}. Which shape has the larger Area?`,
    visual: 'sentence', objectEmoji: '📏',
    hint1: `Calculate the Area of Shape A (${h1}x${w1}) and Shape B (${h2}x${w2}).`,
    hint2: `Shape A Area = ${area1}. Shape B Area = ${area2}. Which is bigger?`,
    explanation: `Shape A has an Area of ${area1}. Shape B has an Area of ${area2}. Therefore, ${largest} is larger!`,
    options: ['Shape A', 'Shape B'],
    correctAnswer: largest,
  };
}

// ──────────────────────────────────────────────────
// SESSION GENERATION
// ──────────────────────────────────────────────────

export function generateSessionQuestions() {
  const finalBank = [];
  let qid = 1;

  // We need 5 worlds * 8 mixed questions = 40 mixed questions
  // We have 4 mixed generators: genVisualGrid, genMissingDim, genWordProblem, genCompare
  const mixedGenerators = [genVisualGrid, genMissingDim, genWordProblem, genCompare];
  const allMixed = [];
  
  // Generate 10 questions of each mixed type to get 40 total
  mixedGenerators.forEach((gen, gi) => {
    for (let i = 0; i < 10; i++) {
      allMixed.push(gen(`Q_Mixed_${gi}_${i}`, -1));
    }
  });
  shuffleArray(allMixed);

  // We need 5 worlds * 2 True/False = 10 True/False questions
  const allTF = [];
  for (let i = 0; i < 10; i++) {
    allTF.push(genTrueFalse(`Q_TF_${i}`, -1));
  }
  shuffleArray(allTF);

  for (let w = 0; w < 5; w++) {
    const worldQuestions = [];
    
    // Add exactly 8 mixed pattern questions
    for (let i = 0; i < 8; i++) {
      worldQuestions.push(allMixed.pop());
    }
    
    // Add exactly 2 True/False questions
    for (let i = 0; i < 2; i++) {
      worldQuestions.push(allTF.pop());
    }
    
    shuffleArray(worldQuestions);
    worldQuestions.forEach(q => {
      q.world = w;
      q.id = `Q_W${w}_${qid++}`;
      finalBank.push(q);
    });
  }

  return finalBank;
}

export { sgNames };
