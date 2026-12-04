/* Original practice questions based on public Laws of the Game principles. Not official exam questions. */
const QUESTIONS = [
  {
    "id": 1,
    "topic": "Law 1 — The Field of Play",
    "question": "What is the standard shape of a football field?",
    "options": [
      "Circular",
      "Rectangular",
      "Square",
      "Oval"
    ],
    "answer": 1,
    "explanation": "The field of play must be rectangular. The boundary lines are part of the areas they enclose."
  },
  {
    "id": 2,
    "topic": "Law 1 — The Field of Play",
    "question": "Are the boundary lines part of the field of play?",
    "options": [
      "No, they are outside the field",
      "Only the touchlines are included",
      "Yes, they are part of the areas they enclose",
      "Only the goal lines are included"
    ],
    "answer": 2,
    "explanation": "The lines belong to the areas of which they are boundaries."
  },
  {
    "id": 3,
    "topic": "Law 2 — The Ball",
    "question": "What shape must the ball be?",
    "options": [
      "Oval",
      "Spherical",
      "Cylindrical",
      "Any shape approved by the referee"
    ],
    "answer": 1,
    "explanation": "The ball must be spherical and meet the specified material, circumference, weight and pressure requirements."
  },
  {
    "id": 4,
    "topic": "Law 3 — The Players",
    "question": "What is the maximum number of players a team may have on the field during a match?",
    "options": [
      "9",
      "10",
      "11",
      "12"
    ],
    "answer": 2,
    "explanation": "A match is played by two teams, each with a maximum of 11 players, one of whom must be the goalkeeper."
  },
  {
    "id": 5,
    "topic": "Law 3 — The Players",
    "question": "A team has fewer than seven players. Can the match continue?",
    "options": [
      "Yes, always",
      "No, a match may not start or continue if either team has fewer than seven players",
      "Only if both captains agree",
      "Only in the second half"
    ],
    "answer": 1,
    "explanation": "A match may not start or continue if either team has fewer than seven players."
  },
  {
    "id": 6,
    "topic": "Law 4 — Players' Equipment",
    "question": "Which item is compulsory basic equipment for a player?",
    "options": [
      "Necklace",
      "Shin guards",
      "Wristwatch",
      "Cap"
    ],
    "answer": 1,
    "explanation": "Compulsory equipment includes a shirt with sleeves, shorts, socks, shin guards and footwear."
  },
  {
    "id": 7,
    "topic": "Law 5 — The Referee",
    "question": "Who has full authority to enforce the Laws of the Game in connection with the match?",
    "options": [
      "The team captain",
      "The coach",
      "The referee",
      "The home team"
    ],
    "answer": 2,
    "explanation": "The referee has full authority to enforce the Laws of the Game in connection with the match."
  },
  {
    "id": 8,
    "topic": "Law 5 — The Referee",
    "question": "When does the referee's authority begin?",
    "options": [
      "When the first goal is scored",
      "When they enter the field for the pre-match inspection",
      "At half-time",
      "When the final whistle sounds"
    ],
    "answer": 1,
    "explanation": "The referee's authority and powers begin when they enter the field of play for the pre-match inspection."
  },
  {
    "id": 9,
    "topic": "Law 5 — The Referee",
    "question": "Can the referee change a decision after realising it is incorrect?",
    "options": [
      "Never",
      "Yes, if play has not restarted or the match has not ended, subject to the Laws",
      "Only at half-time",
      "Only after asking both captains"
    ],
    "answer": 1,
    "explanation": "The referee may change a decision on realising it is incorrect, provided play has not restarted or the match has not ended, subject to the Laws."
  },
  {
    "id": 10,
    "topic": "Law 6 — Other Match Officials",
    "question": "What is the main role of an assistant referee?",
    "options": [
      "Choose the team captain",
      "Indicate when the ball is out of play and assist with offside decisions",
      "Decide substitutions alone",
      "Record the score only"
    ],
    "answer": 1,
    "explanation": "Assistant referees assist the referee, including indicating when the whole ball leaves the field and helping with offside decisions."
  },
  {
    "id": 11,
    "topic": "Law 7 — Duration of the Match",
    "question": "How long is a standard adult match, excluding half-time and additional time?",
    "options": [
      "Two 30-minute periods",
      "Two 40-minute periods",
      "Two 45-minute periods",
      "Four 20-minute periods"
    ],
    "answer": 2,
    "explanation": "A standard match consists of two equal halves of 45 minutes, unless a different duration is agreed in accordance with the competition rules."
  },
  {
    "id": 12,
    "topic": "Law 7 — Duration of the Match",
    "question": "Who decides how much time is added for time lost?",
    "options": [
      "The referee",
      "The home manager",
      "The fourth official alone",
      "The team captains"
    ],
    "answer": 0,
    "explanation": "The referee makes allowance in each half for time lost through substitutions, injuries, disciplinary sanctions and other specified causes."
  },
  {
    "id": 13,
    "topic": "Law 8 — Start and Restart of Play",
    "question": "What is used to start each half and restart play after a goal has been scored?",
    "options": [
      "A throw-in",
      "A dropped ball",
      "A kick-off",
      "A goal kick"
    ],
    "answer": 2,
    "explanation": "A kick-off starts each half and restarts play after a goal has been scored."
  },
  {
    "id": 14,
    "topic": "Law 8 — Start and Restart of Play",
    "question": "At a dropped ball, which player receives the ball when play was stopped inside the penalty area?",
    "options": [
      "The nearest defender",
      "The goalkeeper of the defending team",
      "The team that last touched it",
      "Either captain"
    ],
    "answer": 1,
    "explanation": "If play is stopped inside the penalty area, the ball is dropped for the defending team's goalkeeper."
  },
  {
    "id": 15,
    "topic": "Law 9 — Ball In and Out of Play",
    "question": "When is the ball out of play?",
    "options": [
      "When it touches the touchline",
      "When it wholly passes over a touchline or goal line, on the ground or in the air",
      "When it is kicked high",
      "When the referee thinks it is out"
    ],
    "answer": 1,
    "explanation": "The whole ball must pass over the whole of a boundary line, on the ground or in the air."
  },
  {
    "id": 16,
    "topic": "Law 10 — Determining the Outcome",
    "question": "When is a goal scored?",
    "options": [
      "When any part of the ball crosses the line",
      "When the whole ball passes over the goal line, between the goalposts and under the crossbar, provided no offence has been committed",
      "When the net moves",
      "When the referee blows the whistle"
    ],
    "answer": 1,
    "explanation": "A goal is scored when the whole ball passes over the goal line between the posts and under the crossbar, provided no offence has been committed."
  },
  {
    "id": 17,
    "topic": "Law 11 — Offside",
    "question": "Is it an offence simply to be in an offside position?",
    "options": [
      "Yes, always",
      "No, being in an offside position is not an offence by itself",
      "Only inside the penalty area",
      "Only if the player is near the goalkeeper"
    ],
    "answer": 1,
    "explanation": "Being in an offside position is not an offence in itself. The player must become involved in active play in a way defined by the Law."
  },
  {
    "id": 18,
    "topic": "Law 11 — Offside",
    "question": "A player is level with the second-last opponent when the ball is played by a team-mate. Are they in an offside position?",
    "options": [
      "Yes",
      "No",
      "Only if in the penalty area",
      "Only from a goal kick"
    ],
    "answer": 1,
    "explanation": "A player level with the second-last opponent is not in an offside position."
  },
  {
    "id": 19,
    "topic": "Law 12 — Fouls and Misconduct",
    "question": "A player carelessly trips an opponent. What is the normal restart?",
    "options": [
      "Indirect free kick",
      "Direct free kick",
      "Dropped ball",
      "Throw-in"
    ],
    "answer": 1,
    "explanation": "Careless tripping is a direct-free-kick offence. If it occurs inside the offender's own penalty area, a penalty kick is awarded."
  },
  {
    "id": 20,
    "topic": "Law 12 — Fouls and Misconduct",
    "question": "What does a yellow card indicate?",
    "options": [
      "A goal has been disallowed",
      "A caution",
      "A sending-off",
      "A temporary substitution"
    ],
    "answer": 1,
    "explanation": "A yellow card is used to communicate a caution."
  },
  {
    "id": 21,
    "topic": "Law 12 — Fouls and Misconduct",
    "question": "What does a red card indicate?",
    "options": [
      "A warning only",
      "A substitution",
      "A sending-off",
      "A dropped ball"
    ],
    "answer": 2,
    "explanation": "A red card is used to communicate a sending-off."
  },
  {
    "id": 22,
    "topic": "Law 12 — Fouls and Misconduct",
    "question": "A player uses excessive force in a challenge for the ball, endangering an opponent's safety. What disciplinary sanction is required?",
    "options": [
      "No card",
      "Caution only",
      "Sending-off for serious foul play",
      "A verbal warning only"
    ],
    "answer": 2,
    "explanation": "A tackle or challenge that endangers the safety of an opponent or uses excessive force/brutality is serious foul play and requires a sending-off."
  },
  {
    "id": 23,
    "topic": "Law 13 — Free Kicks",
    "question": "What is the minimum distance opponents must be from the ball at a free kick, unless the Law provides otherwise?",
    "options": [
      "5 metres",
      "7 metres",
      "9.15 metres (10 yards)",
      "11 metres"
    ],
    "answer": 2,
    "explanation": "Opponents must remain at least 9.15 m (10 yards) from the ball until it is in play, subject to the specific exceptions in the Law."
  },
  {
    "id": 24,
    "topic": "Law 14 — The Penalty Kick",
    "question": "How far is the penalty mark from the midpoint between the goalposts?",
    "options": [
      "9.15 metres",
      "10 metres",
      "11 metres",
      "12 metres"
    ],
    "answer": 2,
    "explanation": "The penalty mark is 11 metres (12 yards) from the midpoint between the goalposts."
  },
  {
    "id": 25,
    "topic": "Law 15 — The Throw-in",
    "question": "Can a goal be scored directly from a throw-in?",
    "options": [
      "Yes, into either goal",
      "Yes, but only into the opponents' goal",
      "No; if it enters the opponents' goal, a goal kick is awarded, and if it enters the thrower's own goal, a corner kick is awarded",
      "Only if the goalkeeper touches it"
    ],
    "answer": 2,
    "explanation": "A goal cannot be scored directly from a throw-in. The restart depends on which goal the ball enters."
  },
  {
    "id": 26,
    "topic": "Law 16 — The Goal Kick",
    "question": "When is a goal kick awarded?",
    "options": [
      "When the whole ball crosses the goal line, last touched by an attacker, and no goal is scored",
      "Whenever the goalkeeper catches the ball",
      "When a defender commits a foul",
      "When the ball crosses the touchline"
    ],
    "answer": 0,
    "explanation": "A goal kick is awarded when the whole ball passes over the goal line, last touched by an attacking player, and a goal is not scored."
  },
  {
    "id": 27,
    "topic": "Law 17 — The Corner Kick",
    "question": "When is a corner kick awarded?",
    "options": [
      "When the ball crosses the touchline",
      "When the whole ball crosses the goal line, last touched by a defender, and no goal is scored",
      "After every foul",
      "When the goalkeeper holds the ball for six seconds"
    ],
    "answer": 1,
    "explanation": "A corner kick is awarded when the whole ball passes over the goal line, last touched by a defending player, and a goal is not scored."
  },
  {
    "id": 28,
    "topic": "Formal controls",
    "question": "Before kick-off, what should the referee check as part of match preparation?",
    "options": [
      "Only the colour of the football",
      "The field, goals, ball, players' equipment and other required pre-match matters",
      "Only the home team's formation",
      "Only the weather"
    ],
    "answer": 1,
    "explanation": "Pre-match preparation includes checking the field and goals, ball, player equipment and other matters required by competition instructions and the Laws."
  },
  {
    "id": 29,
    "topic": "Misconduct",
    "question": "A player shows dissent by word or action towards a match official. What disciplinary action is generally required?",
    "options": [
      "Ignore it in every case",
      "Caution for dissent",
      "Automatic red card",
      "Award a penalty"
    ],
    "answer": 1,
    "explanation": "Dissent by word or action is a cautionable offence. The referee should consider the nature and context of the behaviour."
  },
  {
    "id": 30,
    "topic": "Match reports",
    "question": "Why should a referee complete an accurate match report?",
    "options": [
      "To give personal opinions about players",
      "To record relevant match facts and disciplinary incidents clearly and accurately",
      "To choose the league table",
      "To replace the Laws of the Game"
    ],
    "answer": 1,
    "explanation": "Reports should be factual, clear, timely and accurate, following the competition or association's reporting procedure."
  },
  {
    "id": 31,
    "topic": "Fitness and positioning",
    "question": "Why is a referee's fitness important?",
    "options": [
      "It replaces knowledge of the Laws",
      "It helps the referee keep close to play and make credible decisions",
      "It allows the referee to coach players",
      "It means assistant referees are unnecessary"
    ],
    "answer": 1,
    "explanation": "Fitness helps the referee maintain an appropriate position, follow play and make informed decisions."
  }
];
