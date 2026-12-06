(() => {
  "use strict";

  const VALUES = [100, 200, 300, 400, 500];
  const STORAGE_KEY = "preply_jeopardy_state_v5";

  const PRESET_DECKS = {
    abdi: {
      name: "Abdi's Big A1 Revision (Lessons 1–6) 🇪🇹",
      categories: [
        {
          title: "1. About Me & Jobs",
          clues: [
            {
              clue: "Answer in 2 full sentences: What is your name? Where are you from? 🇪🇹",
              answer: "My name is Abdi. I am from Ethiopia.",
              oromo: "Maqaan kee eenyu? Eessaa dhufte? → Maqaan koo Abdiidha. Ani Itoophiyaa irraan dhufe."
            },
            {
              clue: "Put 'a' or 'an': 1) He is ___ doctor.  2) She is ___ engineer.",
              answer: "1) He is A doctor.  2) She is AN engineer. (Use 'an' before a, e, i, o, u!)",
              oromo: "'a' ykn 'an' galchi: Inni doktora (a doctor). Isheen injinara (an engineer)."
            },
            {
              clue: "Where does a doctor work? Where does a chef work? (Use: in a...)",
              answer: "A doctor works in a hospital. A chef works in a restaurant.",
              oromo: "Doktorri hospitaala keessa hojjeta (in a hospital). Sheefiin mana nyaataa keessa hojjeta (in a restaurant)."
            },
            {
              clue: "Prepositions (in / on / under / next to): 1) The laptop is ___ the table.  2) The shoes are ___ the chair.",
              answer: "1) The laptop is ON the table.  2) The shoes are UNDER the chair.",
              oromo: "Laaptooppiin minjaala irra jira (ON). Kopheen barcuma jala jira (UNDER)."
            },
            {
              clue: "Introduce yourself in 4 clean sentences: Name + Age (26) + Country + Student!",
              answer: "My name is Abdi. I am 26 years old. I am from Ethiopia. I am a student.",
              oromo: "Hima 4 dubbadhu: Maqaa + Umurii (26) + Biyya (Ethiopia) + Barataa (I am a student)."
            }
          ]
        },
        {
          title: "2. What Time Is It? ⏰",
          clues: [
            {
              clue: "How do we say 07:00 in English? 'It is _________.'",
              answer: "It is seven o'clock.",
              oromo: "Sa'aatii 07:00 Afaan Ingiliffaan akkamitti jenna? → It is seven o'clock."
            },
            {
              clue: "🍕 50% (Half a pizza!): How do we say 07:30 and 08:30 in English?",
              answer: "It is half past seven. / It is half past eight.",
              oromo: "Walakkaa (50% = half past): 07:30 = half past seven • 08:30 = half past eight."
            },
            {
              clue: "🍕 25% (A quarter!): How do we say 07:15 and 09:15 in English?",
              answer: "It is a quarter past seven. / It is a quarter past nine.",
              oromo: "Kurmaana (25% = a quarter past): 07:15 = a quarter past seven • 09:15 = a quarter past nine."
            },
            {
              clue: "24-Hour Clock Rule (21 - 12 = 9): How do we say 21:00 and 23:15 in everyday English?",
              answer: "21:00 = It is nine o'clock. / 23:15 = It is a quarter past eleven.",
              oromo: "Ingiliffaan '21:00' hin jennu (21 - 12 = 9): It is nine o'clock / It is a quarter past eleven."
            },
            {
              clue: "How do we say 07:45 (15 minutes before 8)? And what time do you eat breakfast?",
              answer: "07:45 = It is a quarter to eight. / I eat breakfast at half past eight.",
              oromo: "07:45 = It is a quarter to eight. Quraata sa'aatii meeqatti nyaatta? (I eat at half past eight)."
            }
          ]
        },
        {
          title: "3. AT, IN, or ON? 📅",
          clues: [
            {
              clue: "Clock Time Rule: Do we say 'I wake up AT 7 o'clock' or 'IN 7 o'clock'? Say the full sentence!",
              answer: "AT! I wake up at seven o'clock.",
              oromo: "Sa'aatii lakkoofsaa wajjin AT fayyadamna: I wake up at seven o'clock."
            },
            {
              clue: "Parts of the Day (the morning / the afternoon / the evening): Put AT, IN, or ON: 'I drink coffee ___ the morning.'",
              answer: "IN! I drink coffee in the morning.",
              oromo: "The morning / the afternoon / the evening dura IN galchina: I drink coffee in the morning."
            },
            {
              clue: "Days of the Week (Fix the mistake from Nov 17!): ❌ 'I go to the market at Friday.' → What is the clean sentence?",
              answer: "ON! I go to the market on Friday.",
              oromo: "Guyyoota torbanii (Monday–Sunday) dura ON galchina: I go to the market on Friday. (Jimaata gabaa nan deema)."
            },
            {
              clue: "Night & Home Rule: Put ONE word (at / in / on) in both blanks: 'I eat ___ home, and I sleep ___ night.'",
              answer: "AT! I eat at home, and I sleep at night.",
              oromo: "Mana keessatti (at home) fi halkan (at night) lamaanuu AT fudhatu!"
            },
            {
              clue: "Triple Challenge! Put AT, IN, and ON: 'I wake up ___ 7:00 ___ the morning ___ Monday.'",
              answer: "I wake up AT 7:00 IN the morning ON Monday.",
              oromo: "AT 7:00 (sa'aatii) • IN the morning (ganama) • ON Monday (guyyaa Wiixataa)."
            }
          ]
        },
        {
          title: "4. I / I Don't & He / She",
          clues: [
            {
              clue: "Morning Routine: Say 3 things you do every morning! (wake up / wash my face / brush my teeth / drink coffee)",
              answer: "I wake up at 7:00. I wash my face. I brush my teeth. I drink coffee.",
              oromo: "Wanta ganama hunda hojjettu 3 himi: nan ka'a (wake up), fuula koo nan dhiqadha (wash my face), ilkaan koo nan rigadha (brush my teeth)."
            },
            {
              clue: "Say NO with 'I don't': Do you watch TV? Answer in 2 sentences (TV 📺 vs. Phone 📱)!",
              answer: "No, I don't. I don't watch TV. I watch my phone.",
              oromo: "Lakki, TV hin ilaalu. Bilbila koo nan ilaala. → No, I don't. I don't watch TV. I watch my phone."
            },
            {
              clue: "Fix this slip from Nov 17: Teacher asks 'Do you drink coffee?' → ❌ 'Yes, I don't.' What is the clean YES answer?",
              answer: "Yes, I do! (I drink coffee.) — And for NO: 'No, I don't.'",
              oromo: "Eeyyee = Yes, I do. (Eeyyee, nan dhuga) • Lakki = No, I don't. ('Yes, I don't' hin jedhamu!)"
            },
            {
              clue: "Change 'I' to 'He / She' (Add -s / -es / -ies!): 1) I play football → He _____  2) I watch TV → He _____  3) I study English → She _____",
              answer: "1) He PLAYS football.  2) He WATCHES TV.  3) She STUDIES English.",
              oromo: "Inni/Isheen (-s / -es / -ies): He plays • He watches • She studies."
            },
            {
              clue: "Fix the '-s' mistake with DOESN'T (From Nov 17!): ❌ 'He doesn't plays football.' and ❌ 'He doesn't eats out.'",
              answer: "He doesn't play football. He doesn't eat out. (NO '-s' after doesn't!)",
              oromo: "Doesn't booda '-s' hin galu! Inni kubbaa miilaa hin taphatu = He doesn't play football."
            }
          ]
        },
        {
          title: "5. Places & Questions 🌍",
          clues: [
            {
              clue: "Fix this sentence from Nov 17: ❌ 'Coffee shop. I'm well in the coffee shop.'",
              answer: "I go to the coffee shop.",
              oromo: "Mana bunaa nan deema = I go to the coffee shop."
            },
            {
              clue: "Places in Town (go to the...): Say 2 places you go to and 1 place you don't go to! (coffee shop, park, market, gym, cinema)",
              answer: "I go to the coffee shop. I go to the market. I don't go to the cinema.",
              oromo: "Iddoo magaalaa 2 kan deemtu (I go to the...) fi 1 kan hin deemne (I don't go to the...) himi!"
            },
            {
              clue: "Town vs. Country Rule: Do we say 'I go to THE Japan' or 'I go to Japan'? Why?",
              answer: "I go to Japan! (NO 'the' before countries or cities: I go to Japan, I go to London, I live in Ethiopia.)",
              oromo: "Biyya fi magaalaa dura 'the' hin galu: I go to Japan • I go to London • I live in Ethiopia."
            },
            {
              clue: "Fix the Habit Mistake (No 'I'm -ing' for every day!): 1) ❌ 'I'm eating at 8:30.'  2) ❌ 'I'm going to market on Friday.'",
              answer: "1) I eat at half past eight.  2) I go to the market on Friday.",
              oromo: "Wanta guyyaa hunda hojjettuuf 'I eat / I go' fayyadami (I'm eating / I'm going miti!)."
            },
            {
              clue: "One Friend Question ('Does she...?'): Answer BOTH ways (🟢 YES and 🔴 NO): 'Does she cook dinner at home?'",
              answer: "🟢 Yes, she does. She cooks dinner. / 🔴 No, she doesn't. She doesn't cook dinner.",
              oromo: "Isheen mana keessatti irbaata ni bilcheessitii? → 🟢 Yes, she does. / 🔴 No, she doesn't."
            }
          ]
        }
      ],
      final: {
        category: "ABDI'S COMPLETE DAY & WEEK 🇪🇹",
        clue: "Say 5 clean sentences about your real life! 1) Name & Country 🇪🇹  2) What time you wake up ⏰  3) One thing you DO every day 🟢  4) One thing you DON'T do 🔴  5) Where you go on Friday or in town 🏙️",
        answer: "1) My name is Abdi and I am from Ethiopia. 2) I wake up at seven o'clock. 3) I drink coffee and watch my phone. 4) I don't watch TV. 5) I go to the market on Friday.",
        oromo: "Hima 5 waa'ee jireenya keetii dubbadhu: 1) Maqaa & Biyya 2) Sa'aatii itti kaatu 3) Wanta guyyaa hunda hojjettu 4) Wanta hin hojjenne (I don't...) 5) Jimaata eessa akka deemtu (I go to the...)."
      }
    },

    abdi_directions: {
      name: "Abdi's Lesson 8: Directions & Town 🧭🇪🇹",
      categories: [
        {
          title: "1. The 4 Moves 🧭",
          clues: [
            {
              clue: "Show/say this direction: ⬆️ (Walk forward)",
              answer: "Go straight.",
              oromo: "Qajeelaa deemi."
            },
            {
              clue: "Show/say this direction: ⬅️",
              answer: "Turn left.",
              oromo: "Gara bitaatti gori."
            },
            {
              clue: "Show/say this direction: ➡️",
              answer: "Turn right.",
              oromo: "Gara mirgaatti gori."
            },
            {
              clue: "Show/say this sign: 🛑 (You arrived!)",
              answer: "Stop.",
              oromo: "Dhaabbadhu."
            },
            {
              clue: "Say all 4 moves in order: ⬆️, ⬅️, ➡️, 🛑!",
              answer: "Go straight. Turn left. Turn right. Stop.",
              oromo: "Qajeelaa deemi. Gara bitaatti gori. Gara mirgaatti gori. Dhaabbadhu."
            }
          ]
        },
        {
          title: "2. Ask Politely 🙋🏾‍♂️",
          clues: [
            {
              clue: "What 2 polite words do we say FIRST before asking for directions?",
              answer: "Excuse me!",
              oromo: "Dhiifama!"
            },
            {
              clue: "Fix this sentence: 'Where is coffee shop?' (1 word is missing!)",
              answer: "Where is THE coffee shop? (Or: Excuse me, where is the coffee shop?)",
              oromo: "Maqaalee iddoo dura 'the' galchi: Where is THE coffee shop?"
            },
            {
              clue: "Ask Lewis where the MARKET is! (Start with 'Excuse me...')",
              answer: "Excuse me, where is the market?",
              oromo: "Dhiifama, gabaan eessa jira?"
            },
            {
              clue: "Ask Lewis where the HOSPITAL is! (Start with 'Excuse me...')",
              answer: "Excuse me, where is the hospital?",
              oromo: "Dhiifama, hospitaalli eessa jira?"
            },
            {
              clue: "Ask Lewis for 2 places in town: 1) Gym  2) Bank",
              answer: "1) Excuse me, where is the gym?  2) Excuse me, where is the bank?",
              oromo: "1) Dhiifama, jiimiin eessa jira?  2) Dhiifama, baankiin eessa jira?"
            }
          ]
        },
        {
          title: "3. Where Is It? 📍",
          clues: [
            {
              clue: "Choose A or B: 'It is ___ the left.'  A) in   B) on",
              answer: "B) It is ON the left.",
              oromo: "Bitaa irra jira → ON the left."
            },
            {
              clue: "Choose A or B: 'It is ___ the right.'  A) on   B) at",
              answer: "A) It is ON the right.",
              oromo: "Mirga irra jira → ON the right."
            },
            {
              clue: "The coffee shop is beside the park. Say it with 'next to'!",
              answer: "It is next to the park.",
              oromo: "Manni bunaa paarkii bira jira → It is next to the park."
            },
            {
              clue: "Fix this sentence: 'Go straight. It is in the right.'",
              answer: "Go straight. It is ON the right.",
              oromo: "'in the right' hin jedhamu → 'ON the right' jedhi."
            },
            {
              clue: "Say 2 sentences: Turn left + next to the market.",
              answer: "Turn left. It is next to the market.",
              oromo: "Gara bitaatti gori. Gabaa bira jira."
            }
          ]
        },
        {
          title: "4. Town Places 🏙️",
          clues: [
            {
              clue: "Where do you drink coffee in town? ☕",
              answer: "The coffee shop.",
              oromo: "Mana bunaa (The coffee shop)."
            },
            {
              clue: "Where do you buy food and fruit? 🧺",
              answer: "The market.",
              oromo: "Gabaa (The market)."
            },
            {
              clue: "Where does a doctor work? 🏥",
              answer: "The hospital.",
              oromo: "Hospitaala (The hospital)."
            },
            {
              clue: "Where do you exercise and lift weights? 💪",
              answer: "The gym.",
              oromo: "Jiimii (The gym)."
            },
            {
              clue: "Say a full sentence: 'I go to the ___ on Friday.'",
              answer: "I go to the market on Friday. (Or: coffee shop / gym / park)",
              oromo: "Jimaata gara gabaa nan deema."
            }
          ]
        },
        {
          title: "5. 3-Step Guide 🚕",
          clues: [
            {
              clue: "Fix the mistake: 'Go left straight.'",
              answer: "Go straight. Turn left.",
              oromo: "Hima gabaabaa 2 dubbadhu: Go straight. Turn left."
            },
            {
              clue: "Give 2-step directions: ⬆️ then ➡️!",
              answer: "Go straight. Turn right.",
              oromo: "Qajeelaa deemi. Gara mirgaatti gori."
            },
            {
              clue: "Give 3-step directions to the Coffee Shop: ⬆️, ⬅️, next to the park.",
              answer: "Go straight. Turn left. It is next to the park.",
              oromo: "Qajeelaa deemi. Gara bitaatti gori. Paarkii bira jira."
            },
            {
              clue: "Give 3-step directions to the Cinema: ⬆️, ➡️, on the right.",
              answer: "Go straight. Turn right. It is on the right.",
              oromo: "Qajeelaa deemi. Gara mirgaatti gori. Mirga irra jira."
            },
            {
              clue: "Roleplay: Lewis asks 'Excuse me, where is the bank?' Guide him in 3 short sentences!",
              answer: "Go straight. Turn left (or right). It is next to the market / on the left!",
              oromo: "Hima gabaabaa 3n kallattii agarsiisi!"
            }
          ]
        }
      ],
      final: {
        category: "ABDI'S REAL NEIGHBORHOOD 🇪🇹",
        clue: "Imagine Lewis is outside your house in Ethiopia! 1) Ask politely where the coffee shop is.  2) Give 3 clean direction sentences to get there (Go straight / Turn left or right / It is next to or on the left/right)!",
        answer: "1) Excuse me, where is the coffee shop?  2) Go straight. Turn left. It is on the right (next to the market).",
        oromo: "Lewis mana kee bira jira! 1) 'Excuse me, where is the coffee shop?' jedhi. 2) Hima 3n kallattii itti agarsiisi!"
      }
    },

    conversation: {
      name: "Conversation & Life (B1–B2)",
      categories: [
        {
          title: "Travel & Places",
          clues: [
            { clue: "Name 3 things you always pack in your carry-on bag and explain why.", answer: "Open-ended speaking prompt (check vocabulary & reasons)" },
            { clue: "Describe your favorite trip you have ever taken in 3 sentences using the past simple.", answer: "Open-ended (check past simple verbs)" },
            { clue: "Roleplay: You missed your train. Ask the station clerk for the next available route.", answer: "Polite request: 'Excuse me, could you tell me when the next train leaves?'" },
            { clue: "Compare traveling alone vs. traveling with friends using at least 2 comparatives.", answer: "e.g., 'Traveling alone is more flexible, whereas traveling with friends is livelier.'" },
            { clue: "If you could live in any city for one year, where would you go and why? (Use 2nd conditional)", answer: "e.g., 'If I lived in Tokyo, I would explore...'" }
          ]
        },
        {
          title: "Idioms & Expressions",
          clues: [
            { clue: "What does 'a piece of cake' mean? Use it in a sentence.", answer: "Something very easy to do." },
            { clue: "If someone says 'I'm feeling under the weather,' how do they feel?", answer: "Slightly sick or unwell." },
            { clue: "Explain the idiom 'break the ice' and give an example situation.", answer: "To make people feel comfortable in a new social situation." },
            { clue: "What does 'hit the nail on the head' mean?", answer: "To describe exactly what is causing a situation or problem; to be completely right." },
            { clue: "Use 'on the same page' in a workplace or study sentence.", answer: "Agreeing about what needs to be done / having the same understanding." }
          ]
        },
        {
          title: "Fix the Mistake",
          clues: [
            { clue: "Correct this sentence: 'She don't like waking up early.'", answer: "'She doesn't like waking up early.'" },
            { clue: "Correct this sentence: 'I am living here since three years.'", answer: "'I have been living / have lived here for three years.'" },
            { clue: "Correct this sentence: 'He suggested me to take a taxi.'", answer: "'He suggested that I take a taxi' or 'He suggested taking a taxi.'" },
            { clue: "Correct this sentence: 'Despite of the rain, we went hiking.'", answer: "'Despite the rain...' or 'In spite of the rain...'" },
            { clue: "Correct this sentence: 'If I would have known, I would have called you.'", answer: "'If I had known, I would have called you.'" }
          ]
        },
        {
          title: "Quick Debate",
          clues: [
            { clue: "Cats or dogs? Give 2 reasons for your choice.", answer: "Open-ended opinion + reasons" },
            { clue: "Is working from home better than working in an office? Give 1 pro and 1 con.", answer: "Open-ended balanced argument" },
            { clue: "Should schools ban smartphones during class? Defend your opinion for 30 seconds.", answer: "Open-ended persuasive speaking" },
            { clue: "Money vs. Free time: Which matters more in your 30s?", answer: "Open-ended opinion with justification" },
            { clue: "Will AI replace language teachers, or just change how we learn? Explain.", answer: "Open-ended future prediction & reasoning" }
          ]
        },
        {
          title: "Storytelling",
          clues: [
            { clue: "Invent a 2-sentence story using these words: 'umbrella' and 'airport'.", answer: "Creative speaking check" },
            { clue: "What is the funniest or strangest food you've ever tried?", answer: "Open-ended past experience" },
            { clue: "Describe a movie you love without saying its title—can your teacher guess it?", answer: "Descriptive speaking / circumlocution" },
            { clue: "Continue this story: 'I opened my front door and saw a giant blue envelope...'", answer: "Creative past-tense narrative" },
            { clue: "Tell a 30-second story about a small problem that turned into a great memory.", answer: "Narrative fluency check" }
          ]
        }
      ],
      final: {
        category: "WORLD FLAGS & GEOGRAPHY",
        clue: "Name the only sovereign country in the world whose national flag is not a rectangle or square.",
        answer: "Nepal"
      }
    },

    grammar: {
      name: "Grammar & Vocab Lab (A2–B1)",
      categories: [
        {
          title: "Prepositions",
          clues: [
            { clue: "Fill in: 'The meeting starts ___ 9:30 AM ___ Monday.'", answer: "at / on" },
            { clue: "Fill in: 'I'm really interested ___ learning photography.'", answer: "in" },
            { clue: "Fill in: 'She arrived ___ the airport two hours early.'", answer: "at" },
            { clue: "Fill in: 'He apologized ___ being late to the lesson.'", answer: "for" },
            { clue: "Fill in: 'We've been waiting ___ the bus ___ twenty minutes.'", answer: "for / for" }
          ]
        },
        {
          title: "Phrasal Verbs",
          clues: [
            { clue: "What does 'wake up' vs. 'get up' mean?", answer: "Wake up = stop sleeping; Get up = leave your bed." },
            { clue: "Replace the bold word: 'Please **cancel** the meeting.' (call ___)", answer: "call off" },
            { clue: "Fill in: 'I ran ___ an old friend at the supermarket yesterday.'", answer: "into (ran into)" },
            { clue: "What does 'put off' mean? Use it in a sentence.", answer: "To postpone / delay doing something." },
            { clue: "Explain 'look forward to' and make a sentence with a verb after it.", answer: "Be excited about something in the future (+ -ing: 'I look forward to seeing you.')" }
          ]
        },
        {
          title: "Past vs. Present",
          clues: [
            { clue: "Make a negative sentence in the past simple with the verb 'buy'.", answer: "e.g., 'I didn't buy anything yesterday.'" },
            { clue: "Choose one: 'I (saw / have seen) that movie three times already.'", answer: "have seen" },
            { clue: "Ask your teacher a question starting with 'Have you ever...?'", answer: "e.g., 'Have you ever been to Japan?'" },
            { clue: "Combine using 'while': 'I / cook dinner' + 'the phone / ring'.", answer: "'While I was cooking dinner, the phone rang.'" },
            { clue: "Explain the difference between 'I used to play tennis' and 'I'm used to playing tennis.'", answer: "Past habit vs. being accustomed/comfortable with something now." }
          ]
        },
        {
          title: "Synonyms",
          clues: [
            { clue: "Give a stronger synonym for 'very big'.", answer: "huge / enormous / massive / gigantic" },
            { clue: "Give a stronger synonym for 'very tired'.", answer: "exhausted / worn out" },
            { clue: "Give a polite synonym for 'cheap' (when describing good value).", answer: "affordable / reasonable / inexpensive" },
            { clue: "Give 2 synonyms for 'happy'.", answer: "glad / thrilled / delighted / cheerful" },
            { clue: "What is a more formal word for 'ask for'?", answer: "request" }
          ]
        },
        {
          title: "Make a Question",
          clues: [
            { clue: "Ask your teacher about their weekend plans.", answer: "e.g., 'What are you going to do this weekend?'" },
            { clue: "Turn this into a question: 'You live near the city center.'", answer: "'Do you live near the city center?'" },
            { clue: "Make a polite indirect question: 'Where is the nearest subway station?'", answer: "'Could you tell me where the nearest subway station is?'" },
            { clue: "Ask a question using 'How long...?'", answer: "e.g., 'How long have you been teaching?'" },
            { clue: "Make a question with 'would you rather'.", answer: "e.g., 'Would you rather live by the sea or in the mountains?'" }
          ]
        }
      ],
      final: {
        category: "ENGLISH LANGUAGE ORIGINS",
        clue: "Which 1066 historical event flooded English with over 10,000 French words—creating pairs like 'cow/beef' and 'pig/pork'?",
        answer: "The Norman Conquest (Battle of Hastings)"
      }
    },

    trivia: {
      name: "Nerd & Board Game Trivia",
      categories: [
        {
          title: "Board Games & Tabletop",
          clues: [
            { clue: "In Settlers of Catan, what are the 5 resources players collect and trade?", answer: "Brick, Lumber (Wood), Ore, Grain (Wheat), and Wool (Sheep)" },
            { clue: "In Dungeons & Dragons, what 20-sided die is iconic—and what happens on a 'Nat 1' vs. a 'Nat 20'?", answer: "A d20; Nat 1 = Critical Fail, Nat 20 = Critical Success" },
            { clue: "In Chess, which piece is the only one that can jump over others, and what is the special move with a King and Rook called?", answer: "The Knight; Castling" },
            { clue: "In which hit cooperative board game do players race to cure 4 global diseases before outbreaks overwhelm the world?", answer: "Pandemic" },
            { clue: "Explain the difference between a 'Eurogame' (like Carcassonne or Ticket to Ride) and an 'Ameritrash' game—and which style do you prefer?", answer: "Eurogames focus on strategy, resource management, and low luck; Ameritrash focuses on theme, drama, combat, and dice/luck." }
          ]
        },
        {
          title: "Sci-Fi & Fantasy Lore",
          clues: [
            { clue: "In The Lord of the Rings, what Elvish word must you speak to open the Doors of Durin (Mines of Moria)?", answer: "'Mellon' (meaning 'friend')" },
            { clue: "In Star Wars, Han Solo brags about the Kessel Run in 12 'parsecs'. Why is that scientifically funny?", answer: "A parsec is a unit of distance (~3.26 light-years), not time!" },
            { clue: "In Dune, what are the giant sandworms of Arrakis called by the Fremen, and why is 'Spice' (melange) so valuable?", answer: "Shai-Hulud; it extends life and enables interstellar space navigation" },
            { clue: "Isaac Asimov wrote the Three Laws of Robotics. Can you name at least two of them?", answer: "1) Don't harm humans (or allow harm); 2) Obey humans unless it breaks Law 1; 3) Protect own existence unless it breaks Laws 1 or 2" },
            { clue: "In The Hitchhiker's Guide to the Galaxy, Deep Thought says the Answer to Life, the Universe, and Everything is 42. Why wasn't that helpful?", answer: "Because nobody knew what the actual Ultimate Question was!" }
          ]
        },
        {
          title: "Weird Science & Mindbenders",
          clues: [
            { clue: "Which planet in our solar system rotates on its side (~98° tilt), and which one spins backwards?", answer: "Uranus tilts on its side; Venus spins backwards (retrograde)" },
            { clue: "What famous quantum physics thought experiment involves a cat in a box that is both alive and dead until observed?", answer: "Schrödinger's Cat" },
            { clue: "If you could fold a standard piece of paper in half 42 times, roughly how thick would it be?", answer: "Thick enough to reach the Moon! (Exponential growth: ~440,000 km)" },
            { clue: "What is the 'Fermi Paradox'?", answer: "The contradiction between the high probability of alien life in a huge universe and the total lack of evidence or contact so far" },
            { clue: "What metal is liquid at room temperature, and what other metal melts right in your hand at ~30°C?", answer: "Mercury (liquid at room temp) and Gallium (melts in your hand!)" }
          ]
        },
        {
          title: "Gaming & Tech History",
          clues: [
            { clue: "What classic 1980s puzzle video game was created by Soviet software engineer Alexey Pajitnov?", answer: "Tetris" },
            { clue: "In early computing, why did software glitches get called 'bugs'?", answer: "In 1947, Grace Hopper's team found an actual moth stuck inside a relay of the Harvard Mark II computer—popularizing 'debugging'" },
            { clue: "What does 'NPC' stand for in games, and how do people use it as internet slang today?", answer: "Non-Player Character; slang for someone who seems to follow a script or lacks original thought" },
            { clue: "In 1996 Japan, what were the original two Pokémon Game Boy versions (before Red & Blue internationally)?", answer: "Pokémon Red and Pokémon Green" },
            { clue: "Recite the classic 'Konami Code' cheat sequence from NES games like Contra!", answer: "Up, Up, Down, Down, Left, Right, Left, Right, B, A (Start)" }
          ]
        },
        {
          title: "Logic, Riddles & Wordplay",
          clues: [
            { clue: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", answer: "An echo" },
            { clue: "What 5-letter English word becomes shorter when you add two letters to it?", answer: "'Short' (+ er = shorter)" },
            { clue: "You have a 3-liter jug and a 5-liter jug, plus unlimited water. How do you measure exactly 4 liters?", answer: "Fill 5L -> pour into 3L (2L left). Empty 3L, pour 2L into 3L. Fill 5L, pour 1L to top off 3L -> 4L left in 5L!" },
            { clue: "What is a 'portmanteau' word? Give 2 examples (nerdy or everyday)!", answer: "A blend of two words: e.g., cosplay (costume+play), cyborg, pixel, podcast, brunch" },
            { clue: "The Monty Hall Problem: 3 doors (1 car, 2 goats). You pick #1. Host opens #3 (goat) and offers to let you switch to #2. Should you switch, stay, or does it not matter?", answer: "Switch! Switching gives a 2/3 chance of winning vs. 1/3 if you stay" }
          ]
        }
      ],
      final: {
        category: "CLASSIC BOARD GAMES",
        clue: "Originally patented in 1904 by Elizabeth Magie as 'The Landlord's Game' to warn against concentrated wealth, what is this iconic board game?",
        answer: "Monopoly"
      }
    },

    dominika: {
      name: "Dominika's Favorites (Trivia)",
      categories: [
        {
          title: "TV Series & Cinema",
          clues: [
            { clue: "In 'Gilmore Girls', what is the name of the cozy small town in Connecticut where Lorelai and Rory live—and what is the name of Luke's business?", answer: "Stars Hollow, and Luke's Diner" },
            { clue: "In 'A Beautiful Mind' (2001), Russell Crowe plays Nobel Prize-winning mathematician John Nash. Which branch of mathematics/economics did he revolutionize?", answer: "Game Theory (famous for the Nash Equilibrium)" },
            { clue: "'The Theory of Everything' tells the life story of physicist Stephen Hawking. What is the title of his bestselling 1988 book about the universe?", answer: "A Brief History of Time" },
            { clue: "In the modern 'Planet of the Apes' trilogy, what is the name of the intelligent chimpanzee leader played by Andy Serkis?", answer: "Caesar" },
            { clue: "In 'Gilmore Girls', before attending Yale University, Rory transfers to an elite private prep school. What is its name?", answer: "Chilton (Chilton Preparatory School)" }
          ]
        },
        {
          title: "Food, Curry & Czech Beer",
          clues: [
            { clue: "In Indian cuisine, what is the traditional cylindrical clay oven used to bake naan bread and roast meats called?", answer: "A tandoor" },
            { clue: "The world's first golden Pilsner lager was brewed in 1842 in which Czech city—and what is the famous brewery called?", answer: "Plzeň (Pilsen), and Pilsner Urquell" },
            { clue: "Which bright yellow-orange spice gives Indian curry its signature golden color?", answer: "Turmeric" },
            { clue: "In classic Italian pasta, what are the only two main ingredients (besides pasta and water) in 'Cacio e Pepe'?", answer: "Pecorino Romano cheese and black pepper" },
            { clue: "Gin gets its signature crisp, piney flavor from which small blue-purple berry?", answer: "Juniper berry" }
          ]
        },
        {
          title: "Spain, Portugal & Dubai",
          clues: [
            { clue: "Which famous unfinished basilica in Barcelona was designed by Antoni Gaudí and has been under construction since 1882?", answer: "La Sagrada Família" },
            { clue: "In Dubai, what is the name of the tallest building in the world—and roughly how tall is it (within 50 meters)?", answer: "Burj Khalifa (828 meters / 2,717 ft)" },
            { clue: "Lisbon is famous for its yellow trams and a soulful traditional Portuguese music genre. What is that music style called?", answer: "Fado" },
            { clue: "Olomouc in Czechia is famous for a UNESCO World Heritage Baroque monument in its Upper Square. What is it?", answer: "The Holy Trinity Column" },
            { clue: "Portugal's famous sweet fortified wine (Port) is named after which coastal city in northern Portugal?", answer: "Porto" }
          ]
        },
        {
          title: "Music, Nightlife & Culture",
          clues: [
            { clue: "Where does the word 'speakeasy' (for a hidden cocktail bar) come from historically?", answer: "1920s US Prohibition—patrons had to 'speak easy' (quietly) to avoid alerting police to illegal bars" },
            { clue: "Which iconic Swedish pop group sang 'Dancing Queen', 'Mamma Mia', and 'Gimme! Gimme! Gimme!'?", answer: "ABBA" },
            { clue: "In a classic Gin & Tonic, what bitter ingredient in tonic water makes the drink glow bright blue under UV blacklight?", answer: "Quinine" },
            { clue: "Which 2003 rock/club anthem by The Killers starts with 'Coming out of my cage and I've been doing just fine'?", answer: "'Mr. Brightside'" },
            { clue: "Czechia consistently ranks #1 in the world for what beer-related statistic?", answer: "Beer consumption per capita (most liters per person per year)" }
          ]
        },
        {
          title: "Semiconductors & Business",
          clues: [
            { clue: "Which chemical element (symbol Si, atomic number 14) is the foundational material used to make almost all modern microchips?", answer: "Silicon" },
            { clue: "What does 'Moore's Law' predict about the number of transistors on a microchip?", answer: "It doubles roughly every two years" },
            { clue: "In corporate leadership, what do the three most common 'C-level' titles—CEO, CFO, and COO—stand for?", answer: "Chief Executive Officer, Chief Financial Officer, and Chief Operating Officer" },
            { clue: "Which famous region in northern California is named after the semiconductor industry that boomed there in the 1950s–70s?", answer: "Silicon Valley" },
            { clue: "In B2B finance, what does it mean when a company is declared 'insolvent'?", answer: "It cannot pay its debts when they are due (or its liabilities exceed its assets)" }
          ]
        }
      ],
      final: {
        category: "GLOBAL TECH & SEMICONDUCTORS",
        clue: "Which single island produces over 60% of the world's semiconductors (and over 90% of the most advanced chips), largely thanks to a company called TSMC?",
        answer: "Taiwan (Taiwan Semiconductor Manufacturing Company)"
      }
    },

    worachon: {
      name: "Worachon's Favorites (Trivia)",
      categories: [
        {
          title: "Brain & Medicine",
          clues: [
            { clue: "Why can neurosurgeons perform an awake craniotomy without the patient feeling pain in the brain itself?", answer: "Brain tissue has no pain receptors (nociceptors)" },
            { clue: "What is the tough outermost membrane (the 'mother') that surrounds the brain and spinal cord—and causes pain when stretched?", answer: "The dura mater" },
            { clue: "Which muscular valve at the bottom of the stomach controls the flow of partially digested food into the small intestine?", answer: "The pyloric sphincter" },
            { clue: "Why do antibiotics kill bacteria effectively but have zero effect on viruses like influenza?", answer: "Viruses lack cell walls/ribosomes and replicate inside host cells" },
            { clue: "In 1928, Alexander Fleming accidentally discovered the world's first true antibiotic from a moldy Petri dish. What was it?", answer: "Penicillin" }
          ]
        },
        {
          title: "Physics & Optics",
          clues: [
            { clue: "What optical phenomenon traps light inside a fiber-optic cable's core using a lower-index cladding?", answer: "Total internal reflection" },
            { clue: "In 1621, which Dutch astronomer formulated the law relating angles of incidence and refraction (n1 sin θ1 = n2 sin θ2)?", answer: "Willebrord Snellius (Snell's Law)" },
            { clue: "What is the shift in frequency of a wave (sound or light) when its source moves toward or away from an observer?", answer: "The Doppler effect" },
            { clue: "What type of boundary occurs when two tectonic plates collide—often forming mountains or deep ocean trenches?", answer: "A convergent boundary (subduction zone)" },
            { clue: "Roughly how fast does light travel in a vacuum (in kilometers per second)?", answer: "~300,000 km/s (299,792 km/s)" }
          ]
        },
        {
          title: "History & Thailand",
          clues: [
            { clue: "On October 23, Thailand honors 'Wan Piyamaharaj' (King Chulalongkorn Day). Which Thai monarch is remembered by that title?", answer: "King Rama V (Chulalongkorn)" },
            { clue: "What lightweight, cork-lined sun hat became an iconic 19th-century symbol in Southeast Asia and colonial-era exploration?", answer: "A pith helmet" },
            { clue: "Which historic Thai capital was sacked in 1767 before the capital moved to Thonburi and then Bangkok?", answer: "Ayutthaya" },
            { clue: "In 1967, five Southeast Asian nations signed the Bangkok Declaration to found which regional organization?", answer: "ASEAN (Association of Southeast Asian Nations)" },
            { clue: "Thailand's capital is known internationally as Bangkok, but its traditional Thai name begins with which two words meaning 'City of Angels'?", answer: "Krung Thep (Krung Thep Maha Nakhon)" }
          ]
        },
        {
          title: "Science & Memes",
          clues: [
            { clue: "Which evolutionary biologist coined the word 'meme' in his 1976 book 'The Selfish Gene'?", answer: "Richard Dawkins" },
            { clue: "What does the gene-editing acronym CRISPR stand for (or what bacterial system inspired it)?", answer: "Clustered Regularly Interspaced Short Palindromic Repeats (bacterial immune defense)" },
            { clue: "Whose 1952 X-ray diffraction image ('Photo 51') was crucial to discovering the double-helix structure of DNA?", answer: "Rosalind Franklin" },
            { clue: "In genetics, what type of RNA carries the genetic code from DNA in the nucleus to a ribosome to build proteins?", answer: "mRNA (messenger RNA)" },
            { clue: "What is the powerhouse organelle of a eukaryotic cell that carries its own separate maternal DNA?", answer: "Mitochondrion (mitochondria)" }
          ]
        },
        {
          title: "Public Policy & Law",
          clues: [
            { clue: "In constitutional law, what are the three branches in the 'separation of powers'?", answer: "Executive, Legislative, and Judicial" },
            { clue: "What Latin legal principle means courts should follow previous judicial decisions (precedent)?", answer: "Stare decisis" },
            { clue: "Which UN index measures a country's development using life expectancy, education, and income—rather than GDP alone?", answer: "HDI (Human Development Index)" },
            { clue: "What ancient Greek ethical pledge—historically attributed to the 'Father of Medicine'—is associated with 'do no harm'?", answer: "The Hippocratic Oath" },
            { clue: "In economics, what term describes a cost or benefit of an activity that affects an unrelated third party (like pollution or vaccines)?", answer: "An externality" }
          ]
        }
      ],
      final: {
        category: "NEUROSCIENCE & MEDICAL HISTORY",
        clue: "Which 19th-century French physician discovered the brain region responsible for speech production—now named after him—by studying a patient nicknamed 'Tan'?",
        answer: "Paul Broca (Broca's area)"
      }
    },

    clemens: {
      name: "Clemens' Favorites (Trivia)",
      categories: [
        {
          title: "Flight & Aerodynamics",
          clues: [
            { clue: "In aerodynamics, what happens to a glider's wing when the 'angle of attack' becomes too steep and airflow separates?", answer: "An aerodynamic stall (loss of lift)" },
            { clue: "What rising columns of warm air allow motorless sailplanes and eagles to climb high without an engine?", answer: "Thermals" },
            { clue: "Which 19th-century German aviation pioneer—the 'Glider King'—made over 2,000 documented flights near Berlin before 1896?", answer: "Otto Lilienthal" },
            { clue: "Which Swiss mathematician's principle explains why faster-moving air over a curved wing creates lower pressure?", answer: "Bernoulli's principle (Daniel Bernoulli)" },
            { clue: "What speed threshold—roughly 1,235 km/h at sea level—is known as Mach 1?", answer: "The speed of sound" }
          ]
        },
        {
          title: "Cinema & Literature",
          clues: [
            { clue: "Who wrote the classic 1929 World War I anti-war novel 'All Quiet on the Western Front' ('Im Westen nichts Neues')?", answer: "Erich Maria Remarque" },
            { clue: "Which Dutch filmmaker directed the 1997 satirical sci-fi film 'Starship Troopers'—as well as 'RoboCop' and 'Total Recall'?", answer: "Paul Verhoeven" },
            { clue: "Who wrote the 1959 sci-fi novel 'Starship Troopers' (played straight, unlike Verhoeven's satire)?", answer: "Robert A. Heinlein" },
            { clue: "Which Scottish-founded Rockstar studio created the 'Grand Theft Auto' series?", answer: "Rockstar North (formerly DMA Design)" },
            { clue: "In George Orwell's '1984', what is the name of the totalitarian state's all-seeing surveillance figurehead?", answer: "Big Brother" }
          ]
        },
        {
          title: "Cold War & History",
          clues: [
            { clue: "What was the full German name (or English translation) of East Germany's secret police, the 'Stasi'?", answer: "Ministerium für Staatssicherheit (Ministry for State Security)" },
            { clue: "On what exact date (day, month, year) did the Berlin Wall fall?", answer: "November 9, 1989" },
            { clue: "In 1955, whose refusal to give up her bus seat sparked the Montgomery Bus Boycott in the US Civil Rights Movement?", answer: "Rosa Parks" },
            { clue: "In which 1963 Washington, D.C. speech did Martin Luther King Jr. deliver the famous 'I Have a Dream' refrain?", answer: "The March on Washington for Jobs and Freedom" },
            { clue: "What was the famous Cold War Allied crossing point between the American and Soviet zones in Berlin?", answer: "Checkpoint Charlie" }
          ]
        },
        {
          title: "Sports & Games",
          clues: [
            { clue: "In standard 8-ball pool, which numbered ball is solid black and must be pocketed last to win?", answer: "The 8-ball" },
            { clue: "In cricket, how many wooden stumps make up a single wicket?", answer: "Three stumps" },
            { clue: "What is the exact official distance of a marathon race (in kilometers or miles)?", answer: "42.195 km (26.2 miles)" },
            { clue: "In the Tour de France, what color jersey is worn by the overall race leader?", answer: "Yellow (Maillot Jaune)" },
            { clue: "In the classic grid game 'Connect Four' ('Vier Gewinnt'), how many columns wide is the standard board?", answer: "7 columns (by 6 rows)" }
          ]
        },
        {
          title: "Berlin, Bavaria & Mallorca",
          clues: [
            { clue: "What is the name of Munich's famous open-air food market near Marienplatz?", answer: "Viktualienmarkt" },
            { clue: "Which large glacial lake southwest of Munich is famous for views of the Alps and King Ludwig II's tragic end?", answer: "Starnberger See (Lake Starnberg)" },
            { clue: "What is the capital city of Mallorca and the Balearic Islands?", answer: "Palma (Palma de Mallorca)" },
            { clue: "The Bavarian/Austrian greeting 'Servus' comes from a Latin word meaning what?", answer: "Servant / slave ('at your service')" },
            { clue: "Which 18th-century neoclassical monument in Berlin was topped by the four-horse Quadriga chariot?", answer: "The Brandenburg Gate" }
          ]
        }
      ],
      final: {
        category: "WORLD LITERATURE & FILM",
        clue: "In 1930, the Hollywood film adaptation of 'All Quiet on the Western Front' won Best Picture—only to be banned in Germany by which future Nazi Propaganda Minister?",
        answer: "Joseph Goebbels"
      }
    },

    hania: {
      name: "Hania's Favorites (Trivia)",
      categories: [
        {
          title: "Cosmetic Chemistry",
          clues: [
            { clue: "Azelaic acid is prized for treating acne and hyperpigmentation—but why is it notoriously difficult to formulate into a smooth cream?", answer: "It is practically insoluble in cold water (and most common oils), requiring high heat or special solvents" },
            { clue: "Naturally occurring azelaic acid is produced on healthy human skin by which yeast species—and can also be derived from grains like barley and wheat?", answer: "Malassezia furfur (Pityrosporum ovale)" },
            { clue: "In cosmetic chemistry, what is an 'emulsion'—and what role does a surfactant/emulsifier play?", answer: "A stable blend of oil and water; the emulsifier bridges both phases so they don't separate" },
            { clue: "In sunscreen testing, what do the letters 'SPF' stand for—and does SPF measure protection primarily against UVA or UVB?", answer: "Sun Protection Factor; it measures UVB (burning) protection" },
            { clue: "In skincare, which vitamin's active amide form is Niacinamide, and which vitamin is Retinol derived from?", answer: "Niacinamide = Vitamin B3; Retinol = Vitamin A" }
          ]
        },
        {
          title: "RP & Connected Speech",
          clues: [
            { clue: "In British English (SSBE), when you pronounce 'Wednesday' as /ˈwenzdeɪ/ or 'handbag' as /ˈhæmbæɡ/, which connected-speech process drops the /d/?", answer: "Elision (specifically consonant cluster elision)" },
            { clue: "In 'hot tea' or 'black coat', you hold the consonant once rather than releasing it twice. What is this phonological term?", answer: "Gemination" },
            { clue: "When a British speaker says 'law‿r‿and order' or 'the idea‿r‿of it', what is that inserted /r/ sound called?", answer: "Intrusive /r/" },
            { clue: "What phonological process turns 'would you' into /wʊdʒu/ and 'last year' into /lɑːstʃɪə/?", answer: "Yod-coalescence (/t/+/j/ → /tʃ/, /d/+/j/ → /dʒ/)" },
            { clue: "In British intonation, what does a Fall-Rise (↘↗) pitch contour on 'Well, it's interesting...' usually signal?", answer: "Polite reservation, hesitation, or an unspoken 'but...'" }
          ]
        },
        {
          title: "British Subtext & Idioms",
          clues: [
            { clue: "What rhetorical figure of speech uses understatement by negating the opposite—like saying 'not half bad' to mean 'very good'?", answer: "Litotes" },
            { clue: "When a British colleague says, 'With the greatest respect, I'm not entirely convinced,' what is the actual subtext?", answer: "They strongly disagree / think your argument has a major blind spot" },
            { clue: "If someone says 'Let's park that for now until the dust settles,' what do they really mean?", answer: "The idea is dead on arrival / let's drop it gracefully and move on" },
            { clue: "What does the idiom 'iron out a few creases' mean—and what is the American English word for 'crease'?", answer: "Fix small remaining problems; US English uses 'wrinkle'" },
            { clue: "Which London-based business newspaper has been printed on salmon-pink paper since 1893?", answer: "The Financial Times (FT)" }
          ]
        },
        {
          title: "Style, Judo & Silhouettes",
          clues: [
            { clue: "In fashion styling, what is the opposite of an 'hourglass' silhouette—characterized by broad shoulders and narrow hips?", answer: "An inverted triangle (or reverse triangle)" },
            { clue: "In 1882, which Japanese educator founded Judo ('the gentle way') at the Kodokan in Tokyo?", answer: "Jigoro Kano" },
            { clue: "What 3D technical drawing method—from the Greek for 'equal measure'—draws X, Y, and Z axes at 120° angles?", answer: "Isometric projection (isometry)" },
            { clue: "In 1999's 'The Matrix', who designed the iconic dark monochrome trench coats and minimalist silhouettes?", answer: "Kym Barrett" },
            { clue: "What Polish national holiday is celebrated every year on November 11?", answer: "Polish Independence Day (Święto Niepodległości)" }
          ]
        },
        {
          title: "Survival & Borders",
          clues: [
            { clue: "In the 'Rule of Threes' for castaway survival, how long can a person typically survive without air, without water, and without food?", answer: "3 minutes without air, 3 days without water, 3 weeks without food" },
            { clue: "Which desert-island survival device uses sunlight and plastic sheeting to condense drinkable fresh water from seawater?", answer: "A solar still" },
            { clue: "Who wrote the 1719 castaway novel 'Robinson Crusoe'—inspired by Scottish sailor Alexander Selkirk?", answer: "Daniel Defoe" },
            { clue: "Which Baltic country—famous for digital e-residency and medieval Tallinn—did Hania note has surprisingly pricey hotels compared to $8/night in Asia?", answer: "Estonia" },
            { clue: "What does 'Murphy's Law' famously state?", answer: "Anything that can go wrong will go wrong" }
          ]
        }
      ],
      final: {
        category: "BRITISH PHONETICS & HISTORY",
        clue: "Which British phonetician—often cited as the real-life inspiration for Professor Henry Higgins in 'Pygmalion'—taught and helped standardize Received Pronunciation in the early 20th century?",
        answer: "Daniel Jones (or Henry Sweet, the primary model for Shaw's Henry Higgins)"
      }
    },

    juanlan: {
      name: "Young Woman & the Sea (Creative Writing)",
      categories: [
        {
          title: "Plot & Characters",
          clues: [
            { clue: "Who is the real-life American swimmer played by Daisy Ridley in 'Young Woman and the Sea'?", answer: "Gertrude 'Trudy' Ederle" },
            { clue: "What childhood illness damaged Trudy's hearing, and why did her mother insist she learn to swim?", answer: "Measles; her mother wanted her daughters to survive after a deadly ferry/maritime disaster" },
            { clue: "Who was the trailblazing coach at the Women's Swimming Association (WSA) who trained and believed in Trudy?", answer: "Charlotte Epstein ('Eppy')" },
            { clue: "What disappointing result did Trudy experience at the 1924 Paris Olympics, and why?", answer: "She only won bronze individually because Coach Wolffe kept the women from training properly on the ship" },
            { clue: "How did Coach Jabez Wolffe betray Trudy during her first English Channel attempt?", answer: "He forced her out of the water / sabotaged the swim when she paused, claiming she needed rescuing" }
          ]
        },
        {
          title: "The Channel & Obstacles",
          clues: [
            { clue: "Which famous body of water—over 21 miles wide between France and England—did Trudy swim across?", answer: "The English Channel" },
            { clue: "⚡ SPEED CHALLENGE: Run and find something BIG and ROUND in your room in 10 seconds! Hold it up and pretend it's a giant jellyfish in the Channel!", answer: "Fun movement break! Bonus: describe what it feels like in 1 sensory word." },
            { clue: "Why was swimming at night extra scary for Trudy with her worsening hearing loss?", answer: "It was pitch-black, she couldn't hear well, and she had to follow the support boat's lights" },
            { clue: "🎭 ACT IT OUT: You have 10 seconds to act out swimming through freezing waves and jellyfish—NO talking!", answer: "Fun acting break! Check if he shows cold/pain/determination with his face and arms." },
            { clue: "Besides jellyfish and cold water, name 2 other dangers in the Channel—and how Trudy's boat crew helped her.", answer: "Riptides, huge waves, darkness, exhaustion; the crew shone lights, cheered, and guided her" }
          ]
        },
        {
          title: "Show, Don't Tell (Scenes)",
          clues: [
            { clue: "Scene 1: Describe Trudy stepping into the Channel WITHOUT saying 'cold', 'freezing', or 'ice'.", answer: "e.g., 'The dark water bit into her ankles like needles, stealing the breath from her lungs.'" },
            { clue: "🔍 SCAVENGER HUNT: Grab something COLD, SOFT, or SHINY in your room in 10 seconds—then describe it in 1 'Show, Don't Tell' sentence!", answer: "Open-ended sensory description (touch or sight, no boring adjectives!)" },
            { clue: "Scene 3: Show Trudy's anger at Coach Wolffe WITHOUT saying 'angry' or 'mad' (show her face or hands!).", answer: "e.g., 'Her jaw locked, her knuckles turned white on the boat rail, and she glared at him.'" },
            { clue: "Scene 4: Show Trudy's exhaustion in the final 100 meters WITHOUT saying 'tired' or 'exhausted'.", answer: "e.g., 'Each stroke felt like dragging heavy rocks, and her eyelids burned with salt.'" },
            { clue: "📣 VICTORY MOMENT: Stand up, do a 3-second victory pose, and give a 1-sentence 'Show, Don't Tell' line as Trudy touches England!", answer: "Open-ended sensory climax (legs shaking, sand under her feet, crowd roaring)" }
          ]
        },
        {
          title: "Sensory Vocab & Craft",
          clues: [
            { clue: "What does 'pitch-black' mean? Use it in a sentence about the Channel swim.", answer: "Completely dark; impossible to see (e.g., 'The Channel turned pitch-black after midnight.')" },
            { clue: "What does it mean to 'grit your teeth'? What emotion or attitude does it show?", answer: "To clench your teeth together to endure pain, anger, or push through something tough (determination)" },
            { clue: "Explain the word 'numb' and describe what happens to a swimmer's hands in icy water.", answer: "Unable to feel anything (e.g., 'Her fingers went completely numb after hours in the sea.')" },
            { clue: "Use the verb 'surge' in a dramatic sentence about ocean waves or Trudy's energy.", answer: "To move suddenly and powerfully forward (e.g., 'A massive wave surged over her head.')" },
            { clue: "Use BOTH 'against all odds' and 'break through' in 1–2 sentences about Trudy's triumph.", answer: "e.g., 'Against all odds, Trudy broke through the crashing waves and reached England.'" }
          ]
        },
        {
          title: "What If? (Story Twists)",
          clues: [
            { clue: "POV Shift: Tell the moment Trudy's father first watches her swim—in 2 sentences from HIS point of view.", answer: "Open-ended perspective shift (proud, surprised, or worried)" },
            { clue: "What If?: Imagine Trudy's sister Meg swam beside her across the Channel. How would that change the story?", answer: "Open-ended creative comparison (teamwork, pacing, emotional support)" },
            { clue: "Dialogue Challenge: Write 2 lines of dialogue between Trudy and Coach Eppy right before the final swim.", answer: "Open-ended character voice (encouraging, determined, defiant)" },
            { clue: "Emergency Twist: Imagine the support boat's lantern goes out in thick fog. Write 2 sentences showing how Trudy reacts.", answer: "Open-ended sensory writing (e.g., relying on the rhythm of her strokes, splashing waves, and grit)" },
            { clue: "Headline Writer: Create a dramatic 1926 newspaper headline and 1-sentence subheading for Trudy's victory.", answer: "Open-ended punchy headline (e.g., 'WOMAN CONQUERS THE CHANNEL: EDERLE SHATTERS MEN'S RECORD!')" }
          ]
        }
      ],
      final: {
        category: "YOUNG WOMAN & THE SEA",
        clue: "In August 1926, Gertrude 'Trudy' Ederle swam the English Channel in 14 hours and 31 minutes—roughly how much faster was she than the men's world record at the time?",
        answer: "Nearly 2 hours faster (1 hour and 59 minutes faster than the men's record!)"
      }
    },

    jack: {
      name: "Jack's Favorites (Trivia)",
      categories: [
        {
          title: "Global Finance & Wall St.",
          clues: [
            { clue: "What two animals symbolize a rising market versus a falling market?", answer: "Bull (rising) and Bear (falling)" },
            { clue: "What does the acronym 'IPO' stand for when a private company first sells shares to the public?", answer: "Initial Public Offering" },
            { clue: "Which major 158-year-old US investment bank collapsed into bankruptcy on September 15, 2008?", answer: "Lehman Brothers" },
            { clue: "What is the name of the US central bank system established in 1913?", answer: "The Federal Reserve (The Fed)" },
            { clue: "In corporate finance, what does 'EBITDA' stand for?", answer: "Earnings Before Interest, Taxes, Depreciation, and Amortization" }
          ]
        },
        {
          title: "Hong Kong & New York",
          clues: [
            { clue: "Since 1983, the Hong Kong Dollar (HKD) has been officially pegged to which foreign currency (at ~7.75–7.85)?", answer: "The US Dollar (USD)" },
            { clue: "Which famous Pritzker Prize-winning architect designed Hong Kong's geometric Bank of China Tower?", answer: "I. M. Pei" },
            { clue: "What historic green-and-white ferry fleet has crossed Victoria Harbour between Hong Kong Island and Kowloon since 1888?", answer: "The Star Ferry" },
            { clue: "What 3.5-ton bronze sculpture stands near Bowling Green in Manhattan's Financial District?", answer: "The Charging Bull" },
            { clue: "What is the name of Hong Kong's main stock exchange index of top-performing blue-chip companies?", answer: "The Hang Seng Index" }
          ]
        },
        {
          title: "Economics & Markets",
          clues: [
            { clue: "In 1776's 'The Wealth of Nations', what metaphor did Adam Smith use for self-interest guiding free markets?", answer: "The Invisible Hand" },
            { clue: "When market interest rates rise, what generally happens to the price of existing fixed-rate bonds?", answer: "Bond prices fall (inverse relationship)" },
            { clue: "What does 'CPI' stand for as the primary measure of consumer inflation?", answer: "Consumer Price Index" },
            { clue: "Which legendary investor—the 'Oracle of Omaha'—chairs Berkshire Hathaway?", answer: "Warren Buffett" },
            { clue: "What term describes a situation where inflation is high while economic growth stagnates?", answer: "Stagflation" }
          ]
        },
        {
          title: "Combat Sports & Boxing",
          clues: [
            { clue: "What is the 8-sided caged fighting arena used in the UFC called?", answer: "The Octagon" },
            { clue: "In boxing, what stance is used by a left-handed fighter who leads with their right hand and right foot forward?", answer: "Southpaw" },
            { clue: "In 1974, Muhammad Ali defeated George Foreman in Kinshasa, Zaire in a fight famously nicknamed what?", answer: "The Rumble in the Jungle" },
            { clue: "In boxing and MMA, what is the difference between a 'KO' and a 'TKO'?", answer: "KO = Knockout (fighter cannot continue/beat the count); TKO = Technical Knockout (referee/doctor/corner stops the fight)" },
            { clue: "Which 1867 set of rules introduced padded gloves and 3-minute rounds to modern boxing?", answer: "The Marquess of Queensberry Rules" }
          ]
        },
        {
          title: "Tech, Visas & Strategy",
          clues: [
            { clue: "In US immigration, which visa is reserved specifically for individuals with 'extraordinary ability' (rather than the lottery-based H-1B)?", answer: "The O-1 visa" },
            { clue: "Which co-founder and CEO turned NVIDIA into the world's leading AI chip company?", answer: "Jensen Huang" },
            { clue: "Which famous street in Menlo Park, California is synonymous with Silicon Valley venture capital firms?", answer: "Sand Hill Road" },
            { clue: "Who wrote the ancient Chinese military treatise 'The Art of War'?", answer: "Sun Tzu" },
            { clue: "In game theory, what state occurs when no player can improve their outcome by unilaterally changing their own strategy?", answer: "A Nash Equilibrium" }
          ]
        }
      ],
      final: {
        category: "FINANCIAL HISTORY",
        clue: "In 1971, which US President ended the direct convertibility of the US dollar to gold, effectively ending the Bretton Woods system?",
        answer: "Richard Nixon (The Nixon Shock)"
      }
    },
    gabriele: {
      name: "Gabriele's London Trivia (Fun & Accessible)",
      categories: [
        {
          title: "Famous Faces & Pop Culture",
          clues: [
            { clue: "Which global pop superstar—born in Tottenham, North London—named her albums '19', '21', '25', and '30' after her ages?", answer: "Adele" },
            { clue: "Taylor Swift's song 'London Boy' mentions Camden Market, Soho, and Highgate—and was inspired by which British actor she dated for six years?", answer: "Joe Alwyn" },
            { clue: "Which British actor—famous for 'Paddington 2' and 'Notting Hill'—played a travel bookshop owner on London's Portobello Road?", answer: "Hugh Grant" },
            { clue: "Which former Spice Girl and fashion designer married football legend David Beckham, who grew up in East London?", answer: "Victoria Beckham (Posh Spice)" },
            { clue: "Which real-life London train station has a famous 'Platform 9¾' photo spot with a luggage trolley disappearing into a brick wall for Harry Potter fans?", answer: "King's Cross Station" }
          ]
        },
        {
          title: "Movies, TV & Music",
          clues: [
            { clue: "Which famous animated bear from 'Darkest Peru' is named after the London train station where the Brown family finds him?", answer: "Paddington Bear (Paddington Station)" },
            { clue: "Which iconic 1969 Beatles album cover shows the band walking across a zebra crossing outside a recording studio in North London?", answer: "Abbey Road" },
            { clue: "In the BBC series 'Sherlock' (with Benedict Cumberbatch) and the original books, what is Sherlock Holmes's famous London street address?", answer: "221B Baker Street" },
            { clue: "Which hit Netflix series about the British Royal Family had to film its 'Buckingham Palace' scenes in other grand buildings because the real Palace doesn't allow commercial filming inside?", answer: "The Crown" },
            { clue: "In 'Spider-Man: Far From Home', the final battle takes place on which famous London bridge—which tourists often mistakenly call 'London Bridge'?", answer: "Tower Bridge" }
          ]
        },
        {
          title: "Secret Side of Landmarks",
          clues: [
            { clue: "Everyone calls the giant clock tower at Parliament 'Big Ben'—even though Big Ben is actually the nickname of the bell inside. What is the tower itself officially called?", answer: "The Elizabeth Tower" },
            { clue: "How can you tell from outside Buckingham Palace whether the King is currently at home?", answer: "By the flag on the roof (the Royal Standard flies when he's home; the Union Jack flies when he's away)" },
            { clue: "Which world-famous annual sports tournament in Southwest London requires players to wear all-white clothing while fans eat strawberries and cream?", answer: "Wimbledon (tennis)" },
            { clue: "In a corner of Trafalgar Square, there is a tiny hollow stone box once wired to police headquarters—famous for being what?", answer: "London's smallest police station (fitting only 1–2 officers)" },
            { clue: "At the Tower of London, why are at least six black ravens always kept on the grounds?", answer: "Legend says that if the ravens ever leave, the Tower and the British monarchy will fall." }
          ]
        },
        {
          title: "Quirky London Life",
          clues: [
            { clue: "London's famous subway is called 'The Tube' because of its round tunnels. What 3-word warning is famously heard on its platforms?", answer: "'Mind the Gap'" },
            { clue: "Why were London's classic double-decker buses originally painted bright red in 1907?", answer: "To make one bus company stand out from competitors in traffic—and it became London's iconic symbol!" },
            { clue: "To drive a famous London Black Cab, drivers spend 3–4 years memorizing ~25,000 streets without GPS. What is this famously tough test called?", answer: "The Knowledge" },
            { clue: "On London Tube escalators, why do locals get annoyed if you stand still on the LEFT side?", answer: "The right side is for standing, and the left side is strictly for walking!" },
            { clue: "According to classic London cab tradition, why are Black Cabs built with such tall roofs inside?", answer: "So a passenger could sit comfortably while wearing a top hat!" }
          ]
        },
        {
          title: "Weird & Fun London",
          clues: [
            { clue: "What classic British takeaway dish—popular all over London—was originally wrapped in old newspaper to keep it hot?", answer: "Fish and chips" },
            { clue: "On one tiny street outside London's luxury Savoy Hotel, cars legally drive on the RIGHT instead of the left. Why?", answer: "So taxis and carriages can pull right up to the hotel/theatre door and let VIP guests step straight onto the sidewalk." },
            { clue: "Since 1664, what giant, long-beaked birds (originally a gift from Russia) have lived wild in St. James's Park right near Buckingham Palace?", answer: "Pelicans" },
            { clue: "London became the world's first 'National Park City' in 2019—and thousands of bright green tropical birds have surprisingly taken over its parks. What kind of birds are they?", answer: "Parakeets (green parrots)" },
            { clue: "Many old metal street posts (bollards) on London sidewalks are actually repurposed 19th-century weapons buried upside down. What were they originally?", answer: "Cannons (left over from the Napoleonic Wars)" }
          ]
        }
      ],
      final: {
        category: "SURPRISING LONDON",
        clue: "Buckingham Palace has 775 rooms—including a cinema, a post office, and even its own private ATM (cash machine) in the basement. Who is that ATM exclusively for?",
        answer: "The Royal Family (and palace staff)"
      }
    }
  };

  // State
  let state = {
    deckKey: "abdi",
    deck: structuredClone(PRESET_DECKS.abdi),
    usedTiles: {}, // "col-row": true
    dailyDoubleKey: "2-3",
    players: [
      { name: "Abdi 🇪🇹", score: 0 },
      { name: "Lewis", score: 0 }
    ],
    activePlayerIdx: 0,
    timerSeconds: 50,
    soundEnabled: true,
    musicEnabled: true
  };

  let activeTile = null; // { col, row, value, isDailyDouble, wager }
  let timerInterval = null;
  let audioCtx = null;
  let musicInterval = null;

  // DOM Elements
  const $ = (id) => document.getElementById(id);
  const presetSelect = $("presetSelect");
  const timerSelect = $("timerSelect");
  const soundToggleBtn = $("soundToggleBtn");
  const musicToggleBtn = $("musicToggleBtn");
  const scoreboardEl = $("scoreboard");
  const boardEl = $("jeopardyBoard");

  // Clue Modal
  const clueModal = $("clueModal");
  const modalCategory = $("modalCategory");
  const modalValue = $("modalValue");
  const dailyDoubleBadge = $("dailyDoubleBadge");
  const modalTimer = $("modalTimer");
  const wagerView = $("wagerView");
  const wagerPlayerSelect = $("wagerPlayerSelect");
  const wagerInput = $("wagerInput");
  const clueView = $("clueView");
  const clueText = $("clueText");
  const answerBox = $("answerBox");
  const answerText = $("answerText");
  const modalFooter = $("modalFooter");
  const revealAnswerBtn = $("revealAnswerBtn");
  const awardRow = $("awardRow");

  // Final Modal
  const finalModal = $("finalModal");
  const finalCategoryBadge = $("finalCategoryBadge");
  const finalWagerStage = $("finalWagerStage");
  const finalWagersList = $("finalWagersList");
  const finalClueStage = $("finalClueStage");
  const finalClueText = $("finalClueText");
  const finalAnswerBox = $("finalAnswerBox");
  const finalAnswerText = $("finalAnswerText");
  const finalResolveList = $("finalResolveList");

  // Editor Modal
  const editorModal = $("editorModal");
  const playerCountInput = $("playerCountInput");
  const playerNamesInputs = $("playerNamesInputs");
  const editorGrid = $("editorGrid");
  const editFinalCat = $("editFinalCat");
  const editFinalClue = $("editFinalClue");
  const editFinalAnswer = $("editFinalAnswer");

  // Sound Effects & Thinking Music via HTML5 <audio> + PCM WAV Generator
  function buildWavUrl(notes, waveType = "triangle", volume = 0.5) {
    const sampleRate = 22050;
    const totalSamples = notes.reduce((sum, n) => sum + Math.floor(n.dur * sampleRate), 0);
    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, totalSamples * 2, true);

    let offset = 44;
    for (const note of notes) {
      const len = Math.floor(note.dur * sampleRate);
      for (let i = 0; i < len; i++) {
        let sample = 0;
        if (note.freq > 0) {
          const t = i / sampleRate;
          const phase = (t * note.freq) % 1;
          if (waveType === "square") {
            sample = phase < 0.5 ? 1 : -1;
          } else if (waveType === "sawtooth") {
            sample = 2 * phase - 1;
          } else if (waveType === "triangle") {
            sample = 1 - 4 * Math.abs(phase - 0.5);
          } else {
            sample = Math.sin(2 * Math.PI * note.freq * t);
          }
          // Smooth attack & decay envelope
          const env = Math.min(1, i / 120) * Math.max(0, 1 - i / len);
          sample *= env * volume;
        }
        view.setInt16(offset, Math.max(-1, Math.min(1, sample)) * 32767, true);
        offset += 2;
      }
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  const AUDIO_URLS = {
    open: buildWavUrl([{ freq: 523.25, dur: 0.14 }], "triangle", 0.55),
    dailyDouble: buildWavUrl(
      [
        { freq: 440, dur: 0.12 },
        { freq: 554.37, dur: 0.12 },
        { freq: 659.25, dur: 0.28 }
      ],
      "square",
      0.45
    ),
    correct: buildWavUrl(
      [
        { freq: 523.25, dur: 0.12 },
        { freq: 783.99, dur: 0.25 }
      ],
      "triangle",
      0.6
    ),
    wrong: buildWavUrl([{ freq: 185, dur: 0.32 }], "sawtooth", 0.45),
    timeUp: buildWavUrl(
      [
        { freq: 330, dur: 0.16 },
        { freq: 0, dur: 0.04 },
        { freq: 247, dur: 0.34 }
      ],
      "sawtooth",
      0.5
    ),
    dot: buildWavUrl([{ freq: 660, dur: 0.08 }], "triangle", 0.45),
    think: buildWavUrl(
      [
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 329.63, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 0, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 },
        { freq: 587.33, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 493.88, dur: 0.3 }, { freq: 440.0, dur: 0.3 }
      ],
      "triangle",
      0.38
    )
  };

  const thinkAudio = new Audio(AUDIO_URLS.think);
  thinkAudio.loop = true;

  function playSound(key) {
    if (!state.soundEnabled) return;
    const url = AUDIO_URLS[key];
    if (!url) return;
    try {
      const a = new Audio(url);
      a.play().catch(() => {});
    } catch (_) {}
  }

  function playTone() {
    playSound("dot");
  }

  function stopThinkMusic() {
    try {
      thinkAudio.pause();
      thinkAudio.currentTime = 0;
    } catch (_) {}
  }

  function startThinkMusic() {
    stopThinkMusic();
    if (!state.musicEnabled) return;
    try {
      thinkAudio.currentTime = 0;
      thinkAudio.play().catch(() => {});
    } catch (_) {}
  }

  const sfx = {
    open: () => playSound("open"),
    dailyDouble: () => playSound("dailyDouble"),
    correct: () => playSound("correct"),
    wrong: () => playSound("wrong"),
    timeUp: () => playSound("timeUp")
  };

  function pickDailyDouble() {
    const col = Math.floor(Math.random() * 5);
    const row = Math.floor(Math.random() * 3) + 1; // rows 1..3 ($200-$400)
    state.dailyDoubleKey = `${col}-${row}`;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        pickDailyDouble();
        return;
      }
      const parsed = JSON.parse(raw);
      if (parsed && parsed.deck && Array.isArray(parsed.deck.categories)) {
        state = { ...state, ...parsed };
      }
    } catch (_) {
      pickDailyDouble();
    }
  }

  function populatePresetSelect() {
    presetSelect.innerHTML = "";
    Object.entries(PRESET_DECKS).forEach(([key, deck]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = deck.name;
      presetSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "Custom Board";
    presetSelect.appendChild(customOpt);
    presetSelect.value = state.deckKey;
  }

  function renderScoreboard() {
    scoreboardEl.innerHTML = "";
    state.players.forEach((player, idx) => {
      const card = document.createElement("div");
      card.className = `player-card${idx === state.activePlayerIdx ? " active-turn" : ""}`;
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      });

      const info = document.createElement("div");
      info.className = "player-info";
      const nameEl = document.createElement("div");
      nameEl.className = "player-name";
      nameEl.textContent = player.name;

      const scoreEl = document.createElement("div");
      scoreEl.className = `player-score${player.score < 0 ? " negative" : ""}`;
      scoreEl.textContent = `${player.score < 0 ? "-" : ""}$${Math.abs(player.score)}`;

      info.append(nameEl, scoreEl);

      const nudge = document.createElement("div");
      nudge.className = "player-nudge";
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "nudge-btn";
      plusBtn.textContent = "+100";
      plusBtn.onclick = () => {
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "nudge-btn";
      minusBtn.textContent = "-100";
      minusBtn.onclick = () => {
        player.score -= 100;
        saveState();
        renderScoreboard();
      };

      nudge.append(plusBtn, minusBtn);
      card.append(info, nudge);
      scoreboardEl.appendChild(card);
    });
  }

  function renderBoard() {
    boardEl.innerHTML = "";

    // Category Headers
    state.deck.categories.forEach((cat) => {
      const header = document.createElement("div");
      header.className = "cat-header";
      header.textContent = cat.title;
      boardEl.appendChild(header);
    });

    // Clue Tiles (5 rows x 5 cols)
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 5; col++) {
        const key = `${col}-${row}`;
        const used = Boolean(state.usedTiles[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `clue-tile${used ? " used" : ""}`;
        btn.disabled = used;
        btn.textContent = `$${VALUES[row]}`;
        btn.addEventListener("click", () => openTile(col, row));
        boardEl.appendChild(btn);
      }
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopThinkMusic();
  }

  function startTimer() {
    stopTimer();
    const secs = Number(state.timerSeconds);
    if (!secs) {
      modalTimer.classList.add("hidden");
      return;
    }
    let remaining = secs;
    modalTimer.classList.remove("hidden", "danger");
    modalTimer.textContent = remaining;
    startThinkMusic();

    timerInterval = setInterval(() => {
      remaining -= 1;
      modalTimer.textContent = remaining;
      if (remaining <= 5 && remaining > 0) {
        modalTimer.classList.add("danger");
      }
      if (remaining <= 0) {
        stopTimer();
        modalTimer.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  function renderAwardButtons() {
    awardRow.innerHTML = "";
    const pts = activeTile.wager ?? activeTile.value;

    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = `+$${pts}`;
      winBtn.onclick = () => {
        sfx.correct();
        player.score += pts;
        state.activePlayerIdx = idx;
        finishTile();
      };

      const loseBtn = document.createElement("button");
      loseBtn.type = "button";
      loseBtn.className = "btn btn-red";
      loseBtn.textContent = `-$${pts}`;
      loseBtn.onclick = () => {
        sfx.wrong();
        player.score -= pts;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, loseBtn);
      awardRow.appendChild(group);
    });

    const passBtn = document.createElement("button");
    passBtn.type = "button";
    passBtn.className = "btn btn-ghost";
    passBtn.textContent = "Pass / No Points";
    passBtn.onclick = finishTile;
    awardRow.appendChild(passBtn);
  }

  function openTile(col, row) {
    const key = `${col}-${row}`;
    const cat = state.deck.categories[col];
    const item = cat.clues[row];
    const value = VALUES[row];
    const isDD = key === state.dailyDoubleKey;

    activeTile = { col, row, key, value, isDailyDouble: isDD, wager: null, item };

    modalCategory.textContent = cat.title;
    modalValue.textContent = `$${value}`;
    clueText.textContent = item.clue;
    answerText.textContent = item.answer;
    answerBox.classList.add("hidden");
    $("clueTranslateBox").classList.add("hidden");
    revealAnswerBtn.classList.remove("hidden");

    if (isDD) {
      sfx.dailyDouble();
      dailyDoubleBadge.classList.remove("hidden");
      wagerView.classList.remove("hidden");
      clueView.classList.add("hidden");
      modalFooter.classList.add("hidden");
      modalTimer.classList.add("hidden");

      wagerPlayerSelect.innerHTML = "";
      state.players.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${p.name} ($${p.score})`;
        wagerPlayerSelect.appendChild(opt);
      });
      wagerPlayerSelect.value = String(state.activePlayerIdx);
      wagerInput.value = String(Math.max(value, 400));
    } else {
      sfx.open();
      dailyDoubleBadge.classList.add("hidden");
      wagerView.classList.add("hidden");
      clueView.classList.remove("hidden");
      modalFooter.classList.remove("hidden");
      renderAwardButtons();
      startTimer();
    }

    clueModal.classList.remove("hidden");
  }

  function lockDailyDoubleWager() {
    const idx = Number(wagerPlayerSelect.value);
    const wager = Math.max(50, Number(wagerInput.value) || activeTile.value);
    state.activePlayerIdx = idx;
    activeTile.wager = wager;
    modalValue.textContent = `$${wager} WAGER`;

    wagerView.classList.add("hidden");
    clueView.classList.remove("hidden");
    modalFooter.classList.remove("hidden");
    renderAwardButtons();
    renderScoreboard();
    startTimer();
  }

  function finishTile() {
    if (activeTile) {
      state.usedTiles[activeTile.key] = true;
    }
    closeClueModal();
    saveState();
    renderScoreboard();
    renderBoard();
  }

  function closeClueModal() {
    stopTimer();
    clueModal.classList.add("hidden");
    activeTile = null;
  }

  // Final Jeopardy
  function openFinalJeopardy() {
    const finalData = state.deck.final || PRESET_DECKS.conversation.final;
    finalCategoryBadge.textContent = finalData.category;
    finalClueText.textContent = finalData.clue;
    finalAnswerText.textContent = finalData.answer;

    finalWagerStage.classList.remove("hidden");
    finalClueStage.classList.add("hidden");
    finalAnswerBox.classList.add("hidden");
    $("finalTranslateBox").classList.add("hidden");
    finalResolveList.classList.add("hidden");

    finalWagersList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "final-player-row";
      row.innerHTML = `
        <strong>${p.name} (Score: $${p.score})</strong>
        <label>Wager: <input type="number" class="final-wager-input" data-idx="${idx}" min="0" step="50" value="${Math.max(0, Math.min(500, p.score))}" /></label>
      `;
      finalWagersList.appendChild(row);
    });

    finalModal.classList.remove("hidden");
  }

  function revealFinalClue() {
    sfx.open();
    const wagers = [...document.querySelectorAll(".final-wager-input")].map((el) =>
      Math.max(0, Number(el.value) || 0)
    );

    finalWagerStage.classList.add("hidden");
    finalClueStage.classList.remove("hidden");

    finalResolveList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const wager = wagers[idx] || 0;
      const box = document.createElement("div");
      box.className = "final-player-row";
      box.innerHTML = `<strong>${p.name} (Wager: $${wager})</strong>`;

      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = "btn btn-green";
      okBtn.textContent = `+$${wager}`;
      okBtn.onclick = () => {
        sfx.correct();
        p.score += wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      const badBtn = document.createElement("button");
      badBtn.type = "button";
      badBtn.className = "btn btn-red";
      badBtn.textContent = `-$${wager}`;
      badBtn.onclick = () => {
        sfx.wrong();
        p.score -= wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      btns.append(okBtn, badBtn);
      box.appendChild(btns);
      finalResolveList.appendChild(box);
    });
  }

  // Board Editor
  function renderPlayerNameInputs() {
    const count = Math.min(4, Math.max(1, Number(playerCountInput.value) || 2));
    playerCountInput.value = String(count);
    playerNamesInputs.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.value = state.players[i]?.name || `Player ${i + 1}`;
      inp.placeholder = `Player ${i + 1}`;
      inp.dataset.pidx = String(i);
      playerNamesInputs.appendChild(inp);
    }
  }

  function openEditor() {
    playerCountInput.value = String(state.players.length);
    renderPlayerNameInputs();

    editorGrid.innerHTML = "";
    state.deck.categories.forEach((cat, col) => {
      const colEl = document.createElement("div");
      colEl.className = "editor-col";

      const catInp = document.createElement("input");
      catInp.type = "text";
      catInp.className = "editor-cat-input";
      catInp.value = cat.title;
      catInp.dataset.col = String(col);
      colEl.appendChild(catInp);

      cat.clues.forEach((item, row) => {
        const cell = document.createElement("div");
        cell.className = "editor-cell";
        cell.innerHTML = `<span class="editor-cell-val">$${VALUES[row]}</span>`;

        const clueArea = document.createElement("textarea");
        clueArea.value = item.clue;
        clueArea.placeholder = "Clue / Prompt";
        clueArea.dataset.col = String(col);
        clueArea.dataset.row = String(row);
        clueArea.dataset.field = "clue";

        const ansArea = document.createElement("textarea");
        ansArea.value = item.answer;
        ansArea.placeholder = "Answer";
        ansArea.dataset.col = String(col);
        ansArea.dataset.row = String(row);
        ansArea.dataset.field = "answer";

        cell.append(clueArea, ansArea);
        colEl.appendChild(cell);
      });

      editorGrid.appendChild(colEl);
    });

    const finalData = state.deck.final || PRESET_DECKS.conversation.final;
    editFinalCat.value = finalData.category;
    editFinalClue.value = finalData.clue;
    editFinalAnswer.value = finalData.answer;

    editorModal.classList.remove("hidden");
  }

  function saveEditorChanges() {
    const newPlayers = [...playerNamesInputs.querySelectorAll("input")].map((inp, i) => ({
      name: inp.value.trim() || `Player ${i + 1}`,
      score: state.players[i]?.score ?? 0
    }));
    state.players = newPlayers;
    if (state.activePlayerIdx >= state.players.length) state.activePlayerIdx = 0;

    editorGrid.querySelectorAll(".editor-cat-input").forEach((inp) => {
      const col = Number(inp.dataset.col);
      state.deck.categories[col].title = inp.value.trim() || `Category ${col + 1}`;
    });

    editorGrid.querySelectorAll("textarea").forEach((ta) => {
      const col = Number(ta.dataset.col);
      const row = Number(ta.dataset.row);
      const field = ta.dataset.field;
      state.deck.categories[col].clues[row][field] = ta.value.trim();
    });

    state.deck.final = {
      category: editFinalCat.value.trim() || "FINAL JEOPARDY",
      clue: editFinalClue.value.trim() || "Bonus speaking challenge!",
      answer: editFinalAnswer.value.trim() || "Open-ended"
    };

    state.deckKey = "custom";
    presetSelect.value = "custom";
    saveState();
    renderScoreboard();
    renderBoard();
    editorModal.classList.add("hidden");
  }

  // Event Listeners
  presetSelect.addEventListener("change", () => {
    const key = presetSelect.value;
    if (key === "custom") return;
    state.deckKey = key;
    state.deck = structuredClone(PRESET_DECKS[key]);
    state.usedTiles = {};
    blitzIdx = 0;
    tabooIdx = 0;
    structureTopicIdx = 0;
    pickDailyDouble();
    updateTranslateLabels();
    saveState();
    renderBoard();
  });

  timerSelect.addEventListener("change", () => {
    state.timerSeconds = Number(timerSelect.value);
    saveState();
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    if (state.soundEnabled) sfx.open();
    saveState();
  });

  musicToggleBtn.addEventListener("click", () => {
    state.musicEnabled = !state.musicEnabled;
    musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
    if (!state.musicEnabled) {
      stopThinkMusic();
    } else if (!clueModal.classList.contains("hidden") && timerInterval) {
      startThinkMusic();
    }
    saveState();
  });

  $("resetBoardBtn").addEventListener("click", () => {
    state.usedTiles = {};
    state.players.forEach((p) => (p.score = 0));
    pickDailyDouble();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  $("closeModalBtn").addEventListener("click", closeClueModal);
  $("lockWagerBtn").addEventListener("click", lockDailyDoubleWager);
  revealAnswerBtn.addEventListener("click", () => {
    stopTimer();
    answerBox.classList.remove("hidden");
    revealAnswerBtn.classList.add("hidden");
  });

  $("finalJeopardyBtn").addEventListener("click", openFinalJeopardy);
  $("closeFinalBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalModal.classList.add("hidden");
  });
  $("revealFinalClueBtn").addEventListener("click", () => {
    revealFinalClue();
    startThinkMusic();
  });
  $("showFinalAnswerBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalAnswerBox.classList.remove("hidden");
    finalResolveList.classList.remove("hidden");
  });

  $("editBoardBtn").addEventListener("click", openEditor);
  $("closeEditorBtn").addEventListener("click", () => editorModal.classList.add("hidden"));
  playerCountInput.addEventListener("change", renderPlayerNameInputs);
  $("saveEditorBtn").addEventListener("click", saveEditorChanges);

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.deck, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "preply-jeopardy-deck.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (Array.isArray(imported.categories) && imported.categories.length === 5) {
          state.deck = imported;
          state.deckKey = "custom";
          state.usedTiles = {};
          saveState();
          openEditor();
          renderBoard();
        } else {
          alert("Invalid Jeopardy JSON format (expected 5 categories).");
        }
      } catch {
        alert("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("keydown", (e) => {
    if (clueModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeClueModal();
    if (e.code === "Space" && wagerView.classList.contains("hidden")) {
      e.preventDefault();
      stopTimer();
      answerBox.classList.remove("hidden");
      revealAnswerBtn.classList.add("hidden");
    }
  });

  // =========================
  // Bonus Round 1: Category Blitz (5 in 10/20 Seconds)
  // =========================
  const DEFAULT_BLITZ_PROMPTS = [
    "5 things on a board game table!",
    "5 reasons a customer calls your support line!",
    "5 things you do on a Sunday in Bologna!",
    "5 ways to cheat or win in a strategy game!",
    "5 adjectives to describe a bad movie or game!"
  ];

  const ABDI_BLITZ_PROMPTS = [
    "Name 5 DOING VERBS in English! (e.g., run, cook, drink, sleep, swim)",
    "Name 5 DAYS OF THE WEEK in English! (Monday, Tuesday...)",
    "Name 5 COUNTRIES in English! (Ethiopia, Japan, Egypt, UK, France...)",
    "Name 5 JOBS in English! (doctor, teacher, chef, driver, student...)",
    "Name 5 PLACES IN TOWN you can go to! (the coffee shop, the park, the market, the hospital, the gym)"
  ];

  const ABDI_BLITZ_OROMO = [
    "Gochima (doing verbs) 5 Afaan Ingiliffaan himi! (fkn: run, cook, drink, sleep, swim)",
    "Guyyoota torbanii 5 Afaan Ingiliffaan himi! (Monday, Tuesday, Wednesday, Thursday, Friday...)",
    "Maqaa biyyootaa 5 Afaan Ingiliffaan himi! (Ethiopia, Japan, Egypt, America, France...)",
    "Maqaa hojii (jobs) 5 Afaan Ingiliffaan himi! (doctor, teacher, chef, driver, student...)",
    "Iddoo magaalaa keessaa 5 himi! (the coffee shop, the park, the market, the hospital, the gym)"
  ];

  function getBlitzPrompts() {
    return state.deckKey.startsWith("abdi") ? ABDI_BLITZ_PROMPTS : DEFAULT_BLITZ_PROMPTS;
  }

  function getBlitzDurationMs() {
    return state.deckKey.startsWith("abdi") ? 20000 : 10000;
  }

  const blitzModal = $("blitzModal");
  const blitzTimerEl = $("blitzTimer");
  const blitzCounterLabel = $("blitzCounterLabel");
  const blitzPromptEl = $("blitzPrompt");
  const blitzDots = [...document.querySelectorAll("#blitzDots .blitz-dot")];
  const blitzAwardRow = $("blitzAwardRow");

  let blitzIdx = 0;
  let blitzInterval = null;
  let blitzRemainingMs = 10000;

  function stopBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzPrompt() {
    stopBlitzTimer();
    const prompts = getBlitzPrompts();
    if (blitzIdx >= prompts.length) blitzIdx = 0;
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    blitzTimerEl.classList.remove("danger");
    blitzCounterLabel.textContent = `Prompt ${blitzIdx + 1} of ${prompts.length}`;
    blitzPromptEl.textContent = prompts[blitzIdx];
    const startBtn = $("blitzStartBtn");
    if (startBtn) {
      startBtn.textContent = state.deckKey.startsWith("abdi") ? "▶ Start 20s Timer" : "▶ Start 10s Timer";
    }
    $("blitzTranslateBox").classList.add("hidden");
    blitzDots.forEach((d) => d.classList.remove("checked"));
  }

  function renderBlitzAwardButtons() {
    blitzAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = "+$300 (5/5)";
      winBtn.onclick = () => {
        sfx.correct();
        player.score += 300;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      const partialBtn = document.createElement("button");
      partialBtn.type = "button";
      partialBtn.className = "btn btn-secondary";
      partialBtn.textContent = "+$100";
      partialBtn.onclick = () => {
        sfx.open();
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, partialBtn);
      blitzAwardRow.appendChild(group);
    });
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.classList.remove("danger");
    sfx.open();

    blitzInterval = setInterval(() => {
      blitzRemainingMs -= 100;
      if (blitzRemainingMs <= 3000 && blitzRemainingMs > 0) {
        blitzTimerEl.classList.add("danger");
      }
      if (blitzRemainingMs <= 0) {
        stopBlitzTimer();
        blitzTimerEl.textContent = "0.0";
        sfx.timeUp();
        return;
      }
      blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    }, 100);
  }

  blitzDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      dot.classList.toggle("checked");
      playTone(660, 0.06, "triangle");
    });
  });

  $("blitzBtn").addEventListener("click", () => {
    renderBlitzPrompt();
    renderBlitzAwardButtons();
    blitzModal.classList.remove("hidden");
  });

  $("closeBlitzBtn").addEventListener("click", () => {
    stopBlitzTimer();
    blitzModal.classList.add("hidden");
  });

  $("blitzStartBtn").addEventListener("click", startBlitzTimer);
  $("blitzNextBtn").addEventListener("click", () => {
    const prompts = getBlitzPrompts();
    blitzIdx = (blitzIdx + 1) % prompts.length;
    renderBlitzPrompt();
  });

  // =========================
  // Bonus Round 2: Taboo
  // =========================
  const DEFAULT_TABOO_CARDS = [
    { target: "BOARD GAME", forbidden: ["dice", "pieces", "table", "play", "turn"] },
    { target: "DUNGEON MASTER", forbidden: ["D&D", "dragon", "roleplay", "story", "dice"] },
    { target: "PLOT TWIST", forbidden: ["movie", "surprise", "ending", "story", "shock"] },
    { target: "CUSTOMER SUPPORT", forbidden: ["help", "problem", "call", "ticket", "angry"] },
    { target: "BOLOGNA", forbidden: ["Italy", "pasta", "towers", "food", "Sunday"] },
    { target: "BOSS FIGHT", forbidden: ["video game", "final", "level", "monster", "beat"] },
    { target: "SPOILER", forbidden: ["movie", "ending", "ruin", "secret", "tell"] },
    { target: "RULEBOOK", forbidden: ["read", "game", "instructions", "pages", "how"] },
    { target: "SERVER CRASH", forbidden: ["down", "internet", "error", "computer", "website"] },
    { target: "CHECKMATE", forbidden: ["chess", "king", "win", "move", "queen"] },
    { target: "MULTIPLAYER", forbidden: ["online", "friends", "team", "game", "together"] },
    { target: "EASTER EGG", forbidden: ["hidden", "secret", "game", "movie", "find"] }
  ];

  const ABDI_TABOO_CARDS = [
    { target: "COFFEE SHOP ☕", forbidden: ["Say Clue: 'I drink hot bunna here!'", "Sentence: 'I go to the...'"], oromo: "Mana bunaa (I go to the coffee shop)" },
    { target: "WAKE UP ⏰", forbidden: ["Say Clue: '7 o'clock in the morning!'", "Sentence: 'I ___ at 7:00.'"], oromo: "Hirribaa ka'uu (I wake up at seven o'clock)" },
    { target: "DOCTOR 🏥", forbidden: ["Say Clue: 'He works in a hospital!'", "Sentence: 'He is a...'"], oromo: "Doktora (He is a doctor. He works in a hospital)" },
    { target: "WATCH MY PHONE 📱", forbidden: ["Say Clue: 'I don't watch TV!'", "Sentence: 'I watch my...'"], oromo: "Bilbila koo nan ilaala (I don't watch TV. I watch my phone)" },
    { target: "THE MARKET 🧺", forbidden: ["Say Clue: 'I go here on Friday to buy food!'", "Sentence: 'I go to the...'"], oromo: "Gabaa (I go to the market on Friday)" },
    { target: "BRUSH MY TEETH 🪥", forbidden: ["Say Clue: 'Every morning in the bathroom!'", "Sentence: 'I brush my...'"], oromo: "Ilkaan koo nan rigadha (I brush my teeth)" },
    { target: "PLAY FOOTBALL ⚽", forbidden: ["Say Clue: 'A sport on Saturday!'", "Sentence: 'He plays... / He doesn't play...'"], oromo: "Kubbaa miilaa taphachuu (He plays football)" },
    { target: "CHEF 👨‍🍳", forbidden: ["Say Clue: 'He cooks food in a restaurant!'", "Sentence: 'He is a...'"], oromo: "Bilcheessaa / Sheefii (He is a chef)" }
  ];

  function getTabooCards() {
    return state.deckKey.startsWith("abdi") ? ABDI_TABOO_CARDS : DEFAULT_TABOO_CARDS;
  }

  const tabooModal = $("tabooModal");
  const tabooTimerEl = $("tabooTimer");
  const tabooRoundScoreEl = $("tabooRoundScore");
  const tabooTargetEl = $("tabooTarget");
  const tabooListEl = $("tabooList");
  const tabooAwardRow = $("tabooAwardRow");

  let tabooIdx = 0;
  let tabooRoundPoints = 0;
  let tabooInterval = null;
  let tabooRemaining = 45;

  function stopTabooTimer() {
    if (tabooInterval) {
      clearInterval(tabooInterval);
      tabooInterval = null;
    }
  }

  function renderTabooCard() {
    const cards = getTabooCards();
    if (tabooIdx >= cards.length) tabooIdx = 0;
    const card = cards[tabooIdx];
    tabooTargetEl.textContent = card.target;
    $("tabooTranslateBox").classList.add("hidden");
    const forbiddenLabel = document.querySelector(".taboo-forbidden-label");
    if (forbiddenLabel) {
      forbiddenLabel.textContent = state.deckKey.startsWith("abdi") ? "SPEAKING HELPER CLUES" : "FORBIDDEN WORDS";
    }
    tabooListEl.innerHTML = "";
    card.forbidden.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      tabooListEl.appendChild(li);
    });
    tabooRoundScoreEl.textContent = `Round: ${tabooRoundPoints < 0 ? "-" : ""}$${Math.abs(tabooRoundPoints)}`;
  }

  function renderTabooAwardButtons() {
    tabooAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold";
      btn.textContent = `Bank Round to ${player.name}`;
      btn.onclick = () => {
        sfx.correct();
        player.score += tabooRoundPoints;
        state.activePlayerIdx = idx;
        tabooRoundPoints = 0;
        renderTabooCard();
        saveState();
        renderScoreboard();
      };
      tabooAwardRow.appendChild(btn);
    });
  }

  function startTabooTimer() {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    sfx.open();

    tabooInterval = setInterval(() => {
      tabooRemaining -= 1;
      tabooTimerEl.textContent = String(tabooRemaining);
      if (tabooRemaining <= 10 && tabooRemaining > 0) {
        tabooTimerEl.classList.add("danger");
      }
      if (tabooRemaining <= 0) {
        stopTabooTimer();
        tabooTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  $("tabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    tabooRoundPoints = 0;
    renderTabooCard();
    renderTabooAwardButtons();
    tabooModal.classList.remove("hidden");
  });

  $("closeTabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooModal.classList.add("hidden");
  });

  $("tabooStartBtn").addEventListener("click", startTabooTimer);
  $("tabooGotItBtn").addEventListener("click", () => {
    sfx.correct();
    tabooRoundPoints += 200;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooBuzzBtn").addEventListener("click", () => {
    sfx.wrong();
    tabooRoundPoints -= 100;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooNextBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  // =========================
  // Slow Speech (TTS) & Afaan Oromoo / Italian Translation Helper
  // =========================
  function speakSlowEnglish(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[🟢🔴⏰🍕🇪🇹🏙️🌍📅❌✅]/g, "").trim();
      if (!clean) return;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US";
      u.rate = state.deckKey.startsWith("abdi") ? 0.78 : 0.92;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  if ($("speakClueBtn")) {
    $("speakClueBtn").addEventListener("click", () => {
      const ansVisible = !answerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${clueText.textContent}. ${answerText.textContent}` : clueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  if ($("speakFinalBtn")) {
    $("speakFinalBtn").addEventListener("click", () => {
      const ansVisible = !finalAnswerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${finalClueText.textContent}. ${finalAnswerText.textContent}` : finalClueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  function updateTranslateLabels() {
    const isAbdi = state.deckKey.startsWith("abdi");
    const badgeText = isAbdi ? "🇪🇹 Afaan Oromoo" : "🇮🇹 Italiano";
    const btnFullText = isAbdi ? "🇪🇹 Afaan Oromoo Clue" : "🇮🇹 Translate to Italian";
    const btnShortText = isAbdi ? "🇪🇹 Afaan Oromoo" : "🇮🇹 Translate";

    ["clueTranslateLabel", "finalTranslateLabel", "blitzTranslateLabel", "tabooTranslateLabel"].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = badgeText;
    });
    if ($("translateClueBtn")) $("translateClueBtn").textContent = btnFullText;
    if ($("translateFinalBtn")) $("translateFinalBtn").textContent = btnFullText;
    if ($("translateBlitzBtn")) $("translateBlitzBtn").textContent = btnShortText;
    if ($("translateTabooBtn")) $("translateTabooBtn").textContent = btnShortText;
  }

  const translationCache = new Map();

  async function translateText(text, targetLang = "it") {
    const clean = (text || "").trim();
    if (!clean) return "";
    const cacheKey = `${targetLang}:${clean}`;
    if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);

    // 1) Try Google Translate public endpoint (CORS-friendly)
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = (data?.[0] || []).map((part) => part?.[0] || "").join("").trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    // 2) Fallback to MyMemory API
    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|${targetLang}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = data?.responseData?.translatedText?.trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    return null;
  }

  async function handleTranslateClick(btn, boxEl, textEl, getSourceText, getDirectOromo) {
    if (!boxEl.classList.contains("hidden")) {
      boxEl.classList.add("hidden");
      return;
    }
    updateTranslateLabels();

    if (state.deckKey.startsWith("abdi") && typeof getDirectOromo === "function") {
      const direct = getDirectOromo();
      if (direct) {
        textEl.textContent = direct;
        boxEl.classList.remove("hidden");
        return;
      }
    }

    const targetLang = state.deckKey.startsWith("abdi") ? "om" : "it";
    const source = getSourceText();
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Translating...";
    const translated = await translateText(source, targetLang);
    btn.disabled = false;
    btn.textContent = originalLabel;

    if (translated) {
      textEl.textContent = translated;
      boxEl.classList.remove("hidden");
    } else {
      window.open(`https://translate.google.com/?sl=en&tl=${targetLang}&text=${encodeURIComponent(source)}&op=translate`, "_blank");
    }
  }

  $("translateClueBtn").addEventListener("click", () => {
    const clue = clueText.textContent;
    const ansVisible = !answerBox.classList.contains("hidden");
    const source = ansVisible ? `${clue}\n\nAnswer: ${answerText.textContent}` : clue;
    handleTranslateClick(
      $("translateClueBtn"),
      $("clueTranslateBox"),
      $("clueTranslateText"),
      () => source,
      () => activeTile?.item?.oromo
    );
  });

  $("translateFinalBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateFinalBtn"),
      $("finalTranslateBox"),
      $("finalTranslateText"),
      () => finalClueText.textContent,
      () => state.deck?.final?.oromo
    );
  });

  $("translateBlitzBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateBlitzBtn"),
      $("blitzTranslateBox"),
      $("blitzTranslateText"),
      () => blitzPromptEl.textContent,
      () => ABDI_BLITZ_OROMO[blitzIdx]
    );
  });

  $("translateTabooBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    const card = cards[tabooIdx];
    const source = `${card.target} (${card.forbidden.join(", ")})`;
    handleTranslateClick(
      $("translateTabooBtn"),
      $("tabooTranslateBox"),
      $("tabooTranslateText"),
      () => source,
      () => card?.oromo
    );
  });

  // =========================
  // Bonus Round 3: Structure Sprint (Past • Present • Future / Abdi A1 Routines)
  // =========================
  const DEFAULT_STRUCTURE_TOPICS = [
    {
      topic: "TV Series & Movies (Gilmore Girls, A Beautiful Mind)",
      framework: "PAST • PRESENT • FUTURE",
      phases: ["1. PAST", "2. PRESENT", "3. FUTURE"],
      tips: [
        "Past (60s): What did you watch when you were younger (e.g., comedies, rom-coms)?",
        "Present (60s): What TV series or films grab you now? (Remember: 'TV series', not 'serials'!)",
        "Future (60s): Will your taste change, or are you hoping for a Gilmore Girls reboot?"
      ]
    },
    {
      topic: "Your Current Sales Team & Role",
      framework: "PAST • PRESENT • FUTURE",
      phases: ["1. PAST", "2. PRESENT", "3. FUTURE"],
      tips: [
        "Past (60s): How did your two-person team work before your boss left in April?",
        "Present (60s): What is it like running a one-man show and wearing two hats right now?",
        "Future (60s): What is your ideal 3-person team setup (Key Account + APM + back-office)?"
      ]
    },
    {
      topic: "Holidays & Travel (Czechia, Dubai, Spain/Portugal)",
      framework: "PAST • PRESENT • FUTURE",
      phases: ["1. PAST", "2. PRESENT", "3. FUTURE"],
      tips: [
        "Past (60s): What were family holidays like in the Czech Republic when you were a child?",
        "Present (60s): Tell us about your Dubai 'girls' trips' with your daughter and mother!",
        "Future (60s): Where is next—Barcelona, Portugal, or traveling more than once a year?"
      ]
    },
    {
      topic: "Semiconductor Key Account Briefing (C-Level)",
      framework: "PAST • PRESENT • FUTURE",
      phases: ["1. PAST", "2. PRESENT", "3. FUTURE"],
      tips: [
        "Past (60s): Summarize the client's history and previous deliveries.",
        "Present (60s): Give the current status (lines of credit, supply, scope of work).",
        "Future (60s): State the next-quarter plan and what you anticipate they will need."
      ]
    },
    {
      topic: "Delegating to Back-Office Support",
      framework: "SITUATION • BOTTLENECK • ASK",
      phases: ["1. SITUATION", "2. BOTTLENECK", "3. ASK"],
      tips: [
        "Situation (60s): Explain your current workload while wearing two hats.",
        "Bottleneck (60s): Identify what is slowing down strategic account work.",
        "Ask (60s): Clearly state what back-office support you need to fill the gap."
      ]
    }
  ];

  const ABDI_STRUCTURE_TOPICS = [
    {
      topic: "Abdi's Complete Day (Morning • Afternoon • Evening)",
      framework: "MORNING • AFTERNOON • EVENING",
      phases: ["1. MORNING ☀️", "2. AFTERNOON 🌤️", "3. EVENING & NIGHT 🌙"],
      tips: [
        "Morning: 'I wake up at 7:00 in the morning. I wash my face and brush my teeth. I eat breakfast at half past eight.'",
        "Afternoon: 'In the afternoon, I eat lunch. I go to the coffee shop. I study English.'",
        "Evening & Night: 'In the evening, I eat dinner at home. I don't watch TV. I watch my phone. I sleep at night.'"
      ]
    },
    {
      topic: "Things I Do vs. Things I Don't Do (Yes & No)",
      framework: "YES (I DO) • NO (I DON'T) • PLACES I GO",
      phases: ["1. YES (I...) 🟢", "2. NO (I don't...) 🔴", "3. PLACES I GO 🏙️"],
      tips: [
        "YES (Say 3 sentences): 'I drink coffee. I watch my phone every day. I eat at home.'",
        "NO (Say 3 sentences): 'I don't watch TV. I don't eat out. I don't smoke.'",
        "PLACES (Say 2 places): 'I go to the coffee shop. I go to the market on Friday. I don't go to the cinema.'"
      ]
    },
    {
      topic: "Me vs. My Friend (I vs. He / She)",
      framework: "ABOUT ME • FRIEND (YES -S) • FRIEND (NO DOESN'T)",
      phases: ["1. ABOUT ME (I)", "2. FRIEND YES (-s) 🟢", "3. FRIEND NO (doesn't) 🔴"],
      tips: [
        "About Me: 'My name is Abdi. I am from Ethiopia. I am a student.'",
        "My Friend YES (Keep -s!): 'He plays football on Saturday. She cooks dinner at home. He goes to the coffee shop.'",
        "My Friend NO (No -s with doesn't!): 'He doesn't play football. He doesn't watch TV. She doesn't eat out.'"
      ]
    }
  ];

  function getStructureTopics() {
    return state.deckKey.startsWith("abdi") ? ABDI_STRUCTURE_TOPICS : DEFAULT_STRUCTURE_TOPICS;
  }

  const structureModal = $("structureModal");
  const structureTimerEl = $("structureTimer");
  const structureFrameworkBadge = $("structureFrameworkBadge");
  const structureCounterLabel = $("structureCounterLabel");
  const structurePromptEl = $("structurePrompt");
  const structureTipEl = $("structureTip");
  const structurePhasesWrap = $("structurePhases");
  const structurePhaseBtns = [...document.querySelectorAll("#structurePhases .phase-pill")];
  const structureAwardRow = $("structureAwardRow");
  const fillerCountEl = $("fillerCount");

  let structureTopicIdx = 0;
  let structurePhaseIdx = 0;
  let structureInterval = null;
  let structureRemaining = 60;
  let fillerSlips = 0;

  function stopStructureTimer() {
    if (structureInterval) {
      clearInterval(structureInterval);
      structureInterval = null;
    }
  }

  function renderStructureView() {
    stopStructureTimer();
    const topics = getStructureTopics();
    if (structureTopicIdx >= topics.length) structureTopicIdx = 0;
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");

    const item = topics[structureTopicIdx];
    structureFrameworkBadge.textContent = item.framework;
    structureCounterLabel.textContent = `Topic ${structureTopicIdx + 1} of ${topics.length}`;
    structurePromptEl.textContent = item.topic;
    structureTipEl.textContent = item.tips[structurePhaseIdx];

    structurePhaseBtns.forEach((btn, i) => {
      btn.textContent = item.phases[i];
      btn.classList.toggle("active", i === structurePhaseIdx);
      btn.classList.toggle("done", i < structurePhaseIdx);
    });
  }

  function renderStructureAwardButtons() {
    structureAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const phaseBtn = document.createElement("button");
      phaseBtn.type = "button";
      phaseBtn.className = "btn btn-secondary";
      phaseBtn.textContent = "+$150 (Phase)";
      phaseBtn.onclick = () => {
        sfx.open();
        player.score += 150;
        saveState();
        renderScoreboard();
      };

      const cleanBtn = document.createElement("button");
      cleanBtn.type = "button";
      cleanBtn.className = "btn btn-green";
      cleanBtn.textContent = "+$500 (Clean Sprint!)";
      cleanBtn.onclick = () => {
        sfx.correct();
        player.score += 500;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      group.append(label, phaseBtn, cleanBtn);
      structureAwardRow.appendChild(group);
    });
  }

  function startStructureTimer() {
    stopStructureTimer();
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");
    sfx.open();

    structureInterval = setInterval(() => {
      structureRemaining -= 1;
      structureTimerEl.textContent = String(structureRemaining);
      if (structureRemaining <= 5 && structureRemaining > 0) {
        structureTimerEl.classList.add("danger");
      }
      if (structureRemaining <= 0) {
        stopStructureTimer();
        structureTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  structurePhaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      structurePhaseIdx = Number(btn.dataset.phase);
      renderStructureView();
    });
  });

  $("structureBtn").addEventListener("click", () => {
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
    renderStructureAwardButtons();
    structureModal.classList.remove("hidden");
  });

  $("closeStructureBtn").addEventListener("click", () => {
    stopStructureTimer();
    structureModal.classList.add("hidden");
  });

  $("structureStartBtn").addEventListener("click", startStructureTimer);

  $("structureNextPhaseBtn").addEventListener("click", () => {
    structurePhaseIdx = (structurePhaseIdx + 1) % 3;
    renderStructureView();
  });

  $("structureNextTopicBtn").addEventListener("click", () => {
    const topics = getStructureTopics();
    structureTopicIdx = (structureTopicIdx + 1) % topics.length;
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
  });

  $("fillerPlusBtn").addEventListener("click", () => {
    sfx.wrong();
    fillerSlips += 1;
    fillerCountEl.textContent = String(fillerSlips);
  });

  $("fillerResetBtn").addEventListener("click", () => {
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
  });

  // =========================
  // How to Play Modal (Afaan Oromoo - Qubee)
  // =========================
  const howToPlayModal = $("howToPlayModal");
  if ($("howToPlayBtn") && howToPlayModal) {
    $("howToPlayBtn").addEventListener("click", () => {
      sfx.open();
      howToPlayModal.classList.remove("hidden");
    });
  }
  if ($("closeHowToPlayBtn") && howToPlayModal) {
    $("closeHowToPlayBtn").addEventListener("click", () => {
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("startFromHowToBtn") && howToPlayModal) {
    $("startFromHowToBtn").addEventListener("click", () => {
      sfx.correct();
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("speakHowToPhraseBtn")) {
    $("speakHowToPhraseBtn").addEventListener("click", () => {
      speakSlowEnglish("Number 1, one hundred dollars, please!");
    });
  }

  // Init
  loadState();
  populatePresetSelect();
  updateTranslateLabels();
  timerSelect.value = String(state.timerSeconds);
  soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
  musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
  renderScoreboard();
  renderBoard();
})();
