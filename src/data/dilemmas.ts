/**
 * How to edit dilemmas:
 * Update any card inside the `DILEMMAS` array below.
 * Keep sentences short and clear (CEFR A2–B1) for Grade 9 Phase 1–2 learners.
 */

export interface DilemmaCard {
  id: number;
  title: string;
  theme: string;
  icon: string;
  prompt: string;
  choices: {
    A: string;
    B: string;
  };
  questions: [string, string, string];
  vocabulary: [string, string, string];
  tip: string;
}

export interface SentenceFrame {
  functionLabel: string;
  starter: string;
}

export const VOCABULARY_DEFINITIONS: Record<string, string> = {
  dilemma: "A hard choice between two options.",
  loyalty: "Staying true and supportive to a friend or group.",
  integrity: "Doing the right thing, even when no one is watching.",
  consequence: "The result or effect of an action.",
  perspective: "A way of seeing or thinking about something.",
  values: "The beliefs and ideas that are most important to you.",
  empathy: "Understanding how another person feels.",
  "peer pressure": "Feeling pushed by friends to act like them.",
  temptation: "A strong wish to do something you know is wrong.",
  fairness: "Treating everyone equally and honestly.",
  responsibility: "Something it is your job or duty to do.",
  bystander: "A person who sees something happen but does not act.",
  privacy: "The right to keep personal things secret.",
  safety: "Being protected from danger or harm.",
  honesty: "Telling the truth and not lying or stealing.",
  belonging: "Feeling accepted and welcome in a group.",
  cheating: "Breaking rules to get an unfair advantage.",
  contribution: "The work or help you give to a group.",
  inclusion: "Welcoming and including everyone in a group.",
  exclusion: "Leaving someone out of a group on purpose.",
  context: "The situation or facts around what happened.",
  intention: "What you planned or meant to do.",
  value: "How important or useful someone or something is.",
  sacrifice: "Giving up something important to help others.",
  "eco-friendly": "Not harmful to nature or the environment.",
  affordable: "Having a price that most people can pay.",
  trust: "Believing that someone is honest and safe.",
  rules: "Instructions that tell us what is allowed.",
  support: "Helping and caring for someone in need.",
  generosity: "Willingness to share money, time, or help.",
  priority: "Something you decide is more important than other things.",
  friendship: "A caring relationship between friends.",
  cyberbullying: "Being mean or hurtful to someone online.",
};

export const SENTENCE_FRAMES: SentenceFrame[] = [
  {
    functionLabel: "Giving an opinion",
    starter: '"I think... because..."',
  },
  {
    functionLabel: "Giving a reason",
    starter: '"One reason is..."',
  },
  {
    functionLabel: "Comparing choices",
    starter: '"If we choose A, then... But if we choose B, then..."',
  },
  {
    functionLabel: "Agreeing",
    starter: '"I agree with... because..."',
  },
  {
    functionLabel: "Disagreeing politely",
    starter: '"I see your point, but..."',
  },
  {
    functionLabel: "Asking for clarification",
    starter: '"Can you explain what you mean by...?"',
  },
];

export const REFLECTION_PROMPTS: string[] = [
  "Which dilemma was hardest? Why?",
  "Did your choice ever surprise you?",
  "What did you learn about making hard choices?",
];

export const HOW_TO_USE_IN_CLASS: string[] = [
  "Project the game on the main classroom screen and turn on Full Screen.",
  "Read each prompt aloud slowly, checking the Key Vocabulary words together.",
  "Give students 30 seconds of quiet thinking time before voting A or B by raising hands or moving to sides of the room.",
  "Click Discuss and encourage students to use the Sentence Frames to explain their reasons respectfully.",
  "Remind the class that there is no right or wrong answer — strong reasoning is the goal.",
];

export const EXTENSION_ACTIVITIES = [
  {
    title: "Role-Play the Conversation",
    description:
      "In pairs, students act out what they would say to the friend, teacher, or parent in one dilemma.",
  },
  {
    title: "Four-Corners Movement Debate",
    description:
      "Label corners Strongly A, Lean A, Lean B, and Strongly B. Students stand in a corner and explain what could change their mind.",
  },
  {
    title: "Short Written Reflection",
    description:
      "Students write 4–5 sentences about their hardest dilemma using at least two Key Vocabulary words.",
  },
];

export const DILEMMAS: DilemmaCard[] = [
  {
    id: 1,
    title: "The Private Photo",
    theme: "Friendship & Privacy",
    icon: "🤝",
    prompt:
      "Your friend shows you a private photo of another student. They promise not to share it. The next day, you see the photo on social media. The student in the photo is very upset.",
    choices: {
      A: "Tell a teacher what happened.",
      B: "Stay silent to protect your friend.",
    },
    questions: [
      "What is the problem?",
      "What are your choices?",
      "What would you do? Why?",
    ],
    vocabulary: ["privacy", "loyalty", "consequence"],
    tip: "Ask: Whose safety and feelings matter most here? What would change your mind?",
  },
  {
    id: 2,
    title: "The Party Promise",
    theme: "Honesty & Safety",
    icon: "🔒",
    prompt:
      'Your friend has a party. They tell their parents, "No one will drink alcohol." But at the party, your friend starts drinking. They say, "Don\'t tell anyone." Then their parents call you and ask, "Is everything okay?"',
    choices: {
      A: "Tell the parents the truth.",
      B: "Lie to protect your friend.",
    },
    questions: [
      "What did your friend ask you to do?",
      "Is it safe for your friend to drink?",
      "Do you tell the truth or lie? Why?",
    ],
    vocabulary: ["loyalty", "safety", "honesty"],
    tip: "Ask two students with different choices to explain their reasoning.",
  },
  {
    id: 3,
    title: "The New Student",
    theme: "Kindness & Belonging",
    icon: "🤝",
    prompt:
      'A new student joins your class. They are nice, but they are not in the "cool" group. Your friends make fun of them. You want to be their friend, but you are afraid your friends will laugh at you too.',
    choices: {
      A: "Be the new student's friend anyway.",
      B: "Stay away to keep your social group.",
    },
    questions: [
      "How does the new student probably feel?",
      "What do you want to do? What are you afraid of?",
      "What is more important: being kind or being popular? Why?",
    ],
    vocabulary: ["belonging", "empathy", "peer pressure"],
    tip: "Ask: Have you ever seen someone left out? What small action could help?",
  },
  {
    id: 4,
    title: "The Test Answers",
    theme: "Integrity & Cheating",
    icon: "📚",
    prompt:
      'You are helping a classmate study for a math test. They show you a copy of the test. They say, "Take it! We can both get an A." They got the test secretly.',
    choices: {
      A: "Refuse the test and tell the teacher.",
      B: "Take the test and say nothing.",
    },
    questions: [
      "Is taking the test fair? Why?",
      "What could happen if you take it?",
      'What would you do? Use "I would... because..."',
    ],
    vocabulary: ["cheating", "integrity", "fairness"],
    tip: "Ask: Is there a third option besides telling the teacher or taking the test?",
  },
  {
    id: 5,
    title: "The Group Project",
    theme: "Fairness & Responsibility",
    icon: "📚",
    prompt:
      "You are in a group for a history project. One group member did nothing. Now they want their name on the project. You did most of the work.",
    choices: {
      A: "Tell the teacher they did no work.",
      B: "Put their name on it to avoid conflict.",
    },
    questions: [
      "What are your choices?",
      "Should they get the same grade as you? Why?",
      "What would you tell the teacher? Why?",
    ],
    vocabulary: ["responsibility", "fairness", "contribution"],
    tip: "Ask: What if the group member had a difficult problem at home? Would that change your choice?",
  },
  {
    id: 6,
    title: "The Group Chat",
    theme: "Inclusion & Social Media",
    icon: "💬",
    prompt:
      "You have a private group chat with your friends. A lonely classmate asks to join. You are worried they will change the group. But you know they might be sad if you say no.",
    choices: {
      A: "Let the classmate join.",
      B: "Keep the group private.",
    },
    questions: [
      "How might the classmate feel if you say no?",
      "How might your friends feel if you say yes?",
      "What would you do? Explain.",
    ],
    vocabulary: ["inclusion", "exclusion", "empathy"],
    tip: "Remind students: Is it okay to have private friend groups, or should everyone always be included?",
  },
  {
    id: 7,
    title: "The Screenshot",
    theme: "Context & Consequences",
    icon: "💬",
    prompt:
      "A classmate makes a joke about a teacher in a private chat. Someone takes a screenshot and shares it. Now the school is angry. You know it was a joke, not serious. The classmate asks you to help them.",
    choices: {
      A: "Speak up and defend the classmate.",
      B: "Stay out of it.",
    },
    questions: [
      "What is the problem?",
      "Is it your job to help? Why?",
      'What would you say to the school? Use "I think... because..."',
    ],
    vocabulary: ["context", "intention", "consequence"],
    tip: "Ask: Does a private joke stop being private once it is written online?",
  },
  {
    id: 8,
    title: "The Sinking Ship",
    theme: "Ethics & Value of Life",
    icon: "⚖️",
    prompt:
      "A ship is sinking. There is one seat on the lifeboat. Two people want it: a scientist who can cure a disease, and a parent with three small children.",
    choices: {
      A: "Save the scientist.",
      B: "Save the parent.",
    },
    questions: [
      "Who would you choose? Why?",
      "Is one life more important than another? Why?",
      "What is the hardest part of this choice?",
    ],
    vocabulary: ["dilemma", "value", "sacrifice"],
    tip: "Ask: Are you thinking about the many people in the future, or the family right now?",
  },
  {
    id: 9,
    title: "The School Event",
    theme: "Environment & Money",
    icon: "🌱",
    prompt:
      "Your school wants to save money on a big event. A cheap company sells plastic plates and forks. The eco-friendly company is more expensive. If you choose cheap, more students can come.",
    choices: {
      A: "Choose the cheap, plastic option.",
      B: "Choose the eco-friendly, expensive option.",
    },
    questions: [
      "What are the good and bad things about each choice?",
      "What is more important: saving money or protecting the environment? Why?",
      "What would you choose? Explain.",
    ],
    vocabulary: ["eco-friendly", "affordable", "values"],
    tip: "Ask: Can students think of a creative way to solve both problems?",
  },
  {
    id: 10,
    title: "The Lost Wallet",
    theme: "Honesty & Temptation",
    icon: "💰",
    prompt:
      "You find a wallet on the school floor. It has $50 inside and a student ID card. No one is watching. You really want to buy a new game. You know the student who lost it.",
    choices: {
      A: "Return the wallet with all the money.",
      B: "Keep the money and return the empty wallet.",
    },
    questions: [
      "What are your choices?",
      "What would happen if you kept the money?",
      "What would you do? Why?",
    ],
    vocabulary: ["temptation", "honesty", "trust"],
    tip: "Ask: How would you feel if you lost $50? What helps people resist temptation?",
  },
  {
    id: 11,
    title: "The Sports Team",
    theme: "Fairness & Rules",
    icon: "🏆",
    prompt:
      "Your school basketball team is in the final. Your best player used a banned supplement by mistake. If you report it, the team will lose. If you don't, the team might win unfairly.",
    choices: {
      A: "Report the violation.",
      B: "Stay silent to save the season.",
    },
    questions: [
      "What are the two choices?",
      "Is winning more important than following the rules? Why?",
      "What would you do? Explain.",
    ],
    vocabulary: ["fairness", "rules", "integrity"],
    tip: "Ask: Does it matter that the player made a mistake by accident?",
  },
  {
    id: 12,
    title: "The Friend's Secret",
    theme: "Trust & Safety",
    icon: "🔒",
    prompt:
      'Your friend tells you a secret: they are being bullied online. They say, "Please don\'t tell anyone. I can handle it." But you see they are very sad and scared.',
    choices: {
      A: "Tell a trusted adult.",
      B: "Keep the secret as promised.",
    },
    questions: [
      "Why does your friend want to keep it a secret?",
      "Is it safe to keep this secret? Why?",
      'What would you do? Use "I would... because..."',
    ],
    vocabulary: ["trust", "safety", "support"],
    tip: "Ask: When is it okay to break a promise to keep a friend safe?",
  },
  {
    id: 13,
    title: "The Birthday Money",
    theme: "Generosity & Self-Interest",
    icon: "💝",
    prompt:
      "You get $100 for your birthday. You planned to buy something you really want. Then you learn a classmate's family lost their home in a fire. The class is collecting money to help them.",
    choices: {
      A: "Give some or all of your money to help.",
      B: "Keep all the money for yourself.",
    },
    questions: [
      "What are your choices?",
      "How much should you give? Why?",
      "Is it wrong to keep all the money? Explain.",
    ],
    vocabulary: ["generosity", "empathy", "priority"],
    tip: "Remind students: Keeping your birthday gift is not against the rules — why might someone choose to share anyway?",
  },
  {
    id: 14,
    title: "The Copycat",
    theme: "Integrity & Friendship",
    icon: "📚",
    prompt:
      'Your best friend copies your homework every day. You feel uncomfortable, but you don\'t want to lose the friendship. One day, the teacher asks you, "Did your friend copy your work?"',
    choices: {
      A: "Tell the teacher the truth.",
      B: "Lie to protect your friend.",
    },
    questions: [
      "What is the problem?",
      "What could happen if you tell the truth? If you lie?",
      "What would you do? Why?",
    ],
    vocabulary: ["integrity", "honesty", "friendship"],
    tip: "Ask: Does letting a friend copy every day help them or hurt them in the long run?",
  },
  {
    id: 15,
    title: "The Social Media Post",
    theme: "Digital Responsibility",
    icon: "💬",
    prompt:
      "You see a classmate posting mean comments about another student online. The comments are hurtful but not physically threatening. You don't know the victim well. You could report the post, comment, or ignore it.",
    choices: {
      A: "Report the post and speak up.",
      B: "Ignore it — it's not your problem.",
    },
    questions: [
      "What are your choices?",
      "Is it your responsibility to act? Why?",
      "What would you do? Explain.",
    ],
    vocabulary: ["cyberbullying", "responsibility", "bystander"],
    tip: "Ask: What is the difference between being a bystander and an upstander?",
  },
];

export interface ThemePalette {
  iconBg: string;
  promptBg: string;
  promptBorder: string;
  kickerText: string;
  progressFill: string;
}

const CALMING_PALETTES: ThemePalette[] = [
  {
    // Calm Ocean Sky
    iconBg: "bg-sky-100 border-sky-200",
    promptBg: "bg-sky-50/80",
    promptBorder: "border-sky-200",
    kickerText: "text-sky-800",
    progressFill: "bg-sky-600",
  },
  {
    // Soothing Sage Teal
    iconBg: "bg-teal-100 border-teal-200",
    promptBg: "bg-teal-50/80",
    promptBorder: "border-teal-200",
    kickerText: "text-teal-800",
    progressFill: "bg-teal-600",
  },
  {
    // Gentle Lavender Indigo
    iconBg: "bg-indigo-100 border-indigo-200",
    promptBg: "bg-indigo-50/75",
    promptBorder: "border-indigo-200",
    kickerText: "text-indigo-800",
    progressFill: "bg-indigo-600",
  },
  {
    // Soft Meadow Mint
    iconBg: "bg-emerald-100 border-emerald-200",
    promptBg: "bg-emerald-50/75",
    promptBorder: "border-emerald-200",
    kickerText: "text-emerald-800",
    progressFill: "bg-emerald-600",
  },
  {
    // Warm Sand & Sunlit Cream
    iconBg: "bg-amber-100 border-amber-200",
    promptBg: "bg-amber-50/75",
    promptBorder: "border-amber-200",
    kickerText: "text-amber-900",
    progressFill: "bg-amber-600",
  },
  {
    // Soft Rose & Warm Dusk
    iconBg: "bg-rose-100 border-rose-200",
    promptBg: "bg-rose-50/70",
    promptBorder: "border-rose-200",
    kickerText: "text-rose-900",
    progressFill: "bg-rose-500",
  },
];

export function getThemePalette(cardId: number): ThemePalette {
  const index = Math.abs((cardId - 1) % CALMING_PALETTES.length);
  return CALMING_PALETTES[index];
}

