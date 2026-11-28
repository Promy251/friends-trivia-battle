// ===== CATEGORIES & DIFFICULTIES =====
export const categories = [
  { id: "all", label: "🎲 Mixed" },
  { id: "characters", label: "👯 The Gang" },
  { id: "places", label: "☕ Places & Things" },
  { id: "love", label: "💘 Love & Dating" },
  { id: "jobs", label: "💼 Jobs & Family" },
];

export const difficulties = [
  { id: "all", label: "🎲 Mixed" },
  { id: "easy", label: "😊 Easy" },
  { id: "medium", label: "😎 Medium" },
  { id: "hard", label: "🔥 Unagi" },
];

// Points for each difficulty
export const POINTS = { easy: 1, medium: 2, hard: 3 };

// ===== QUESTIONS =====
export const questions = [
  // 👯 THE GANG
  { category: "characters", difficulty: "easy", question: "What is the name of Ross's pet monkey?", options: ["Hugsy", "Marcel", "Bob", "Mr. Heckles"], answer: "Marcel" },
  { category: "characters", difficulty: "easy", question: "What instrument does Phoebe play?", options: ["Piano", "Violin", "Drums", "Guitar"], answer: "Guitar" },
  { category: "characters", difficulty: "easy", question: "What is the name of Joey's stuffed penguin?", options: ["Hugsy", "Waddles", "Pengy", "Marcel"], answer: "Hugsy" },
  { category: "characters", difficulty: "medium", question: "What is Chandler's middle name?", options: ["Matthew", "Muriel", "Michael", "Martin"], answer: "Muriel" },
  { category: "characters", difficulty: "medium", question: "What is the name of Phoebe's twin sister?", options: ["Ursula", "Ursa", "Frances", "Leslie"], answer: "Ursula" },
  { category: "characters", difficulty: "medium", question: "What is Joey's last name?", options: ["Tortelli", "Gabrielli", "Tribbiani", "Bianchi"], answer: "Tribbiani" },
  { category: "characters", difficulty: "hard", question: "What are Ross and Monica's parents called?", options: ["Jim and Jane", "Jack and Judy", "Frank and Lily", "Ted and Sandra"], answer: "Jack and Judy" },
  { category: "characters", difficulty: "hard", question: "What fake name does Phoebe often use?", options: ["Ken Adams", "Holden McGroin", "Regina Phalange", "Mona Lisa"], answer: "Regina Phalange" },
  { category: "characters", difficulty: "hard", question: "How many times does Ross get divorced?", options: ["1", "2", "3", "4"], answer: "3" },

  // ☕ PLACES & THINGS
  { category: "places", difficulty: "easy", question: "What is the name of the coffee shop the friends hang out at?", options: ["Java Joe's", "Café Nervosa", "Central Perk", "The Grind"], answer: "Central Perk" },
  { category: "places", difficulty: "easy", question: "Which city does the show take place in?", options: ["Chicago", "New York", "Los Angeles", "Boston"], answer: "New York" },
  { category: "places", difficulty: "easy", question: "What colour is the door of Monica's apartment?", options: ["Red", "Blue", "Purple", "Green"], answer: "Purple" },
  { category: "places", difficulty: "medium", question: "Who works behind the counter at Central Perk?", options: ["Eddie", "Gunther", "Paolo", "Richard"], answer: "Gunther" },
  { category: "places", difficulty: "medium", question: "What is the one thing Joey will never share?", options: ["His TV", "Food", "His chair", "His clothes"], answer: "Food" },
  { category: "places", difficulty: "medium", question: "What is the name of Joey's beloved recliner?", options: ["Maria", "Bella", "Rosita", "Lucia"], answer: "Rosita" },
  { category: "places", difficulty: "hard", question: "What does Ross call his Thanksgiving leftover sandwich?", options: ["The Big Bite", "The Moist Maker", "The Gobbler", "The Turkey Tower"], answer: "The Moist Maker" },
  { category: "places", difficulty: "hard", question: "What is the name of Rachel's hairless cat?", options: ["Miss Fluffy", "Lady Purrington", "Mrs. Whiskerson", "Sphinxy"], answer: "Mrs. Whiskerson" },
  { category: "places", difficulty: "hard", question: "What is Monica's apartment number in the later seasons?", options: ["5", "19", "20", "4"], answer: "20" },

  // 💘 LOVE & DATING
  { category: "love", difficulty: "easy", question: "Who is Rachel's main on-and-off love interest?", options: ["Joey", "Ross", "Chandler", "Gunther"], answer: "Ross" },
  { category: "love", difficulty: "easy", question: "Who does Monica marry?", options: ["Richard", "Pete", "Chandler", "Joey"], answer: "Chandler" },
  { category: "love", difficulty: "easy", question: "What is the name of Ross and Rachel's daughter?", options: ["Emma", "Emily", "Erica", "Ella"], answer: "Emma" },
  { category: "love", difficulty: "medium", question: "Who does Phoebe marry?", options: ["David", "Mike", "Gary", "Duncan"], answer: "Mike" },
  { category: "love", difficulty: "medium", question: "What is the name of Ross's first wife?", options: ["Emily", "Julie", "Carol", "Susan"], answer: "Carol" },
  { category: "love", difficulty: "medium", question: "Which of Chandler's ex-girlfriends keeps coming back?", options: ["Kathy", "Janice", "Aurora", "Joanna"], answer: "Janice" },
  { category: "love", difficulty: "hard", question: "Who does Rachel leave at the altar in the first episode?", options: ["Paolo", "Tag", "Barry", "Joshua"], answer: "Barry" },
  { category: "love", difficulty: "hard", question: "What is the name of Ross's British second wife?", options: ["Charlotte", "Emily", "Elizabeth", "Mona"], answer: "Emily" },
  { category: "love", difficulty: "hard", question: "Whose name does Ross say by mistake at his wedding to Emily?", options: ["Monica", "Carol", "Julie", "Rachel"], answer: "Rachel" },

  // 💼 JOBS & FAMILY
  { category: "jobs", difficulty: "easy", question: "What is Monica's profession?", options: ["Teacher", "Chef", "Nurse", "Designer"], answer: "Chef" },
  { category: "jobs", difficulty: "easy", question: "What is Ross's job?", options: ["Architect", "Doctor", "Paleontologist", "Lawyer"], answer: "Paleontologist" },
  { category: "jobs", difficulty: "easy", question: "What is Rachel's job in Season 1?", options: ["Fashion buyer", "Waitress", "Chef", "Masseuse"], answer: "Waitress" },
  { category: "jobs", difficulty: "medium", question: "What is Phoebe's main job?", options: ["Waitress", "Masseuse", "Teacher", "Florist"], answer: "Masseuse" },
  { category: "jobs", difficulty: "medium", question: "Which soap opera does Joey star in?", options: ["General Hospital", "All My Children", "Days of Our Lives", "The Bold and the Beautiful"], answer: "Days of Our Lives" },
  { category: "jobs", difficulty: "medium", question: "Which career does Chandler switch to later in the show?", options: ["Cooking", "Advertising", "Teaching", "Law"], answer: "Advertising" },
  { category: "jobs", difficulty: "hard", question: "What is Chandler's original job?", options: ["Accounting", "IT support", "Statistical analysis and data reconfiguration", "Marketing"], answer: "Statistical analysis and data reconfiguration" },
  { category: "jobs", difficulty: "hard", question: "What is Joey's doctor character called on his soap opera?", options: ["Dr. Mark Ramirez", "Dr. Drake Ramoray", "Dr. Hans Ramoray", "Dr. Jake Romero"], answer: "Dr. Drake Ramoray" },
  { category: "jobs", difficulty: "hard", question: "Phoebe becomes a surrogate for her brother. What is his name?", options: ["Frank Jr.", "Frank Sr.", "Mike", "Paul"], answer: "Frank Jr." },
];

// ===== HELPER: get questions for a category + difficulty =====
export function getQuestions(category, difficulty) {
  return questions.filter(
    (q) =>
      (category === "all" || q.category === category) &&
      (difficulty === "all" || q.difficulty === difficulty)
  );
}