const fs = require('fs');
function replaceInFile(filepath, oldText, newText) {
    if (!fs.existsSync(filepath)) return;
    let content = fs.readFileSync(filepath, 'utf-8');
    content = content.split(oldText).join(newText);
    fs.writeFileSync(filepath, content, 'utf-8');
}

// SimulatePhase.jsx
let f = 'src/components/SimulatePhase.jsx';
replaceInFile(f, 'Build Equal Groups', 'Build Area');
replaceInFile(f, 'Spot Equal Groups', 'Spot the Area');
replaceInFile(f, 'Spot the Equal Group', 'Spot the Rectangular Area');
replaceInFile(f, 'Number Sentence', 'Area Sentence');
replaceInFile(f, '🍓', '⬛');
replaceInFile(f, 'groups of', 'rows of');
replaceInFile(f, 'groups', 'rows');
replaceInFile(f, 'groupSize', 'cols');
replaceInFile(f, 'numGroups', 'numRows');
replaceInFile(f, 'in each of the', 'square units in each of the');
replaceInFile(f, 'Tap a circle to add!', 'Tap a row to add square units!');
replaceInFile(f, 'Which arrangement shows <strong style={{ color: \'var(--gold)\' }}>equal groups</strong>?', 'Which arrangement shows a <strong style={{ color: \'var(--gold)\' }}>perfect rectangle</strong>?');
replaceInFile(f, 'That is the equal group!', 'That is a perfect rectangle area!');
replaceInFile(f, '✅ Equal!', '✅ Rectangle!');
replaceInFile(f, 'equal groups', 'rows');

// index.css - Change group-circle to be a square/rectangle
let c = 'src/index.css';
replaceInFile(c, '.group-circle {', '.group-circle { border-radius: 8px !important; min-height: 80px; align-items: flex-start; justify-content: flex-start; ');
replaceInFile(c, 'border-radius: 50%;', 'border-radius: 8px;'); // Fix any remaining circles in .group-circle

// PlayPhase.jsx
let p = 'src/components/PlayPhase.jsx';
replaceInFile(p, 'Equal Groups', 'Area');
replaceInFile(p, 'groups of', 'rows of');
replaceInFile(p, 'groups', 'rows');
replaceInFile(p, 'groupSize', 'cols');
replaceInFile(p, 'numGroups', 'numRows');

// EqualGroupDiagram.jsx
let e = 'src/components/EqualGroupDiagram.jsx';
replaceInFile(e, 'group-circle', 'group-rect');
replaceInFile(e, 'numGroups', 'numRows');
replaceInFile(e, 'groupSize', 'cols');
replaceInFile(e, 'groups of', 'rows of');

// IntroScreen.jsx
let i = 'src/components/IntroScreen.jsx';
replaceInFile(i, 'equal groups', 'area');
replaceInFile(i, 'Equal Groups', 'Area using Square Unit');

console.log("Patch 2 complete!");
