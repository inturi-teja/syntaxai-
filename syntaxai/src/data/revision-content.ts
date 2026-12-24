import type { LearningLanguage } from "./learning-paths.ts";

export type RevisionFaq = {
  question: string;
  answer: string;
};

export type RevisionTestQuestion = {
  question: string;
  options: string[];
  answer: number;
};

export type RevisionTopic = {
  id: string;
  title: string;
  definitions: Array<{ term: string; meaning: string }>;
  syntax: string;
  faqs: RevisionFaq[];
  testQuestions: RevisionTestQuestion[];
};

const commonTest = (
  topic: string,
): RevisionTestQuestion[] => [
  {
    question: `What is the main purpose of ${topic}?`,
    options: [
      "To solve a related programming problem",
      "To rename the computer",
      "To change the screen resolution",
      "To store no information",
    ],
    answer: 0,
  },
  {
    question: "What should you check before writing code?",
    options: [
      "Required syntax and data flow",
      "Only the colour of the editor",
      "The room temperature",
      "A random file name",
    ],
    answer: 0,
  },
  {
    question: "Which habit improves revision?",
    options: [
      "Explain a small example line by line",
      "Copy code without reading it",
      "Avoid testing",
      "Skip definitions",
    ],
    answer: 0,
  },
];

function createTopic(
  id: string,
  title: string,
  syntax: string,
  faqAnswers: [string, string, string],
): RevisionTopic {
  return {
    id,
    title,
    definitions: [
      {
        term: title,
        meaning: `A core programming concept used when working with ${title.toLowerCase()}.`,
      },
      {
        term: "Syntax",
        meaning:
          "The required spelling, punctuation, and structure for a statement.",
      },
      {
        term: "Program flow",
        meaning:
          "The order in which statements are evaluated or executed.",
      },
    ],
    syntax,
    faqs: [
      {
        question: `When should I use ${title}?`,
        answer: faqAnswers[0],
      },
      {
        question: `What is a common ${title} mistake?`,
        answer: faqAnswers[1],
      },
      {
        question: `How can I practise ${title}?`,
        answer: faqAnswers[2],
      },
    ],
    testQuestions: commonTest(title),
  };
}

export const revisionContent: Record<LearningLanguage, RevisionTopic[]> = {
  c: [
    createTopic(
      "variables",
      "Variables",
      "Declare a type and name: int score = 10;",
      [
        "Use variables when a value must be stored and reused.",
        "Missing a type or using the wrong name is a common mistake.",
        "Create small examples that assign, change, and print values.",
      ],
    ),
    createTopic(
      "data-types",
      "Data types",
      "Choose a type such as int, float, double, or char.",
      [
        "Use a type that matches the kind of value you store.",
        "Using an integer format for a float is a common mistake.",
        "Print values with matching format specifiers.",
      ],
    ),
    createTopic(
      "input-output",
      "Input and output",
      "Use scanf() for input and printf() for output.",
      [
        "Use input/output when a program communicates with the user.",
        "Missing an address operator & in scanf is common.",
        "Test one input and one output statement at a time.",
      ],
    ),
    createTopic(
      "conditions",
      "Conditional statements",
      "if (condition) { /* statements */ } else { /* statements */ }",
      [
        "Use conditions to choose between actions.",
        "Missing parentheses or braces can change the result.",
        "Test true and false cases.",
      ],
    ),
    createTopic(
      "loops",
      "Loops",
      "for (int i = 0; i < count; i++) { /* statements */ }",
      [
        "Use loops when instructions must repeat.",
        "An incorrect update can create an infinite loop.",
        "Trace the counter on paper for a small count.",
      ],
    ),
    createTopic(
      "arrays",
      "Arrays",
      "int values[5] = {1, 2, 3, 4, 5};",
      [
        "Use arrays for multiple values of the same type.",
        "Indexes begin at 0 and must stay in bounds.",
        "Print each element with a loop.",
      ],
    ),
    createTopic(
      "strings",
      "Strings",
      "char text[100] = \"hello\";",
      [
        "Use strings for character sequences.",
        "C strings end with a null character.",
        "Use strlen(), strcmp(), and strcat() with care.",
      ],
    ),
    createTopic(
      "functions",
      "Functions",
      "int add(int a, int b) { return a + b; }",
      [
        "Use functions to group reusable instructions.",
        "A missing return type or value is common.",
        "Call the function with matching argument types.",
      ],
    ),
    createTopic(
      "recursion",
      "Recursion",
      "if (baseCase) return result; return recursiveCall(smallerInput);",
      [
        "Use recursion when a problem can be divided into smaller versions.",
        "Missing a base case causes endless recursion.",
        "Trace one small input through each call.",
      ],
    ),
    createTopic(
      "pointers",
      "Pointers",
      "int value = 10; int *pointer = &value;",
      [
        "Use pointers to store addresses and access data indirectly.",
        "Dereferencing an invalid pointer is dangerous.",
        "Print addresses and dereferenced values in small examples.",
      ],
    ),
    createTopic(
      "structures",
      "Structures",
      "struct Student { char name[20]; int score; };",
      [
        "Use structures to group related fields.",
        "Use dot notation for a structure variable.",
        "Create one structure, fill it, and print its fields.",
      ],
    ),
    createTopic(
      "scope",
      "Storage classes and scope",
      "static int counter = 0;",
      [
        "Use scope rules to decide where a variable is visible.",
        "A local variable is not visible outside its block.",
        "Compare local, global, and static examples.",
      ],
    ),
  ],
  python: [
    createTopic(
      "variables",
      "Variables",
      "name = \"SyntaxAI\"",
      [
        "Use variables to store values that will be reused.",
        "Using a name before assignment is a common mistake.",
        "Assign, change, and print one value at a time.",
      ],
    ),
    createTopic(
      "data-types",
      "Data types",
      "whole = 10; decimal = 2.5; text = \"hello\"; flag = True",
      [
        "Use a type that matches the data you need.",
        "Mixing incompatible types can cause errors.",
        "Use type() to inspect values.",
      ],
    ),
    createTopic(
      "input-output",
      "Input and output",
      "name = input(\"Name: \"); print(\"Hello\", name)",
      [
        "Use input/output for communication with the user.",
        "input() returns text unless converted.",
        "Convert input before arithmetic.",
      ],
    ),
    createTopic(
      "conditions",
      "Conditional statements",
      "if condition:\n    action()\nelif other:\n    action2()\nelse:\n    action3()",
      [
        "Use conditions to choose an action.",
        "Missing a colon or indentation is common.",
        "Test both true and false branches.",
      ],
    ),
    createTopic(
      "loops",
      "Loops",
      "for item in sequence:\n    print(item)",
      [
        "Use loops to repeat instructions.",
        "Forgetting to update a while-loop counter can cause an infinite loop.",
        "Trace a small loop manually.",
      ],
    ),
    createTopic(
      "strings",
      "Strings",
      "text = \"hello\"; print(text.upper(), text[0])",
      [
        "Use strings for text data.",
        "Indexes begin at 0.",
        "Practise slicing, length, and case conversion.",
      ],
    ),
    createTopic(
      "lists",
      "Lists",
      "numbers = [1, 2, 3]; numbers.append(4)",
      [
        "Use lists for ordered, changeable collections.",
        "Using an out-of-range index is common.",
        "Append, change, and loop through small lists.",
      ],
    ),
    createTopic(
      "tuples",
      "Tuples",
      "point = (3, 4); x, y = point",
      [
        "Use tuples for ordered values that should not change.",
        "Trying to modify a tuple is a common mistake.",
        "Unpack a tuple into named variables.",
      ],
    ),
    createTopic(
      "dictionaries",
      "Dictionaries",
      "student = {\"name\": \"Mira\", \"score\": 92}",
      [
        "Use dictionaries for key-value data.",
        "A missing key raises an error.",
        "Read, add, and update values with keys.",
      ],
    ),
    createTopic(
      "functions",
      "Functions",
      "def add(a, b):\n    return a + b",
      [
        "Use functions to group reusable instructions.",
        "Missing a return or argument is common.",
        "Call the function with different values.",
      ],
    ),
    createTopic(
      "recursion",
      "Recursion",
      "if base_case:\n    return result\nreturn recursive_call(smaller_input)",
      [
        "Use recursion for a problem that can shrink into a smaller version.",
        "Missing a base case causes endless recursion.",
        "Trace a small input through each call.",
      ],
    ),
    createTopic(
      "exceptions",
      "Exception handling",
      "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Cannot divide\")",
      [
        "Use exception handling for predictable runtime problems.",
        "Catching every error without understanding it is risky.",
        "Test one expected error and one valid case.",
      ],
    ),
  ],
};

export function getRevisionTopics(language: LearningLanguage) {
  return revisionContent[language];
}
