import type { LearningLanguage } from "./learning-paths.ts";

export type ChallengeRequirement = {
  label: string;
  pattern: string;
  flags?: string;
};

export type DailyChallenge = {
  id: string;
  title: string;
  topic: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  hints: string[];
  requirements: ChallengeRequirement[];
  solution: string;
};

const pythonChallenges: DailyChallenge[] = [
  {
    id: "python-even-odd",
    title: "Even or Odd",
    topic: "Conditional statements",
    difficulty: "Easy",
    prompt:
      "Read one integer and print whether it is even or odd. Use the remainder operator.",
    hints: [
      "Use input() and int() to read a number.",
      "The remainder operator is %.",
      "An even number has remainder 0 when divided by 2.",
    ],
    requirements: [
      { label: "Read integer input", pattern: "int\\s*\\(\\s*input" },
      { label: "Use an if condition", pattern: "\\bif\\b" },
      { label: "Use remainder operator", pattern: "%" },
      { label: "Print a result", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `number = int(input("Enter a number: "))\nif number % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
  },
  {
    id: "python-sum",
    title: "Sum from One to N",
    topic: "For loops",
    difficulty: "Easy",
    prompt:
      "Read N and calculate the sum of every integer from 1 through N.",
    hints: [
      "Create a variable to store the running sum.",
      "A for loop with range(1, n + 1) includes N.",
      "Add each current value to the running sum.",
    ],
    requirements: [
      { label: "Read integer input", pattern: "int\\s*\\(\\s*input" },
      { label: "Use a for loop", pattern: "\\bfor\\b" },
      { label: "Use range", pattern: "\\brange\\s*\\(" },
      { label: "Print the sum", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `n = int(input("Enter N: "))\ntotal = 0\nfor number in range(1, n + 1):\n    total += number\nprint(total)`,
  },
  {
    id: "python-list-max",
    title: "Largest List Value",
    topic: "Lists",
    difficulty: "Medium",
    prompt:
      "Create a list of numbers and print the largest value without using max().",
    hints: [
      "Start with the first list item as the current largest.",
      "Loop through the remaining items.",
      "Replace the current largest when a bigger item appears.",
    ],
    requirements: [
      { label: "Create a list", pattern: "\\[[^\\]]+\\]" },
      { label: "Use a loop", pattern: "\\bfor\\b" },
      { label: "Compare values", pattern: ">" },
      { label: "Print the result", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `numbers = [5, 12, 3, 9]\nlargest = numbers[0]\nfor value in numbers[1:]:\n    if value > largest:\n        largest = value\nprint(largest)`,
  },
  {
    id: "python-function",
    title: "Reusable Sum Function",
    topic: "Functions",
    difficulty: "Medium",
    prompt:
      "Define a function named add that accepts two values and returns their sum.",
    hints: [
      "Use def to declare the function.",
      "The function should have two parameters.",
      "Use return to send the sum back.",
    ],
    requirements: [
      { label: "Define a function", pattern: "\\bdef\\s+add\\s*\\(" },
      { label: "Use two parameters", pattern: "\\bdef\\s+add\\s*\\([^,)]+,[^)]+\\)" },
      { label: "Return a value", pattern: "\\breturn\\b" },
      { label: "Call the function", pattern: "\\badd\\s*\\(" },
    ],
    solution: `def add(a, b):\n    return a + b\n\nprint(add(7, 5))`,
  },
  {
    id: "python-palindrome",
    title: "Palindrome Checker",
    topic: "Strings",
    difficulty: "Medium",
    prompt:
      "Read text and print whether it reads the same forward and backward.",
    hints: [
      "Use input() to read the text.",
      "String slicing [::-1] creates a reversed copy.",
      "Compare the original text with the reversed text.",
    ],
    requirements: [
      { label: "Read text", pattern: "\\binput\\s*\\(" },
      { label: "Reverse with slicing", pattern: "\\[\\s*:\\s*:\\s*-?1\\s*\\]" },
      { label: "Compare values", pattern: "==" },
      { label: "Print a result", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `text = input("Enter text: ").lower()\nif text == text[::-1]:\n    print("Palindrome")\nelse:\n    print("Not a palindrome")`,
  },
  {
    id: "python-fibonacci",
    title: "Fibonacci Terms",
    topic: "Loops",
    difficulty: "Hard",
    prompt:
      "Read a count and print that many Fibonacci terms starting with 0 and 1.",
    hints: [
      "Start with first = 0 and second = 1.",
      "Print the first term before updating the variables.",
      "The next term is first + second.",
    ],
    requirements: [
      { label: "Read integer input", pattern: "int\\s*\\(\\s*input" },
      { label: "Use a loop", pattern: "\\bfor\\b|\\bwhile\\b" },
      { label: "Update Fibonacci values", pattern: "first\\s*\\+\\s*second" },
      { label: "Print terms", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `count = int(input("Terms: "))\nfirst, second = 0, 1\nfor _ in range(count):\n    print(first, end=" ")\n    first, second = second, first + second`,
  },
  {
    id: "python-mixed",
    title: "Filter and Sum",
    topic: "Mixed programming",
    difficulty: "Hard",
    prompt:
      "Create a list of numbers, keep only even values, and print their sum.",
    hints: [
      "Use a list comprehension or a for loop.",
      "Use % 2 == 0 to identify even values.",
      "Use sum() or a running total.",
    ],
    requirements: [
      { label: "Create a list", pattern: "\\[[^\\]]+\\]" },
      { label: "Check even values", pattern: "%\\s*2\\s*==\\s*0" },
      { label: "Use a loop or comprehension", pattern: "\\bfor\\b" },
      { label: "Print the sum", pattern: "\\bprint\\s*\\(" },
    ],
    solution: `numbers = [1, 2, 3, 4, 5, 6]\nevens = [number for number in numbers if number % 2 == 0]\nprint(sum(evens))`,
  },
];

const cChallenges: DailyChallenge[] = [
  {
    id: "c-even-odd",
    title: "Even or Odd",
    topic: "Conditional statements",
    difficulty: "Easy",
    prompt:
      "Read one integer and print whether it is even or odd. Use the remainder operator.",
    hints: [
      "Declare an int variable.",
      "Use scanf(\"%d\", &value) to read it.",
      "Use number % 2 == 0 inside if.",
    ],
    requirements: [
      { label: "Declare an integer", pattern: "\\bint\\s+[A-Za-z_]\\w*" },
      { label: "Read integer input", pattern: "scanf\\s*\\(\\s*\"%d\"" },
      { label: "Use an if condition", pattern: "\\bif\\s*\\(" },
      { label: "Use remainder operator", pattern: "%" },
    ],
    solution: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    scanf("%d", &number);\n    if (number % 2 == 0) {\n        printf("Even\\n");\n    } else {\n        printf("Odd\\n");\n    }\n    return 0;\n}`,
  },
  {
    id: "c-sum",
    title: "Sum from One to N",
    topic: "For loops",
    difficulty: "Easy",
    prompt:
      "Read N and calculate the sum of every integer from 1 through N.",
    hints: [
      "Create an integer total initialized to 0.",
      "Use a for loop with a counter.",
      "Add the counter to total each iteration.",
    ],
    requirements: [
      { label: "Read integer input", pattern: "scanf\\s*\\(\\s*\"%d\"" },
      { label: "Use a for loop", pattern: "\\bfor\\s*\\(" },
      { label: "Add to a total", pattern: "\\+=" },
      { label: "Print the sum", pattern: "printf\\s*\\(" },
    ],
    solution: `#include <stdio.h>\n\nint main(void) {\n    int n, total = 0;\n    scanf("%d", &n);\n    for (int i = 1; i <= n; i++) {\n        total += i;\n    }\n    printf("%d\\n", total);\n    return 0;\n}`,
  },
  {
    id: "c-array-max",
    title: "Largest Array Value",
    topic: "Arrays",
    difficulty: "Medium",
    prompt:
      "Create an integer array and print the largest value.",
    hints: [
      "Start with the first array item as the current largest.",
      "Use a for loop to visit every item.",
      "Replace the largest when a bigger item appears.",
    ],
    requirements: [
      { label: "Declare an array", pattern: "\\bint\\s+[A-Za-z_]\\w*\\s*\\[" },
      { label: "Use a loop", pattern: "\\bfor\\s*\\(" },
      { label: "Compare values", pattern: ">" },
      { label: "Print the result", pattern: "printf\\s*\\(" },
    ],
    solution: `#include <stdio.h>\n\nint main(void) {\n    int values[] = {5, 12, 3, 9};\n    int largest = values[0];\n    for (int i = 1; i < 4; i++) {\n        if (values[i] > largest) largest = values[i];\n    }\n    printf("%d\\n", largest);\n    return 0;\n}`,
  },
  {
    id: "c-function",
    title: "Reusable Sum Function",
    topic: "Functions",
    difficulty: "Medium",
    prompt:
      "Define an int function named add that accepts two int values and returns their sum.",
    hints: [
      "The function signature should start with int add(int a, int b).",
      "Use return to send the sum.",
      "Call add() from main.",
    ],
    requirements: [
      { label: "Define add function", pattern: "\\bint\\s+add\\s*\\(" },
      { label: "Use two parameters", pattern: "\\bint\\s+add\\s*\\([^,)]+,[^)]+\\)" },
      { label: "Return a value", pattern: "\\breturn\\b" },
      { label: "Call the function", pattern: "\\badd\\s*\\(" },
    ],
    solution: `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    printf("%d\\n", add(7, 5));\n    return 0;\n}`,
  },
  {
    id: "c-palindrome",
    title: "Palindrome Checker",
    topic: "Strings",
    difficulty: "Medium",
    prompt:
      "Read a word and print whether it reads the same forward and backward.",
    hints: [
      "Use a char array and scanf(\"%99s\", text).",
      "Use strlen() to find the last index.",
      "Compare characters from both ends.",
    ],
    requirements: [
      { label: "Declare a string", pattern: "\\bchar\\s+[A-Za-z_]\\w*\\s*\\[" },
      { label: "Use string length", pattern: "\\bstrlen\\s*\\(" },
      { label: "Use a loop", pattern: "\\bwhile\\s*\\(|\\bfor\\s*\\(" },
      { label: "Compare characters", pattern: "!=" },
    ],
    solution: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char text[100];\n    scanf("%99s", text);\n    int left = 0;\n    int right = (int)strlen(text) - 1;\n    while (left < right) {\n        if (text[left] != text[right]) {\n            printf("Not a palindrome\\n");\n            return 0;\n        }\n        left++;\n        right--;\n    }\n    printf("Palindrome\\n");\n    return 0;\n}`,
  },
  {
    id: "c-fibonacci",
    title: "Fibonacci Terms",
    topic: "Loops",
    difficulty: "Hard",
    prompt:
      "Read a count and print that many Fibonacci terms starting with 0 and 1.",
    hints: [
      "Start with first = 0 and second = 1.",
      "Use a for loop.",
      "Calculate next = first + second.",
    ],
    requirements: [
      { label: "Read integer input", pattern: "scanf\\s*\\(\\s*\"%d\"" },
      { label: "Use a for loop", pattern: "\\bfor\\s*\\(" },
      { label: "Calculate next term", pattern: "first\\s*\\+\\s*second" },
      { label: "Print terms", pattern: "printf\\s*\\(" },
    ],
    solution: `#include <stdio.h>\n\nint main(void) {\n    int count, first = 0, second = 1;\n    scanf("%d", &count);\n    for (int i = 0; i < count; i++) {\n        printf("%d \", first);\n        int next = first + second;\n        first = second;\n        second = next;\n    }\n    return 0;\n}`,
  },
  {
    id: "c-mixed",
    title: "Filter and Sum",
    topic: "Mixed programming",
    difficulty: "Hard",
    prompt:
      "Create an integer array, add only the even values, and print the sum.",
    hints: [
      "Use an array and a running total.",
      "Use a for loop to visit each item.",
      "Use value % 2 == 0 to identify even values.",
    ],
    requirements: [
      { label: "Declare an array", pattern: "\\bint\\s+[A-Za-z_]\\w*\\s*\\[" },
      { label: "Use a loop", pattern: "\\bfor\\s*\\(" },
      { label: "Check even values", pattern: "%\\s*2\\s*==\\s*0" },
      { label: "Print the sum", pattern: "printf\\s*\\(" },
    ],
    solution: `#include <stdio.h>\n\nint main(void) {\n    int values[] = {1, 2, 3, 4, 5, 6};\n    int sum = 0;\n    for (int i = 0; i < 6; i++) {\n        if (values[i] % 2 == 0) sum += values[i];\n    }\n    printf("%d\\n", sum);\n    return 0;\n}`,
  },
];

export const dailyChallenges: Record<LearningLanguage, DailyChallenge[]> = {
  c: cChallenges,
  python: pythonChallenges,
};

export function getDailyChallenge(
  language: LearningLanguage,
  date = new Date(),
) {
  const challenges = dailyChallenges[language];
  const dayNumber = Math.floor(
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) /
      86_400_000,
  );
  return challenges[dayNumber % challenges.length];
}
