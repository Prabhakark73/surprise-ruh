/* =====================================================================
   EVERYTHING PERSONAL LIVES IN THIS FILE.  Edit, save, re-deploy.
   Run  node tools/check.js  after editing to catch mistakes.
   ===================================================================== */
window.CFG = {
  siteTitle: "31 Envelopes",
  me: "Prabhakar",
  her: "Cuttu",                 // her first name or pet name -> "My dearest {{her}}"
  start: "2026-12-05",         // Day 1 (India date). Day 31 = 4 Jan 2027.
  englishStart: "2026-12-15",  // English phase: 20 days, 15 Dec -> 3 Jan
  marriage: "2026-04-28",
  engagement: "2025-11-04",

  // Paste the Google Apps Script web-app URL here (see README, step 2).
  // Empty = answers stay only on her phone and you will NOT see them.
  backendUrl: "",
  // For YOUR testing:  site/?preview=THIS_KEY&date=2026-12-11   (nothing is sent to your sheet)
  previewKey: "preview-1234",
  showTransparency: true,      // tells her, sweetly, that you can see her scores. Recommended.

  // CTET 22nd edition runs on 12 AND 13 Dec 2026. Put HER exam date from her admit card.
  exam: { date: "2026-12-12", label: "12 December" },

  specials: {
    "2026-12-11": "cozy",
    "2026-12-12": "exam",
    "2026-12-28": "anniv",
    "2027-01-01": "newyear",
    "2027-01-04": "engage"
  },

  photos: [],                  // e.g. ["photos/us1.jpg","photos/us2.jpg"] (put files in site/photos/)

  /* ---------- Daily password questions (31) ----------
     a = accepted answers separated by |  (case, spaces, punctuation and "th/st" are ignored)
     a = ""  ->  not set yet: she just holds the heart for 2 seconds to open that day.
     After 3 wrong tries she sees the hint; after 5 the answer is shown, so she is never locked out. */
  passwords: [
    { q: "What is the pet name that only I use for you?", a: "bubbu", h: "Think of how I whisper it." },
    { q: "Look at the two clocks. How far ahead is her clock from mine? (hours and minutes)", a: "4:30|4.5|4 30|430|4 hours 30 minutes|4h30|four and a half|four and a half hours|4 and a half|4 and a half hours", h: "Half an hour more than four hours." },
    { q: "On which date did you become my wife? (day and month)", a: "28 July|28/07|28/7|july 28|28 jul", h: "It start with 7. The twenty-eighth." },
    { q: "Which dish do I always say you make better than anyone?", a: "aalu bhujiya|bhujiya", h: "rhyme with lalu" },
    { q: "Which song feels like it was written for us?", a: "tum se|Tum se|Tum Se", h: "" },
    { q: "On which date did we get engaged? (day and month)", a: "4 november|4/11|04/11|november 4|4 nov|nov 4|04-11-2025|4/11/2025", h: "Early November." },
    { q: "What is your only job today? (one word)", a: "love|sex|romance|rest|resting|relax", h: "It starts with ..." },
    { q: "Finish my sentence: 'I believe in you, always and ___'", a: "forever|for ever", h: "It rhymes with 'never'." },
    { q: "What is the first thing you want to do once the exam is over? (one word)", a: "sleep|rest|nap|relax|sleeping|eat|food|sex|love", h: "Your pillow is waiting." },
    { q: "What is the funny nickname I tease you with?", a: "", h: "" },
    { q: "Complete: 'I ___ you more than yesterday.'", a: "love", h: "Four letters." },
    { q: "What was the first film we watched together?", a: "chand mera dil", h: "" },
    { q: "What do I say to you every night before sleeping?", a: "", h: "" },
    { q: "Who said 'I love you' first, you or me?", a: "you", h: "Be honest!" },
    { q: "Which place do we dream of travelling to together?", a: "Andaman Nicobar|andamannicobar", h: "" },
    { q: "Which colour looks most beautiful on you, according to me?", a: "maroon|marun", h: "" },
    { q: "Where we had the best kuchu puchhu", a: "Delhi", h: "Tulips and windmills." },
    { q: "What was the first gift I ever gave you?", a: "", h: "" },
    { q: "Which number is today's envelope?", a: "19|nineteen", h: "Count from 5 December." },
    { q: "In dream what we were eating together at night on street", a: "icecream", h: "iiiiii." },
    { q: "What is your favourite thing to do together?", a: "sex", h: "" },
    { q: "Complete: 'Keep your ___ up, love.'", a: "head|chin", h: "Yesterday's letter has it." },
    { q: "What are we celebrating tomorrow? (a number and a word)", a: "8 months|eight months|8 month|eight month|8th month|eighth month|8", h: "Since 28 April." },
    { q: "How many months have I been the luckiest husband?", a: "8|eight", h: "" },
    { q: "What is the best beverage to me which I always wants to have?", a: "duddhu|dudu|hb|honey bunny", h: "" },
    { q: "How many things should you think of tonight that you are proud of?", a: "3|three", h: "Read the letter again." },
    { q: "bur me kya ghuswana h bubbu", a: "land|lund", h: "" },
    { q: "Which year begins today?", a: "love", h: "" },
    { q: "How many resolutions did you write yesterday?", a: "3|three", h: "" },
    { q: "What number will tomorrow's envelope be?", a: "31|thirty one|thirty-one", h: "The last one." },
    { q: "How many months ago did we get engaged?", a: "14|fourteen", h: "It starts with a one." }
  ],

  /* ---------- Letters (31). {{her}} and {{me}} are replaced automatically. ---------- */
  letters: [
    { t: "The first envelope",
      b: "My dearest {{her}},\n\nI could have sent you a simple 'all the best' message. Instead I built you a tiny world: thirty-one envelopes, one for every day until 4 January. Each one opens with a key that only we know, and inside there is a letter, a small task, and something to help you grow.\n\nBefore every big day in life, someone should be quietly cheering for you. From tonight, that someone is me, every single day.\n\nYours, always,\n{{me}}",
      task: "Drink a glass of water, then take Day 1's quiz (15 questions, about 10 minutes).",
      tip: "Study trick: guess first, then read the explanation. A wrong guess that you then understand sticks better than a right guess you never thought about." },
    { t: "Two clocks, one heart",
      b: "My dearest {{her}},\n\nLook at the top of your screen: two clocks. Yours and mine, a few hours apart. When you are having your morning chai, I am deep in my night. When I eat lunch, your evening is settling in.\n\nBut here is a secret: I always do the sum in my head. Wherever I am, some part of me is running on your time.\n\nYours,\n{{me}}",
      task: "Say 'hello' to my clock at the top of the screen, then take Day 2's quiz.",
      tip: "Maths and science are skills, not talents. Fifteen focused minutes every day beat three hours once a week." },
    { t: "My favourite teacher",
      b: "My dearest {{her}},\n\nYou are not in a classroom yet, but you have been teaching me for a long time: patience, listening, and how to laugh at myself.\n\nThat is exactly why I know the children who get you as their teacher will be lucky. They will remember how you made them feel long after they forget the lesson.\n\nYours,\n{{me}}",
      task: "Explain one thing you learned today to an imaginary child, out loud, in very simple words.",
      tip: "Teach it back. If you can explain it to a seven-year-old, you really know it." },
    { t: "Little by little",
      b: "My dearest {{her}},\n\nNo mountain was ever climbed in one leap. It is climbed in small, ordinary steps, and you are taking them every day, even on the days you do not feel like it.\n\nThose are the steps that count. I can see every one of them, even from here.\n\nYours,\n{{me}}",
      task: "Write down the 3 topics that scare you most. Tonight's quiz will meet them, and they will not win.",
      tip: "Make a one-page 'formulas and facts' sheet for maths and science. Read it every morning." },
    { t: "The lucky children",
      b: "My dearest {{her}},\n\nSomewhere there is a classroom full of children who do not know yet how lucky they are going to be. One day a teacher will walk in with a warm smile, a patient voice and a lot of love, and that teacher is you.\n\nToday's preparation is for them as much as for you.\n\nYours,\n{{me}}",
      task: "Close your eyes for one minute and picture your first day in your own classroom. Notice what you are wearing.",
      tip: "Child development in one line each: Piaget = stages, Vygotsky = ZPD and help from others, Skinner = reinforcement, Kohlberg = moral reasoning." },
    { t: "Finish strong, sleep well",
      b: "My dearest {{her}},\n\nTomorrow will be a gentle day, I promise. So tonight, give today's quiz your best, and then be kind to your brain: no late-night cramming. Sleep does more for memory than one more hour of reading.\n\nI am proud of how far you have come in just six days.\n\nYours,\n{{me}}",
      task: "Finish Day 6's quiz. Then check ctet.nic.in for your admit card and print it, with your photo ID kept beside it.",
      tip: "CBSE releases the admit card only a couple of days before the exam. Keep two printed copies." },
    { t: "Today is yours",
      b: "My dearest {{her}},\n\nToday, I know, is not an easy one for your body. I wish I could be there with the warm water bottle, the soft blanket and the silly jokes. Since I cannot, I made this day yours: no quizzes you have to take, no targets, no scores. Nothing is expected of you today except kindness towards yourself.\n\nIf it hurts, rest. If you want to cry, cry. Tears are not weakness; they are your body saying 'enough now, hold me'. Think of this letter as a long, warm hug from far away. And if the pain feels too much, please tell someone near you and take the help you need. Call me, any hour. I will pick up.\n\nYou have worked harder than anyone I know. Whatever happens in the exam hall, you have already won something: you showed up, every single day. I am so proud of you.\n\nYours,\n{{me}}",
      task: "Only one job today: rest. A warm drink, a warm blanket, soft music.",
      tip: "Light revision only. If you feel like it, flip through your one-page sheet for ten minutes. Skipping is allowed." },
    { t: "The day before the day",
      b: { pre: "My dearest {{her}},\n\nCTET runs over two days, and I do not know which of them is yours, but I know this: the hard part is over. You have done the work. Nothing is left to learn now; only rest, a good meal, and a quiet mind.\n\nPack your bag, set two alarms, and sleep early. I will be thinking of you every minute.\n\nYours,\n{{me}}",
           on:  "My dearest {{her}},\n\nToday is the day.\n\nWhen the paper feels hard, take one slow breath and remember: you do not need every answer, only the ones you know, one at a time. Read each question twice. Leave the stubborn ones and come back. Fill the OMR sheet carefully.\n\nI am not in the exam hall, but I am in the pocket of your heart. Go and shine.\n\nYours,\n{{me}}" },
      task: "Keep ready: admit card, photo ID and pens, exactly as your admit card says. Check your reporting time twice.",
      tip: "Do the questions you are sure about first. Mark the doubtful ones and return to them at the end." },
    { t: "It is done",
      b: { on:   "My dearest {{her}},\n\nToday is your day. Eat something light and good before you leave, and give yourself extra time on the road so that you arrive calm.\n\nWhen a question feels hard, take one slow breath. You only need the answers you know, one at a time. I am not in the exam hall, but I am in the pocket of your heart.\n\nYours,\n{{me}}",
           post: "My dearest {{her}},\n\nIt is done. Whatever the paper was like, you walked in and you did it. That already puts you ahead of everyone who only dreamed about it.\n\nNow comes the best part of the plan: three days of doing absolutely nothing useful. Sleep, eat, laugh, watch something silly. The results can wait.\n\nI love you, and I am so proud of you.\n\nYours,\n{{me}}" },
      task: "After your paper: eat, sleep, and do not discuss the answers with anyone. Tell me how it went only if you want to.",
      tip: "Answer-key discussions can wait. Rest first." },
    { t: "Exhale",
      b: "My dearest {{her}},\n\nA few days ago you were counting formulas; today you may do nothing at all. Let the exam sit in the past. Tomorrow we begin a different adventure, and it is going to be fun: your English voice.\n\nBut today? Sleep late, wear your comfiest clothes, and eat whatever you like. No quiz, no tasks, just us.\n\nYours,\n{{me}}",
      task: "Do something that has nothing to do with studying. Send me a picture of it if you like.",
      tip: "Rest is part of learning: the brain stores what it studied while you relax." },
    { t: "Your voice",
      b: "My dearest {{her}},\n\nFrom today the envelopes have a new job: to help you speak English with confidence. Not perfect English, brave English. The kind where you finish the sentence even when you are not sure about one word.\n\nBring your voice. It is lovely, and the world should hear more of it.\n\nYours,\n{{me}}",
      task: "Open Speak Studio. Say today's two sentences out loud, then talk for one minute about anything.",
      tip: "Fluency is built by speaking a little every day. Mistakes are not failures; they are proof that you are speaking." },
    { t: "Mistakes are proof",
      b: "My dearest {{her}},\n\nEvery fluent speaker you admire has said thousands of wrong sentences on the way. The only people who never make mistakes are the people who never speak.\n\nSo make wonderful mistakes today. I will not count them. I will only count how many times you tried.\n\nYours,\n{{me}}",
      task: "Tell me about your day in English, even if it comes out as five short sentences.",
      tip: "Use short sentences first: subject, verb, object. Long sentences come on their own." },
    { t: "Think in English",
      b: "My dearest {{her}},\n\nHere is a small trick that works wonders: narrate your day in your head, in English. 'I am making tea. I am looking for my phone.' Nobody can hear you, so nobody can correct you, and you will be amazed how fast the words start coming.\n\nYours,\n{{me}}",
      task: "Narrate three small things you do today in English, silently or aloud.",
      tip: "Learn words in phrases, not alone: 'make a decision', not only 'decision'." },
    { t: "Listen like a sponge",
      b: "My dearest {{her}},\n\nSpend ten minutes today listening to something in English that you enjoy: a song, a story, a classroom video. Do not worry about understanding every word. Let the rhythm settle in your ears first.\n\nYours,\n{{me}}",
      task: "Listen to ten minutes of English you enjoy and repeat one sentence you liked.",
      tip: "Listening and speaking grow together. Copy the rhythm, not just the words." },
    { t: "Your accent is yours",
      b: "My dearest {{her}},\n\nDo not let anyone make you feel ashamed of your accent. Clear matters more than foreign. If your listener understands you, you are doing it right.\n\nBe clear, be kind, be you.\n\nYours,\n{{me}}",
      task: "Read today's word aloud five times, slowly, then use it in a sentence of your own.",
      tip: "Slow down. Speaking a little slower makes you clearer and calmer." },
    { t: "The teacher's voice",
      b: "My dearest {{her}},\n\nOne day you will stand in front of thirty small faces. Let us practise the sentences you will use: 'Please sit down quietly', 'Who can tell me the answer?', 'Well done'.\n\nA classroom is just a place where English and kindness meet.\n\nYours,\n{{me}}",
      task: "Say today's sentences as if the children are right in front of you.",
      tip: "Praise in English: 'Good try', 'Well done', 'That is a thoughtful answer'." },
    { t: "The long night",
      b: "My dearest {{her}},\n\nIt gets dark here before five in the evening at this time of year. The nights are long and quiet, and I spend a few of those minutes simply thinking of you, wherever you are, whatever time it is there.\n\nLong nights make me value warm things. You, mostly.\n\nYours,\n{{me}}",
      task: "Tell me, in English, one warm thing from your day.",
      tip: "Use 'because' to build longer sentences: 'I like winter because it is cosy.'" },
    { t: "A story a day",
      b: "My dearest {{her}},\n\nEveryone has stories, and stories are the best English lessons. Tell me one today: something funny from childhood, a festival, a school memory. A beginning, a middle and an end. I will read every word.\n\nYours,\n{{me}}",
      task: "Tell a short story (six to eight sentences) in today's talk.",
      tip: "Story words: first, then, after that, suddenly, finally." },
    { t: "Small wins",
      b: "My dearest {{her}},\n\nLook back at the last week. You have said more English than you did a month ago. That is not a small thing. Small wins add up to a big change, and you are collecting them every single day.\n\nYours,\n{{me}}",
      task: "Say one sentence in English that you were afraid to say last week.",
      tip: "Keep a tiny notebook: three new words a day, each with a sentence of your own." },
    { t: "Lights",
      b: "My dearest {{her}},\n\nTonight the streets here are full of little lights, and I keep wishing you were walking beside me in the cold, with your hand tucked inside my pocket.\n\nSince I cannot be there, I will send you the light that I can: a few words, from me to you.\n\nYours,\n{{me}}",
      task: "Describe your evening to me in five sentences.",
      tip: "Describe with the five senses: what you saw, heard, smelled, tasted and felt." },
    { t: "A gift that grows",
      b: "My dearest {{her}},\n\nSome gifts come wrapped. The best ones grow slowly inside you: a skill, a habit, a little more courage. What you are building this month is that kind of gift, and nobody can ever take it away.\n\nI am so proud of the woman who keeps building it.\n\nYours,\n{{me}}",
      task: "Thank yourself in English: 'I am proud of myself because...'",
      tip: "Compliment yourself in English. It is a lovely way to practise." },
    { t: "Past the halfway mark",
      b: "My dearest {{her}},\n\nYou are past the halfway point of our English adventure. Look how long the road behind you is. And the road ahead is shorter than it feels.\n\nKeep your head up, love. I will keep my eyes on you.\n\nYours,\n{{me}}",
      task: "Open the Goals page and see how many English days you have completed.",
      tip: "Review beats new: repeat yesterday's words before you learn today's." },
    { t: "Almost special",
      b: "My dearest {{her}},\n\nTomorrow is a day I have been waiting for. I will say nothing more. Tonight, rest well, and keep a free corner in your heart for tomorrow's envelope.\n\nGoodnight, sleep sweet.\n\nYours,\n{{me}}",
      task: "Sleep early tonight. Tomorrow is special.",
      tip: "Practise in the morning, when your mind is fresh." },
    { t: "Eight months",
      b: "My dearest {{her}},\n\nEight months ago you became my wife, and today I want to say what no ceremony could. These months did not just add days to my life; they added meaning to them.\n\nEven across the distance, you are the closest person to me in the whole world. If you ever doubt it, open this letter again.\n\nHappy eight months, my love.\n\nYours,\n{{me}}",
      task: "Tell me in English what these eight months have meant to you. Even three sentences are perfect.",
      tip: "Present perfect for 'until now': 'These months have been wonderful.'" },
    { t: "After the celebration",
      b: "My dearest {{her}},\n\nYesterday was a celebration; today is the ordinary day that follows, and I love those too. Ordinary days with you are the real treasure: tea, small talk, long silences.\n\nI am counting the days until we can have a few together again.\n\nYours,\n{{me}}",
      task: "Tell me about your favourite ordinary moment of the day, in English.",
      tip: "Present simple for habits: 'I drink tea every morning.'" },
    { t: "A year in review",
      b: "My dearest {{her}},\n\nThis year had your exam, our wedding, and a hundred small moments I would not trade. Take a few minutes tonight to think of three things you are proud of.\n\nI am proud of all of them.\n\nYours,\n{{me}}",
      task: "Say or write three things you are proud of in 2026, in English.",
      tip: "Past simple for stories: 'I took the exam. I felt nervous. I did my best.'" },
    { t: "Goodbye, 2026",
      b: "My dearest {{her}},\n\nTonight the year ends. It gave us a wedding, an exam, and a stronger us. Thank you for being the best part of it.\n\nWherever midnight finds us, I will be holding your hand across the miles.\n\nSee you in the new year, with the next envelope.\n\nYours,\n{{me}}",
      task: "Look at one old photo of us and smile.",
      tip: "Tomorrow you will set three goals for 2027. Think of one about your English." },
    { t: "Happy New Year",
      b: "My dearest {{her}},\n\nHappy New Year! A fresh page with nothing written on it yet, and I would like to write the first line: I love you, and I believe in you.\n\nWhatever you wish for this year, wish it loudly, and then work for it gently, one day at a time. I will be right there, cheering from wherever I am.\n\nYours,\n{{me}}",
      task: "Write your three resolutions below, then say each one out loud in English.",
      tip: "A good resolution is small, specific and daily: 'Speak English for ten minutes every day.'" },
    { t: "A fresh page",
      b: "My dearest {{her}},\n\nYesterday was big and bright. Today is quiet: the first normal day of the year. These are the days that decide how the year goes.\n\nSo be gentle, but steady. Do one thing for your future self today.\n\nYours,\n{{me}}",
      task: "Do one small thing that your future self will thank you for.",
      tip: "Habits stick when tied to something you already do: 'After my morning tea, I speak for five minutes.'" },
    { t: "One more night",
      b: "My dearest {{her}},\n\nTomorrow is the last envelope, and I have saved the best for it. Tonight, finish your English work for the day, and sleep happy.\n\nThank you for letting me be part of these thirty days. It is the best project I have ever worked on.\n\nYours,\n{{me}}",
      task: "Finish today's Speak Studio. The finale needs your voice tomorrow.",
      tip: "Warm up your voice: read one paragraph aloud, slowly." },
    { t: "Fourteen months",
      b: "My dearest {{her}},\n\nFourteen months ago we promised each other a future, before we knew what these months would hold. Today, after thirty-one envelopes, I want to say it again, louder: yes. To you, to us, to every ordinary and extraordinary day ahead.\n\nThank you for working so hard, for being brave with your exam and brave with your English, and for loving me.\n\nYours, forever,\n{{me}}",
      task: "Read the finale letter below aloud in English, as clearly as you can.",
      tip: "You started this month unsure of your English. Look how far you have come." }
  ],

  /* ---------- Special-day content ---------- */
  cozy: {
    tasks: ["Sip something warm", "Warm water bottle on the tummy", "Three slow breaths: in for 4, out for 6", "Eat something you love", "Ten minutes of rest with soft music"],
    lines: ["Warm things first. Everything else can wait.", "Heat helps. Let it hold you.", "Slow breaths tell your body it is safe.", "You are allowed to enjoy food today.", "Rest is not laziness. It is repair."],
    done: "Recharged. Remember: you do not have to be strong today, only kind to yourself. I am a call away, at any hour."
  },
  examKit: {
    checklist: ["Admit card (printed)", "Photo ID", "Pens, as the admit card allows", "Reporting time checked twice", "A calm breath before you walk in"],
    note: "Check the instructions printed on your admit card for exactly what you may carry.",
    mantra: "I know more than I think. One question at a time."
  },
  anniv: {
    reasons: [
      "You make an ordinary Tuesday feel like a festival.",
      "You are brave in quiet ways that most people never notice.",
      "The way you care, deeply and without keeping count.",
      "You turn 'I can't' into 'let me try' every single time.",
      "Your laugh. Enough said.",
      "You make a far-away life feel like home.",
      "You remind me what really matters.",
      "Because you chose me, and I still cannot believe my luck."
    ]
  },
  newyear: { prompts: ["One thing I will learn in 2027", "One thing I will do just for myself", "One thing I want us to do together"] },
  engage: {
    reading: "Fourteen months ago we promised each other a future, and it was the best promise of my life. Since then we have laughed, we have waited, and we have grown. You have worked hard for your dreams, and I have watched you with great pride. Today I want you to know that I will always be on your side, in easy days and in difficult ones. Thank you for being brave, kind and beautiful. I love you more than words can say."
  },

  /* ---------- Coupons (she taps Redeem; you get a notification in the dashboard) ---------- */
  couponsFrom: "2026-12-12",
  coupons: [
    { id: "call", t: "One long video call, topic of your choice", d: "I will keep everything else aside." },
    { id: "song", t: "A song sung (badly) by me, on demand", d: "No complaints allowed." },
    { id: "treat", t: "A treat of your choice, delivered", d: "You pick. I arrange." },
    { id: "story", t: "A bedtime story, read by me", d: "Voice note or live." },
    { id: "plan", t: "You plan our next holiday", d: "I only carry the bags." },
    { id: "listen", t: "A call where I only listen", d: "Tell me about everything." },
    { id: "joke", t: "Ten terrible jokes, one after another", d: "Groaning is encouraged." },
    { id: "yes", t: "One 'yes' to anything (within reason)", d: "Terms and conditions: it is my choice what counts as reason." }
  ],

  /* ---------- Goals and surprises (EDIT the reward texts: only promise what you will really do) ---------- */
  goals: {
    ctet: {
      title: "Exam Quest",
      about: "Average of your best score on each of the six daily quizzes (Day 1 to Day 6). You can retry any quiz to improve it.",
      revealDate: "2026-12-14",
      tiers: [
        { name: "Bronze Star", min: 60, reward: "A handwritten poem, read to you by me on a video call." },
        { name: "Silver Star", min: 75, reward: "The poem, plus a surprise parcel that I will arrange to reach your door." },
        { name: "Gold Star", min: 85, reward: "Everything above, plus one whole evening where you choose the movie, the food and the plan." }
      ],
      loseIfBelow: false,
      consolation: "Every single day you showed up. That is the real prize, and it comes with a long video call from me."
    },
    eng: {
      title: "Speak Easy",
      about: "Number of English days you finish (grammar set plus one speaking activity).",
      revealDate: "2027-01-04",
      tiers: [
        { name: "Rising Voice", min: 8, reward: "A video call where we speak only English for ten minutes, and I read you a love letter." },
        { name: "Clear Voice", min: 14, reward: "The call, plus a gift I will choose to match how far you have come." },
        { name: "Golden Voice", min: 18, reward: "Everything above, plus a day planned entirely by you, whenever we are together." }
      ],
      loseIfBelow: false,
      consolation: "You started, and you kept going. That is already a victory. We will keep practising together."
    }
  }
};
