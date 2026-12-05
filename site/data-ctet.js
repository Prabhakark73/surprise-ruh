/* CTET practice bank: ORIGINAL questions written in the CTET pattern (not copied from CBSE papers).
   Row format: [subject, topic, question, [4 options], correctIndex, one-line explanation]
   Subjects: M = Maths, S = Science/EVS, C = Child Development, P = Pedagogy.
   Days 1-6 count towards the goal (15 questions each). Day 7 = five gentle confidence cards. */
window.CTET = {
  subjects: { M: "Maths", S: "Science", C: "Child Development", P: "Pedagogy" },
  days: {
    1: [
      ["C", "Piaget", "According to Piaget, object permanence develops in which stage?", ["Sensorimotor", "Pre-operational", "Concrete operational", "Formal operational"], 0, "Babies in the sensorimotor stage (0-2 years) learn that things still exist when hidden. That is why peek-a-boo works."],
      ["M", "Fractions", "Operation Laddoo: if you eat 3/4 of 80 laddoos (no judgement), how many did you eat?", ["20", "40", "60", "64"], 2, "80 / 4 = 20 is one quarter, so three quarters = 20 x 3 = 60."],
      ["S", "Plants", "Which gas do plants take in from the air for photosynthesis?", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], 1, "Plants take in carbon dioxide and water, and use sunlight to make glucose and release oxygen."],
      ["M", "LCM and HCF", "The LCM of 12 and 18 is", ["24", "36", "48", "72"], 1, "12 = 2x2x3 and 18 = 2x3x3. Take the highest powers: 2x2 x 3x3 = 36."],
      ["S", "Matter", "Change of a liquid into vapour at any temperature below its boiling point is called", ["Condensation", "Evaporation", "Sublimation", "Melting"], 1, "Evaporation happens at the surface of a liquid at all temperatures. Boiling happens throughout, only at the boiling point."],
      ["C", "Vygotsky", "The 'Zone of Proximal Development' was proposed by", ["Piaget", "Vygotsky", "Skinner", "Pavlov"], 1, "ZPD is the gap between what a child can do alone and what she can do with help. Good teachers work inside this zone."],
      ["M", "Number sense", "Which of these numbers is divisible by 9?", ["2,356", "3,461", "4,563", "5,782"], 2, "A number is divisible by 9 if its digit sum is. 4+5+6+3 = 18, and 18 is a multiple of 9."],
      ["S", "Electricity", "Which of these is a good conductor of electricity?", ["Rubber", "Plastic", "Copper", "Dry wood"], 2, "Metals such as copper have free electrons, so current flows easily."],
      ["M", "Profit and loss", "A shopkeeper buys a pen for Rs 40 and sells it for Rs 50. His profit per cent is", ["10%", "20%", "25%", "40%"], 2, "Profit = 10. Profit % is always on the cost price: 10/40 x 100 = 25%."],
      ["S", "Force", "The SI unit of force is", ["Joule", "Newton", "Pascal", "Watt"], 1, "Force is measured in newtons (N). Joule is energy, pascal is pressure, watt is power."],
      ["C", "Learning theories", "A child learns to hold a pencil by watching her teacher. This is best explained as", ["Classical conditioning", "Operant conditioning", "Observational learning", "Trial and error"], 2, "Learning by watching and imitating models is observational learning (Bandura)."],
      ["P", "Error analysis", "A child gives a wrong answer in maths. The most useful response from a teacher is to treat the mistake as", ["Carelessness to be punished", "A clue to how the child is thinking", "Something to ignore", "Proof that the child is weak"], 1, "Errors show the child's reasoning. Asking 'how did you get this?' reveals the exact misunderstanding to fix."],
      ["M", "Primes", "The smallest prime number is", ["0", "1", "2", "3"], 2, "A prime has exactly two factors. 1 has only one factor, and 2 is the smallest number with two."],
      ["S", "Plants", "Which part of a plant absorbs water from the soil?", ["Leaf", "Stem", "Root", "Flower"], 2, "Root hairs absorb water and minerals, and the roots also anchor the plant."],
      ["C", "Motivation", "Which of these is an example of intrinsic motivation?", ["Studying to win a gift", "Studying because the topic is fascinating", "Studying to avoid punishment", "Studying to get a medal"], 1, "Intrinsic motivation comes from inside: interest, curiosity, enjoyment. The others are external rewards or fears."]
    ],
    2: [
      ["C", "Kohlberg", "In Kohlberg's theory, a child who obeys rules only to avoid punishment is at the ___ level.", ["Pre-conventional", "Conventional", "Post-conventional", "Formal"], 0, "At the pre-conventional level, morality is about avoiding punishment and getting rewards."],
      ["M", "Ratio", "The ratio of boys to girls in a class is 3 : 2. If there are 30 students, the number of girls is", ["10", "12", "15", "18"], 1, "3 + 2 = 5 parts. 30 / 5 = 6 per part, so girls = 2 x 6 = 12."],
      ["S", "Acids and bases", "Lemon juice turns blue litmus paper", ["Red", "Green", "Yellow", "It stays blue"], 0, "Lemon juice is acidic. Acids turn blue litmus red."],
      ["M", "Percentage", "What is 15% of 200?", ["15", "20", "30", "45"], 2, "10% of 200 is 20 and 5% is 10. Together 30."],
      ["S", "Light", "Which mirror is used as a rear-view mirror in vehicles?", ["Plane", "Concave", "Convex", "Cylindrical"], 2, "A convex mirror always gives an erect, smaller image and a wide field of view."],
      ["C", "Erikson", "According to Erikson, the main conflict for a child of about 6-12 years is", ["Trust vs mistrust", "Autonomy vs shame", "Industry vs inferiority", "Identity vs confusion"], 2, "School-age children want to feel capable (industry). Constant failure or ridicule leaves them feeling inferior."],
      ["M", "Geometry", "The sum of the angles of a triangle is", ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], 1, "Any triangle: the three angles add up to 180 degrees."],
      ["S", "Electricity", "The SI unit of electric current is", ["Volt", "Ampere", "Ohm", "Watt"], 1, "Current is measured in amperes. Volt is potential difference, ohm is resistance."],
      ["M", "Mensuration", "A chocolate bar is 12 cm long and 5 cm wide. Its area is", ["34 sq cm", "60 sq cm", "17 sq cm", "120 sq cm"], 1, "Area of a rectangle = length x breadth = 12 x 5 = 60 sq cm. (34 is the perimeter, a classic trap.)"],
      ["S", "Chemical change", "Which of these is a chemical change?", ["Melting of ice", "Tearing paper", "Rusting of iron", "Boiling water"], 2, "Rusting forms a new substance (iron oxide), and it cannot be reversed easily."],
      ["C", "Intelligence", "Gardner's theory of multiple intelligences says that", ["Intelligence is one general ability", "There are several relatively independent intelligences", "Intelligence is fixed at birth", "Only IQ tests matter"], 1, "Gardner proposed intelligences such as linguistic, logical-mathematical, musical, bodily-kinaesthetic and naturalistic."],
      ["P", "Constructivism", "Which approach says that learners build their own knowledge from experience?", ["Behaviourism", "Constructivism", "Rote learning", "Drill method"], 1, "In constructivism the child is an active builder of meaning, and the teacher is a facilitator."],
      ["M", "Fractions", "Which of these fractions is the greatest?", ["3/5", "5/8", "7/12", "2/3"], 3, "In decimals: 0.60, 0.625, 0.583 and 0.667. So 2/3 is greatest."],
      ["S", "Human body", "Which blood cells help to fight infections?", ["Red blood cells", "White blood cells", "Platelets", "Plasma"], 1, "White blood cells are the body's defence army. Platelets help blood clot, and red cells carry oxygen."],
      ["C", "Assessment", "Which statement best describes formative assessment?", ["The final exam at year end", "Ongoing assessment used to improve learning", "Ranking students", "Awarding certificates"], 1, "Formative assessment happens during learning (assessment FOR learning) and gives feedback to improve."]
    ],
    3: [
      ["C", "Inclusive education", "Which of these is NOT a feature of inclusive education?", ["Learning together in the same classroom", "Accepting diversity", "Separate schools for all children with disabilities", "A flexible curriculum"], 2, "Inclusion means all children learn together with the support they need. Separate schools for all is segregation."],
      ["M", "Algebra", "If 3x + 5 = 20, then x =", ["3", "5", "7", "15"], 1, "3x = 15, so x = 5. Always do the same thing on both sides."],
      ["S", "Sound", "Sound cannot travel through", ["Solids", "Liquids", "Gases", "A vacuum"], 3, "Sound needs a medium to travel. In a vacuum there is nothing to vibrate."],
      ["M", "Mensuration", "A square garden has a side of 9 m. The fence needed to go around it is", ["18 m", "27 m", "36 m", "81 m"], 2, "Perimeter = 4 x side = 36 m. (81 is the area, so it would be sq m.)"],
      ["S", "Force", "Friction acts", ["In the direction of motion", "Opposite to the direction of motion", "Perpendicular to motion", "At random"], 1, "Friction opposes the motion or attempted motion between two surfaces."],
      ["C", "Heredity", "Heredity means", ["Influence of the school", "Transmission of traits from parents to children through genes", "Influence of friends", "Habits learned at home"], 1, "Heredity is biological inheritance. Environment is everything else that shapes the child."],
      ["M", "LCM and HCF", "The HCF of 24 and 36 is", ["6", "8", "12", "72"], 2, "Factors of 24 and 36 common to both: 1, 2, 3, 4, 6, 12. The highest is 12."],
      ["S", "Energy", "Which of these is a renewable source of energy?", ["Coal", "Petroleum", "Wind", "Natural gas"], 2, "Wind keeps coming again and again. Coal, petroleum and natural gas took millions of years to form."],
      ["M", "Exponents", "The value of 2^3 x 3^2 is", ["36", "54", "72", "144"], 2, "2^3 = 8 and 3^2 = 9, and 8 x 9 = 72."],
      ["S", "Sound", "The pitch of a sound depends on its", ["Amplitude", "Frequency", "Speed", "Medium"], 1, "Higher frequency means higher pitch. Amplitude decides loudness."],
      ["C", "Learning difficulties", "A child of normal intelligence has persistent difficulty in reading. This is most likely", ["Dyscalculia", "Dyslexia", "Dysgraphia", "Giftedness"], 1, "Dyslexia: reading. Dyscalculia: maths. Dysgraphia: writing."],
      ["P", "Bloom's taxonomy", "In the revised Bloom's taxonomy, the highest level of thinking is", ["Remember", "Apply", "Evaluate", "Create"], 3, "Remember, Understand, Apply, Analyse, Evaluate, Create. Creating something new sits at the top."],
      ["M", "Speed", "A train travels 180 km in 3 hours. Its speed is", ["50 km/h", "60 km/h", "90 km/h", "540 km/h"], 1, "Speed = distance / time = 180 / 3 = 60 km/h."],
      ["S", "Human body", "Which system carries blood around the body?", ["Digestive", "Circulatory", "Excretory", "Nervous"], 1, "The heart, blood and blood vessels form the circulatory system."],
      ["C", "Operant conditioning", "Skinner's operant conditioning says behaviour is shaped mainly by", ["Its consequences", "Its causes in the brain only", "Insight", "Heredity alone"], 0, "Behaviour followed by a pleasant consequence is repeated. That is reinforcement."]
    ],
    4: [
      ["C", "Thorndike", "Thorndike's 'Law of Effect' says that responses followed by satisfaction are", ["Weakened", "Strengthened", "Unchanged", "Forgotten"], 1, "Pleasant results strengthen the link between stimulus and response."],
      ["M", "Data handling", "The mean of 4, 6, 8, 10 and 12 is", ["6", "8", "10", "40"], 1, "Sum = 40 and there are 5 numbers, so mean = 8."],
      ["S", "Matter", "Which non-metal is a liquid at room temperature?", ["Mercury", "Bromine", "Chlorine", "Iodine"], 1, "Mercury is a liquid metal. Bromine is the liquid non-metal. Chlorine is a gas and iodine a solid."],
      ["M", "Geometry", "A cuboid has how many faces?", ["4", "6", "8", "12"], 1, "A cuboid has 6 faces, 12 edges and 8 vertices."],
      ["S", "Plants", "Transfer of pollen from the anther to the stigma is called", ["Fertilisation", "Pollination", "Germination", "Dispersal"], 1, "Pollination comes first. Fertilisation is the fusion of male and female gametes afterwards."],
      ["C", "Teaching methods", "Which of these best supports 'learning by doing'?", ["A long lecture", "Activity and project work", "Memorising answers", "Copying from the board"], 1, "Activities let children construct understanding with their own hands and minds."],
      ["M", "Decimals", "0.25 written as a fraction in simplest form is", ["1/2", "1/4", "1/5", "25/10"], 1, "0.25 = 25/100 = 1/4."],
      ["S", "Physical change", "Which of these is a physical change?", ["Burning paper", "Curdling of milk", "Melting of wax", "Cooking rice"], 2, "Melting changes the state only; no new substance forms and wax can solidify again."],
      ["M", "Circles", "A circle has radius 7 cm. Its circumference (pi = 22/7) is", ["22 cm", "44 cm", "154 cm", "49 cm"], 1, "C = 2 x pi x r = 2 x 22/7 x 7 = 44 cm. (154 sq cm would be the area.)"],
      ["S", "Human body", "The human heart has how many chambers?", ["2", "3", "4", "5"], 2, "Two atria on top and two ventricles below."],
      ["C", "Adolescence", "Adolescence is a stage mainly marked by", ["No change", "Rapid physical and emotional changes", "Stable moods", "Decline in growth"], 1, "Growth spurts, hormonal changes, identity questions and strong emotions mark adolescence."],
      ["P", "Error analysis", "A child writes 52 + 38 = 810. The best response is to", ["Scold the child", "Ask her to explain and then clarify place value", "Ignore it", "Give extra homework"], 1, "She added 5+3 = 8 and 2+8 = 10 separately and wrote them side by side. Place value is the gap to fix."],
      ["M", "Data handling", "The median of 3, 9, 5, 7 and 1 is", ["3", "5", "7", "9"], 1, "Arrange in order: 1, 3, 5, 7, 9. The middle value is 5."],
      ["S", "Nutrition", "Which vitamin is made in our skin when we are in sunlight?", ["A", "B12", "C", "D"], 3, "Sunlight helps the skin make vitamin D, which keeps bones strong."],
      ["C", "RTE Act", "The Right to Education Act 2009 gives free and compulsory education to children aged", ["3-6 years", "6-14 years", "14-18 years", "5-18 years"], 1, "It follows Article 21A of the Constitution: ages 6 to 14."]
    ],
    5: [
      ["C", "Maslow", "Which need is at the base of Maslow's hierarchy?", ["Self-actualisation", "Esteem", "Physiological needs", "Belonging"], 2, "Food, water, sleep come first. A hungry child cannot focus on learning."],
      ["M", "Percentage", "A number increased by 20% becomes 60. The number is", ["48", "50", "52", "72"], 1, "x x 1.2 = 60, so x = 50."],
      ["S", "Electricity", "In a series circuit, if one bulb fuses, the others", ["Glow brighter", "Stop glowing", "Glow dimmer", "Are unaffected"], 1, "A series circuit has one path. Break it anywhere and the current stops everywhere."],
      ["M", "Time", "How many minutes are there in 2.5 hours?", ["120", "150", "200", "250"], 1, "2 x 60 + 30 = 150."],
      ["S", "Separation", "The best way to separate sand from water is", ["Evaporation", "Filtration", "Distillation", "Sublimation"], 1, "Sand does not dissolve, so a filter can hold it back."],
      ["C", "Gifted children", "A gifted child in a regular classroom is best supported by", ["Ignoring the child", "Enrichment activities", "Making the child repeat work", "Punishing boredom"], 1, "Enrichment (extra depth and challenge) keeps a gifted child engaged without isolating her."],
      ["M", "Fractions", "5/6 - 1/3 =", ["1/2", "2/3", "4/3", "1/3"], 0, "1/3 = 2/6, so 5/6 - 2/6 = 3/6 = 1/2."],
      ["S", "Matter", "At sea level, water boils at", ["90 C", "100 C", "110 C", "0 C"], 1, "Water boils at 100 C at normal atmospheric pressure."],
      ["M", "Patterns", "The next number in 2, 6, 12, 20, 30, ... is", ["40", "42", "44", "36"], 1, "The gaps are 4, 6, 8, 10, so the next gap is 12: 30 + 12 = 42."],
      ["S", "Animals", "Which of these animals is a herbivore?", ["Lion", "Cow", "Tiger", "Eagle"], 1, "Herbivores eat only plants. Lions, tigers and eagles eat meat."],
      ["C", "Attention difficulties", "Which strategy helps a child who finds it hard to pay attention?", ["Long lectures", "Short, varied tasks with clear instructions", "Shouting", "Isolation"], 1, "Short chunks, movement and clear steps work with, not against, the child's attention span."],
      ["P", "Teaching science", "In primary classes science is best taught through", ["Memorising definitions", "Hands-on observation and simple experiments", "Only the textbook", "Dictated notes"], 1, "Children understand science by seeing, touching and testing. Concepts come after experience."],
      ["M", "Mensuration", "The volume of a cube of side 4 cm is", ["16 cu cm", "48 cu cm", "64 cu cm", "96 cu cm"], 2, "Volume = 4 x 4 x 4 = 64 cu cm."],
      ["S", "Animals", "Which of these is a vertebrate?", ["Earthworm", "Butterfly", "Frog", "Spider"], 2, "A frog has a backbone. The others are invertebrates."],
      ["C", "Classical conditioning", "The experiment with a dog salivating at a bell was carried out by", ["Pavlov", "Skinner", "Piaget", "Bruner"], 0, "Pavlov paired a bell (neutral stimulus) with food until the bell alone produced salivation."]
    ],
    6: [
      ["C", "Multiple intelligences", "A teacher uses stories, role-play and songs to teach one topic. This best reflects", ["Rote learning", "Multiple intelligences", "Punishment", "Seat-work only"], 1, "Different methods reach children who learn through language, movement and music."],
      ["M", "Profit and loss", "If the cost price of 5 pencils equals the selling price of 4 pencils, the profit per cent is", ["20%", "25%", "15%", "10%"], 1, "Let each pencil cost 1. CP of 4 = 4, and SP of 4 = 5 (the price of 5). Profit 1 on 4 = 25%."],
      ["S", "Matter", "A solid that changes directly into gas on heating is", ["Sugar", "Camphor", "Salt", "Wax"], 1, "Camphor sublimates: solid to gas without becoming a liquid."],
      ["M", "Number series", "The sum of the first 10 natural numbers is", ["45", "50", "55", "100"], 2, "n(n+1)/2 = 10 x 11 / 2 = 55."],
      ["S", "Light", "The bending of light when it passes from one medium to another is called", ["Reflection", "Refraction", "Dispersion", "Absorption"], 1, "That is refraction, and it is why a straw looks bent in a glass of water."],
      ["C", "Reinforcement", "Praising a student for completing her homework is an example of", ["Positive reinforcement", "Negative reinforcement", "Punishment", "Extinction"], 0, "Adding something pleasant after a behaviour makes it more likely to be repeated."],
      ["M", "Mensuration", "The length of a rectangle is doubled and its breadth is halved. Its area", ["Doubles", "Halves", "Stays the same", "Becomes four times"], 2, "2L x B/2 = L x B. The area does not change."],
      ["S", "Environment", "Which of these is NOT a greenhouse gas?", ["Carbon dioxide", "Methane", "Nitrogen", "Water vapour"], 2, "Nitrogen (78% of air) does not trap heat. CO2, methane and water vapour do."],
      ["M", "Integers", "(-3) x (-4) =", ["-12", "12", "-7", "7"], 1, "Negative times negative gives positive."],
      ["S", "Human body", "Which part of the eye controls the amount of light entering it?", ["Cornea", "Iris", "Retina", "Lens"], 1, "The iris widens or narrows the pupil like the shutter of a camera."],
      ["C", "Scaffolding", "In teaching, 'scaffolding' means", ["Building the classroom", "Temporary support that is slowly withdrawn", "Punishment", "Giving fixed answers"], 1, "Like a building scaffold, help is removed as the child becomes able to do it alone."],
      ["P", "Curriculum", "A teacher uses examples from the child's village or neighbourhood. This is based on the principle that", ["Learning should connect to the child's own world", "Textbooks are useless", "All children are the same", "Local examples are easy to find"], 0, "NCF 2005 asks for learning that links to children's everyday experience."],
      ["M", "Numbers", "The smallest 3-digit number divisible by 7 is", ["98", "105", "101", "112"], 1, "98 has two digits. 7 x 15 = 105 is the first multiple that has three."],
      ["S", "Nutrition", "Deficiency of iron in the diet causes", ["Scurvy", "Anaemia", "Rickets", "Goitre"], 1, "Iron is needed for haemoglobin. Scurvy is vitamin C, rickets is vitamin D, goitre is iodine."],
      ["C", "Assessment", "Peer and self-assessment mainly help students to", ["Compete harder", "Reflect on their own learning", "Fear tests", "Memorise more"], 1, "Looking at their own work helps children notice gaps and set goals."]
    ],
    7: [
      ["M", "Tables", "Heart card 1: 7 x 8 =", ["54", "56", "58", "64"], 1, "7 x 8 = 56. (5, 6, 7, 8: 56 = 7 x 8.)"],
      ["S", "Environment", "Heart card 2: we breathe in the gas called", ["Oxygen", "Helium", "Hydrogen", "Argon"], 0, "Our bodies use the oxygen in the air for energy."],
      ["C", "Piaget", "Heart card 3: children aged about 7 to 11 are in Piaget's ___ stage.", ["Sensorimotor", "Pre-operational", "Concrete operational", "Formal operational"], 2, "They can think logically about real, concrete things."],
      ["M", "Geometry", "Heart card 4: the angles of a triangle add up to", ["90 degrees", "180 degrees", "270 degrees", "360 degrees"], 1, "Always 180 degrees."],
      ["C", "Love", "Heart card 5: who believes in you the most?", ["Me", "Also me", "Obviously me", "All of the above"], 3, "All of the above. Go and be brilliant."]
    ]
  }
};
