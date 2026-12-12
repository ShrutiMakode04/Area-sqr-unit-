const fs = require('fs');

function replaceInFile(filepath, oldText, newText) {
    if (!fs.existsSync(filepath)) return;
    let content = fs.readFileSync(filepath, 'utf-8');
    content = content.split(oldText).join(newText);
    fs.writeFileSync(filepath, content, 'utf-8');
}

let q = 'src/utils/questionBank.js';

// General terms
replaceInFile(q, 'Equal Groups', 'Area using Square Units');
replaceInFile(q, 'equal groups', 'perfect rectangles');

// genQ1
replaceInFile(q, 'There are ${numGroups} groups. Each group has ${groupSize} ${emoji}. How many ${emoji} altogether?', 'There is a rectangle with ${numGroups} rows. Each row has ${groupSize} square units. What is the total area in square units?');
replaceInFile(q, 'Count the ${emoji} in each group', 'Count the square units in each row');
replaceInFile(q, 'count all ${numGroups} groups', 'count all ${numGroups} rows');
replaceInFile(q, '${numGroups} groups of ${groupSize} equals', 'An area with ${numGroups} rows of ${groupSize} equals');

// genQ2
replaceInFile(q, 'Which shows ${numGroups} groups of ${groupSize}?', 'Which shows an area of ${numGroups} rows of ${groupSize}?');
replaceInFile(q, 'groups of', 'rows of'); // This will catch the options too
replaceInFile(q, 'exactly ${numGroups} circles with ${groupSize} items each', 'exactly ${numGroups} rows with ${groupSize} square units each');
replaceInFile(q, 'Count the groups first, then count the items inside each group', 'Count the rows first, then count the square units inside each row');
replaceInFile(q, '${numGroups} circles each with', '${numGroups} rows each with');

// genQ3, genQ4, genQ5 (The 'groups of' replacement already handles most, let's just make sure)
replaceInFile(q, 'Share ${total} equally into ${numGroups} groups', 'Divide the area of ${total} into ${numGroups} equal rows');
replaceInFile(q, 'If ${numGroups} groups make ${total}, how many in each group?', 'If ${numGroups} rows make an area of ${total}, how many units in each row?');
replaceInFile(q, '${total} shared into ${numGroups} groups gives ${groupSize} in each group', 'An area of ${total} divided into ${numGroups} rows gives ${groupSize} in each row');

replaceInFile(q, 'How many times does ${groupSize} fit into ${total}?', 'How many rows of ${groupSize} make an area of ${total}?');
replaceInFile(q, '${total} divided into groups of ${groupSize} gives ${numGroups} groups', 'An area of ${total} divided into rows of ${groupSize} gives ${numGroups} rows');

// genQ6 & genQ7 (Word problems)
replaceInFile(q, '${name} puts ${groupSize} ${obj} on each ${container}. ${pronoun(name)} has ${numGroups} ${container}s. How many ${obj} altogether?', '${name} is tiling a floor. ${pronoun(name)} places ${groupSize} square tiles in each row. If there are ${numGroups} rows, what is the total area?');
replaceInFile(q, 'Draw ${numGroups} circles. Put ${groupSize} ${obj} in each one.', 'Draw a grid with ${numGroups} rows and ${groupSize} columns.');
replaceInFile(q, '${name} has ${total} ${obj} altogether.', 'The total area is ${total} square units.');

replaceInFile(q, '${name} has ${total} ${obj}. ${pronoun(name)} shares them equally into ${numGroups} ${container}s. How many ${obj} does each ${container} get?', '${name} has a rectangular garden with an area of ${total} square units. It has ${numGroups} equal rows. How many square units are in each row?');
replaceInFile(q, 'Draw ${numGroups} ${container}s. Share ${total} ${obj} equally.', 'Draw ${numGroups} rows. Divide the ${total} units equally.');
replaceInFile(q, '${total} shared into ${numGroups} equal groups. Count: ${groupSize} in each!', '${total} divided into ${numGroups} rows. That is ${groupSize} in each row!');
replaceInFile(q, '${total} shared equally into ${numGroups} groups gives ${groupSize} in each group.', 'An area of ${total} divided into ${numGroups} rows gives ${groupSize} in each row.');

// genQ9
replaceInFile(q, 'Which picture shows perfect rectangles?', 'Which picture shows a perfect rectangle area?');
replaceInFile(q, 'All groups have', 'All rows have');
replaceInFile(q, 'Groups have', 'Rows have');
replaceInFile(q, 'perfect rectangles means every group has the same number.', 'A perfect rectangle means every row has the same number of square units.');
replaceInFile(q, 'Count each group carefully. Which has the same in every group?', 'Count each row carefully. Which has the same in every row?');
replaceInFile(q, 'perfect rectangles means all groups have the same number', 'A perfect rectangle means all rows have the same number');
replaceInFile(q, 'All rows have', 'All rows have'); // Just in case
replaceInFile(q, 'different amounts', 'different amounts of units');

// genQ10
replaceInFile(q, 'groups of', 'rows of');

console.log("Patch 3 complete!");
