/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GrammarRule {
  type: 'time' | 'reason' | 'result';
  conjunction: string;
  german: string;
  example: string;
}

export const GRAMMAR_RULES: GrammarRule[] = [
  // Time
  { type: 'time', conjunction: 'after', german: 'nachdem', example: 'After I spoke to my friend, I felt much better.' },
  { type: 'time', conjunction: 'as soon as', german: 'sobald', example: 'Things often get better as soon as you talk to somebody about it.' },
  { type: 'time', conjunction: 'before', german: 'bevor, ehe, vor', example: 'Before they had an argument, Lauren spent a lot of her free time with her friend.' },
  { type: 'time', conjunction: 'until', german: 'bis', example: 'Never give your address until you\'ve really met your new friend face-to-face.' },
  { type: 'time', conjunction: 'when', german: 'wenn', example: 'Ask your parents when you need advice.' },
  { type: 'time', conjunction: 'whenever', german: 'jedes Mal, wenn', example: 'Whenever you want to put photos of other people online, ask them first.' },
  // Reason
  { type: 'reason', conjunction: 'as', german: 'da', example: 'As she needed some advice, she asked people for help in a forum.' },
  { type: 'reason', conjunction: 'because', german: 'weil', example: 'Lauren wrote to an agony aunt because she had a problem.' },
  // Result
  { type: 'result', conjunction: 'so that', german: 'damit', example: 'Let\'s look at the photos so that we can choose the best ones for the yearbook.' },
];

export interface PracticeSentence {
  id: number;
  textBefore: string;
  options: string[];
  correct: string;
  textAfter: string;
  hint: string;
  needsCommaAtStart?: boolean;
}

export const PRACTICE_SENTENCES: PracticeSentence[] = [
  // "Test Yourself" from Image 2
  {
    id: 1,
    textBefore: "Joe: I like your magazine",
    options: ["because", "until", "so that"],
    correct: "because",
    textAfter: "it's always got interesting news on my favourite stars in it.",
    hint: "Kausalsatz: Er mag das Magazin WEIL es Neuigkeiten hat."
  },
  {
    id: 2,
    textBefore: "Ginny: I buy TeenLife",
    options: ["whenever", "as", "before"],
    correct: "whenever",
    textAfter: "I get my pocket money from my parents. I love it!",
    hint: "Temporalsatz: Sie kauft es JEDES MAL, WENN sie ihr Taschengeld bekommt."
  },
  {
    id: 3,
    textBefore: "",
    options: ["As", "Until", "Before"],
    correct: "As",
    textAfter: "the photos of the concerts are so fantastic, I feel like I was really there.",
    hint: "Kausalsatz am Satzanfang: DA die Fotos so toll sind... (beachte den Großbuchstaben am Anfang!)",
    needsCommaAtStart: true
  },
  {
    id: 4,
    textBefore: "",
    options: ["When", "Because", "Until"],
    correct: "When",
    textAfter: "I read Ruby's advice I think she really understands our problems.",
    hint: "Temporalsatz: WENN ich Rubys Ratschlag lese...",
    needsCommaAtStart: true
  },
  {
    id: 5,
    textBefore: "Sheila: There was some make-up in last week's magazine. After I",
    options: ["tried", "try", "trying"], // Grammatik-Check: error correction
    correct: "tried",
    textAfter: "it I'm not going to buy TeenLife again! It looked awful.",
    hint: "Grammatik: Nach 'After' muss das Verb in der Vergangenheit stehen (Simple Past)."
  },
  {
    id: 6,
    textBefore: "Tim: I'm partially sighted and use the online version",
    options: ["so that", "after", "because"],
    correct: "so that",
    textAfter: "I can listen to the audio files.",
    hint: "Konsekutivsatz (Folge/Zweck): ...DAMIT ich die Audiodateien hören kann."
  },
  // Extra sentences to reach 20
  {
    id: 7,
    textBefore: "I always finish my homework",
    options: ["before", "so that", "as soon as"],
    correct: "before",
    textAfter: "I start reading the new TeenLife issue.",
    hint: "Temporalsatz: BEVOR ich anfange zu lesen."
  },
  {
    id: 8,
    textBefore: "",
    options: ["As soon as", "Until", "Because"],
    correct: "As soon as",
    textAfter: "the magazine arrives, I check the posters.",
    hint: "Temporalsatz: SOBALD das Magazin ankommt.",
    needsCommaAtStart: true
  },
  {
    id: 9,
    textBefore: "I asked for help",
    options: ["because", "when", "after"],
    correct: "because",
    textAfter: "I didn't understand the math problem.",
    hint: "Kausalsatz: Er fragte WEIL er das Problem nicht verstand."
  },
  {
    id: 10,
    textBefore: "You shouldn't post the photo",
    options: ["until", "because", "after"],
    correct: "until",
    textAfter: "you have asked your friend.",
    hint: "Temporalsatz: Poste das Foto nicht, BIS du gefragt hast."
  },
  {
    id: 11,
    textBefore: "We save our money",
    options: ["so that", "when", "as soon as"],
    correct: "so that",
    textAfter: "we can buy concert tickets.",
    hint: "Folgesatz/Absicht: Wir sparen DAMIT wir Tickets kaufen können."
  },
  {
    id: 12,
    textBefore: "",
    options: ["Before", "When", "Whenever"],
    correct: "Whenever",
    textAfter: "I feel sad, I read my favorite star's column.",
    hint: "Zeit/Gewohnheit: JEDES MAL WENN ich traurig bin...",
    needsCommaAtStart: true
  },
  {
    id: 13,
    textBefore: "I feel much better",
    options: ["after", "until", "so that"],
    correct: "after",
    textAfter: "I have talked to my sister about my day.",
    hint: "Zeit: Ich fühle mich besser, NACHDEM ich geredet habe."
  },
  {
    id: 14,
    textBefore: "Don't go shopping",
    options: ["before", "whenever", "as"],
    correct: "before",
    textAfter: "you have made a list.",
    hint: "Zeit: Geh nicht einkaufen, BEVOR du eine Liste gemacht hast."
  },
  {
    id: 15,
    textBefore: "She uses highlighter",
    options: ["so that", "before", "whenever"],
    correct: "so that",
    textAfter: "the important words are easy to see.",
    hint: "Absicht: Sie benutzt Markierer, DAMIT man die Wörter sieht."
  },
  {
    id: 16,
    textBefore: "Wait here",
    options: ["until", "after", "because"],
    correct: "until",
    textAfter: "the teacher comes back.",
    hint: "Zeit: Warte BIS der Lehrer zurückkommt."
  },
  {
    id: 17,
    textBefore: "",
    options: ["As", "When", "Before"],
    correct: "As",
    textAfter: "the weather was cold, they stayed indoors.",
    hint: "Grund am Anfang: DA es kalt war...",
    needsCommaAtStart: true
  },
  {
    id: 18,
    textBefore: "He is learning English",
    options: ["so that", "until", "after"],
    correct: "so that",
    textAfter: "he can understand English songs.",
    hint: "Folge/Zweck: Er lernt, DAMIT er Songs versteht."
  },
  {
    id: 19,
    textBefore: "Call me",
    options: ["as soon as", "because", "whenever"],
    correct: "as soon as",
    textAfter: "you get home from the cinema.",
    hint: "Zeit: Ruf an, SOBALD du zuhause bist."
  },
  {
    id: 20,
    textBefore: "I'm writing this letter",
    options: ["because", "until", "so that"],
    correct: "because",
    textAfter: "I need your advice.",
    hint: "Grund: Ich schreibe WEIL ich Rat brauche (siehe Beispiel G13 im Buch)."
  }
];

export const VOCABULARY = [
  { word: "magazine", translation: "Zeitschrift" },
  { word: "advice", translation: "Ratschlag / Rat" },
  { word: "news", translation: "Neuigkeiten / Nachrichten" },
  { word: "pocket money", translation: "Taschengeld" },
  { word: "photos", translation: "Fotos" },
  { word: "concert", translation: "Konzert" },
  { word: "problem", translation: "Problem" },
  { word: "make-up", translation: "Schminke" },
  { word: "agony aunt", translation: "Kummerkastentante" },
  { word: "audio files", translation: "Audiodateien" },
  { word: "rules", translation: "Regeln" },
  { word: "subordinate clause", translation: "Nebensatz" },
  { word: "linking word", translation: "Bindewort / Konjunktion" },
  { word: "yearbook", translation: "Jahrbuch" },
  { word: "face-to-face", translation: "persönlich / von Angesicht zu Angesicht" },
  { word: "whenever", translation: "jedes Mal, wenn" },
  { word: "so that", translation: "damit" },
  { word: "as soon as", translation: "sobald" },
];
