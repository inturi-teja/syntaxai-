export type LearningLanguage = "c" | "python";

export type LearningTopic = {
  day: number;
  title: string;
  source: "provided-outline";
};

export type LearningPath = {
  language: LearningLanguage;
  label: string;
  topics: LearningTopic[];
};

const cTopics = [
  "Introduction to C",
  "Structure of a C program",
  "Variables",
  "Data types",
  "Input and output",
  "Arithmetic operators",
  "Relational and logical operators",
  "Conditional statements",
  "Nested if statements",
  "Switch statements",
  "For loop",
  "While loop",
  "Do-while loop",
  "Break and continue",
  "Nested loops",
  "Arrays",
  "One-dimensional arrays",
  "Two-dimensional arrays and matrices",
  "Strings",
  "String operations",
  "Functions",
  "Function arguments and return values",
  "Recursion",
  "Storage classes and scope",
  "Pointers",
  "Pointer operations",
  "Structures",
  "Arrays of structures",
  "Mixed programming problems",
  "Final assessment",
] as const;

const pythonTopics = [
  "Introduction to Python",
  "Variables",
  "Data types",
  "Input and output",
  "Type conversion",
  "Arithmetic operators",
  "Relational and logical operators",
  "Conditional statements",
  "Nested conditions",
  "Match-case",
  "For loops",
  "While loops",
  "Break and continue",
  "Nested loops",
  "Pattern programs",
  "Strings",
  "Lists",
  "Tuples",
  "Dictionaries",
  "Sets",
  "Functions",
  "Function arguments",
  "Recursion",
  "List comprehensions",
  "File handling",
  "Exception handling",
  "Modules",
  "Object-oriented programming basics",
  "Mixed programming problems",
  "Final assessment",
] as const;

function createTopics(
  titles: readonly string[],
): LearningTopic[] {
  return titles.map((title, index) => ({
    day: index + 1,
    title,
    source: "provided-outline",
  }));
}

export const learningPaths: Record<LearningLanguage, LearningPath> = {
  c: {
    language: "c",
    label: "C",
    topics: createTopics(cTopics),
  },
  python: {
    language: "python",
    label: "Python",
    topics: createTopics(pythonTopics),
  },
};

export function getLearningPath(language: LearningLanguage) {
  return learningPaths[language];
}
