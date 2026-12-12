const fs = require('fs');

function replaceInFile(filepath, oldText, newText) {
    if (!fs.existsSync(filepath)) return;
    let content = fs.readFileSync(filepath, 'utf-8');
    content = content.split(oldText).join(newText);
    fs.writeFileSync(filepath, content, 'utf-8');
}

// App.jsx
replaceInFile('src/App.jsx', 'Equal Groups', 'Area using Square Unit');

// IntroScreen.jsx
replaceInFile('src/components/IntroScreen.jsx', 'Welcome to Equal Groups!', 'Welcome to Area Explorers!');
replaceInFile('src/components/IntroScreen.jsx', 'Today, we are going to learn about Equal Groups for multiplication and division.', 'Today, we are going to learn about Area using square units from Geometry.');
replaceInFile('src/components/IntroScreen.jsx', 'Are you ready to explore equal groups and solve some fun puzzles?', 'Are you ready to explore area and solve some fun puzzles?');
replaceInFile('src/components/IntroScreen.jsx', '✖️', '⬛');
replaceInFile('src/components/IntroScreen.jsx', '➗', '⬜');

// WonderPhase.jsx
replaceInFile('src/components/WonderPhase.jsx', 'Equal Groups', 'Area');
replaceInFile('src/components/WonderPhase.jsx', 'Mia has 12 strawberries and 3 plates. Can she put the same number of strawberries on each plate?', 'Look at this rectangular rug. How much flat space does it cover on the floor?');
replaceInFile('src/components/WonderPhase.jsx', 'When every group gets the same amount, we call them', 'When we measure the flat space inside a shape, we call it');
replaceInFile('src/components/WonderPhase.jsx', 'There are 4 tables. Each table has 3 bowls. How many bowls are there in total?', 'The rug is 4 units long and 3 units wide. How many square units cover it?');
replaceInFile('src/components/WonderPhase.jsx', 'Equal groups help us count lots of things quickly!', 'Square units help us measure area perfectly!');

// StoryPhase.jsx
replaceInFile('src/components/StoryPhase.jsx', 'story_strawberries.png', 'story_square_unit_1783155002486.png');
replaceInFile('src/components/StoryPhase.jsx', 'story_hawker.png', 'story_picnic_blanket_1783155147460.png');
replaceInFile('src/components/StoryPhase.jsx', 'story_sharing.png', 'story_chocolate_bar_1783155190709.png');
replaceInFile('src/components/StoryPhase.jsx', 'story_multiply.png', 'story_floor_tiles_1783155243179.png');
replaceInFile('src/components/StoryPhase.jsx', 'story_counting.png', 'story_garden_plots_1783155323524.png');

replaceInFile('src/components/StoryPhase.jsx', 'Mia has twelve strawberries. She wants to put them onto three plates equally.', 'Meet the Square Unit! It is a special square where every side is exactly 1 unit long.');
replaceInFile('src/components/StoryPhase.jsx', "Can she do it? How many strawberries will go on each plate?", 'We use these square units to measure the Area of flat shapes.');
replaceInFile('src/components/StoryPhase.jsx', "Let\\'s find out what Equal Groups really means!", "Let's find out how to measure Area!");
replaceInFile('src/components/StoryPhase.jsx', "Let's find out what Equal Groups really means!", "Let's find out how to measure Area!");

replaceInFile('src/components/StoryPhase.jsx', 'Wei Ming visits the hawker centre with his family.', 'Look at this colorful picnic blanket on the grass.');
replaceInFile('src/components/StoryPhase.jsx', 'There are three tables. Each table has four bowls of noodles.', 'To find its area, we can count the bright square patches it is made of.');
replaceInFile('src/components/StoryPhase.jsx', 'Every table gets the same number of bowls. That is an equal group!', 'Counting the patches gives us the total area of the blanket.');
replaceInFile('src/components/StoryPhase.jsx', 'Three groups of four. Count with me: four, eight, twelve.', 'Or look at this giant chocolate bar! It is divided into perfect square pieces.');
replaceInFile('src/components/StoryPhase.jsx', 'When every group has the same number, we call them equal groups.', 'Counting the square pieces gives us the total area of the chocolate bar.');

replaceInFile('src/components/StoryPhase.jsx', "Now Wei Ming's family shares ten apples equally in two bags.", 'When laying down tiles on a floor, each tile acts like a square unit.');
replaceInFile('src/components/StoryPhase.jsx', "Now Wei Ming\\'s family shares ten apples equally in two bags.", 'When laying down tiles on a floor, each tile acts like a square unit.');
replaceInFile('src/components/StoryPhase.jsx', 'Each bag gets two apples. Fair sharing means equal groups.', 'Covering the flat space completely helps us measure the area.');

replaceInFile('src/components/StoryPhase.jsx', 'Equal groups help us multiply! Three groups of four is twelve (3 x 4 = 12).', 'Even in a garden! Measuring area is just counting how many square units fit inside a shape.');
replaceInFile('src/components/StoryPhase.jsx', 'That is called repeated addition!', 'Without any gaps or overlaps, we find the total Area!');
replaceInFile('src/components/StoryPhase.jsx', 'And when we share equally, that is the start of division!', 'Now you know what Area is and how we measure it!');

// ReflectPhase.jsx
replaceInFile('src/components/ReflectPhase.jsx', 'Equal Groups', 'Area using Square Units');
replaceInFile('src/components/ReflectPhase.jsx', 'What did you learn about equal groups?', 'What did you learn about Area?');
replaceInFile('src/components/ReflectPhase.jsx', 'How confident do you feel about equal groups?', 'How confident do you feel about Area?');

// PlayPhase.jsx
replaceInFile('src/components/PlayPhase.jsx', 'Equal Groups Map', 'Area Map');

console.log("Patching complete!");
