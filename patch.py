import os
import re

def replace_in_file(filepath, old, new):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    content = content.replace(old, new)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

# App.jsx
replace_in_file('src/App.jsx', 'Equal Groups', 'Area using Square Unit')

# IntroScreen.jsx
replace_in_file('src/components/IntroScreen.jsx', 'Welcome to Equal Groups!', 'Welcome to Area Explorers!')
replace_in_file('src/components/IntroScreen.jsx', 'Today, we are going to learn about Equal Groups for multiplication and division.', 'Today, we are going to learn about Area using square units from Geometry.')
replace_in_file('src/components/IntroScreen.jsx', 'Are you ready to explore equal groups and solve some fun puzzles?', 'Are you ready to explore area and solve some fun puzzles?')
replace_in_file('src/components/IntroScreen.jsx', '??', '?')
replace_in_file('src/components/IntroScreen.jsx', '?', '?')

# WonderPhase.jsx
replace_in_file('src/components/WonderPhase.jsx', 'Equal Groups', 'Area')
replace_in_file('src/components/WonderPhase.jsx', 'Mia has 12 strawberries and 3 plates. Can she put the same number of strawberries on each plate?', 'Look at this rectangular rug. How much flat space does it cover on the floor?')
replace_in_file('src/components/WonderPhase.jsx', 'When every group gets the same amount, we call them', 'When we measure the flat space inside a shape, we call it')
replace_in_file('src/components/WonderPhase.jsx', 'Equal Groups', 'Area')
replace_in_file('src/components/WonderPhase.jsx', 'There are 4 tables. Each table has 3 bowls. How many bowls are there in total?', 'The rug is 4 units long and 3 units wide. How many square units cover it?')
replace_in_file('src/components/WonderPhase.jsx', 'Equal groups help us count lots of things quickly!', 'Square units help us measure area perfectly!')

# StoryPhase.jsx
replace_in_file('src/components/StoryPhase.jsx', 'story_strawberries.png', 'story_square_unit_1783155002486.png')
replace_in_file('src/components/StoryPhase.jsx', 'story_hawker.png', 'story_picnic_blanket_1783155147460.png')
replace_in_file('src/components/StoryPhase.jsx', 'story_sharing.png', 'story_chocolate_bar_1783155190709.png')
replace_in_file('src/components/StoryPhase.jsx', 'story_multiply.png', 'story_floor_tiles_1783155243179.png')
replace_in_file('src/components/StoryPhase.jsx', 'story_counting.png', 'story_garden_plots_1783155323524.png')
replace_in_file('src/components/StoryPhase.jsx', 'Mia has twelve strawberries. She wants to put them onto three plates equally.', 'Meet the Square Unit! It is a special square where every side is exactly 1 unit long.')
replace_in_file('src/components/StoryPhase.jsx', 'Can she do it? How many strawberries will go on each plate?', 'We use these square units to measure the Area of flat shapes.')
replace_in_file('src/components/StoryPhase.jsx', 'Let\\'s find out what Equal Groups really means!', 'Let\\'s find out how to measure Area!')
replace_in_file('src/components/StoryPhase.jsx', 'Wei Ming visits the hawker centre with his family.', 'Look at this colorful picnic blanket on the grass.')
replace_in_file('src/components/StoryPhase.jsx', 'There are three tables. Each table has four bowls of noodles.', 'To find its area, we can count the bright square patches it is made of.')
replace_in_file('src/components/StoryPhase.jsx', 'Every table gets the same number of bowls. That is an equal group!', 'Counting the patches gives us the total area of the blanket.')
replace_in_file('src/components/StoryPhase.jsx', 'Three groups of four. Count with me: four, eight, twelve.', 'Or look at this giant chocolate bar! It is divided into perfect square pieces.')
replace_in_file('src/components/StoryPhase.jsx', 'When every group has the same number, we call them equal groups.', 'Counting the square pieces gives us the total area of the chocolate bar.')
replace_in_file('src/components/StoryPhase.jsx', 'Now Wei Ming\\'s family shares ten apples equally in two bags.', 'When laying down tiles on a floor, each tile acts like a square unit.')
replace_in_file('src/components/StoryPhase.jsx', 'Each bag gets two apples. Fair sharing means equal groups.', 'Covering the flat space completely helps us measure the area.')
replace_in_file('src/components/StoryPhase.jsx', 'Equal groups help us multiply! Three groups of four is twelve (3 x 4 = 12).', 'Even in a garden! Measuring area is just counting how many square units fit inside a shape.')
replace_in_file('src/components/StoryPhase.jsx', 'That is called repeated addition!', 'Without any gaps or overlaps, we find the total Area!')
replace_in_file('src/components/StoryPhase.jsx', 'And when we share equally, that is the start of division!', 'Now you know what Area is and how we measure it!')

# ReflectPhase.jsx
replace_in_file('src/components/ReflectPhase.jsx', 'Equal Groups', 'Area using Square Units')
replace_in_file('src/components/ReflectPhase.jsx', 'What did you learn about equal groups?', 'What did you learn about Area?')
replace_in_file('src/components/ReflectPhase.jsx', 'How confident do you feel about equal groups?', 'How confident do you feel about Area?')

# PlayPhase.jsx
replace_in_file('src/components/PlayPhase.jsx', 'Equal Groups Map', 'Area Map')

