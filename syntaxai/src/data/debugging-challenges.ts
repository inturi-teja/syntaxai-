import type { LearningLanguage } from "./learning-paths.ts";

export type DebuggingChallenge = {
  id: string;
  language: LearningLanguage;
  title: string;
  category: string;
  brokenCode: string;
  hint: string;
  solution: string;
  explanation: string;
};

export const debuggingChallenges: DebuggingChallenge[] = [
  {
    id: "python-missing-colon",
    language: "python",
    title: "Missing condition colon",
    category: "Missing colon",
    brokenCode: `score = 75\nif score >= 50\n    print("Pass")`,
    hint: "Python control statements end with a colon.",
    solution: `score = 75\nif score >= 50:\n    print("Pass")`,
    explanation:
      "The if statement needs a colon before its indented body.",
  },
  {
    id: "python-indentation",
    language: "python",
    title: "Incorrect indentation",
    category: "Incorrect indentation",
    brokenCode: `number = 8\nif number % 2 == 0:\nprint("Even")`,
    hint: "The statement inside the if block must be indented.",
    solution: `number = 8\nif number % 2 == 0:\n    print("Even")`,
    explanation:
      "Python uses indentation to decide which statements belong to a block.",
  },
  {
    id: "python-brackets",
    language: "python",
    title: "Unmatched brackets",
    category: "Unmatched brackets",
    brokenCode: `numbers = [1, 2, 3\nprint(numbers`,
    hint: "The list and print call each need a closing bracket or parenthesis.",
    solution: `numbers = [1, 2, 3]\nprint(numbers)`,
    explanation:
      "Opening brackets and parentheses must have matching closing pairs.",
  },
  {
    id: "c-missing-semicolon",
    language: "c",
    title: "Missing statement semicolon",
    category: "Missing semicolon",
    brokenCode: `#include <stdio.h>\n\nint main(void) {\n    int score = 75\n    printf("%d\\n", score);\n    return 0;\n}`,
    hint: "A C statement normally ends with a semicolon.",
    solution: `#include <stdio.h>\n\nint main(void) {\n    int score = 75;\n    printf("%d\\n", score);\n    return 0;\n}`,
    explanation:
      "The declaration statement is missing the semicolon that terminates it.",
  },
  {
    id: "c-missing-parenthesis",
    language: "c",
    title: "Missing condition parenthesis",
    category: "Missing parenthesis",
    brokenCode: `#include <stdio.h>\n\nint main(void) {\n    int number = 8;\n    if (number % 2 == 0 {\n        printf("Even\\n");\n    }\n    return 0;\n}`,
    hint: "The condition inside if needs a closing parenthesis.",
    solution: `#include <stdio.h>\n\nint main(void) {\n    int number = 8;\n    if (number % 2 == 0) {\n        printf("Even\\n");\n    }\n    return 0;\n}`,
    explanation:
      "The if condition has an opening parenthesis but no matching closing one.",
  },
  {
    id: "c-unmatched-brackets",
    language: "c",
    title: "Unmatched braces",
    category: "Unmatched brackets",
    brokenCode: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello\\n");\n    return 0;\n`,
    hint: "The main function needs a closing brace.",
    solution: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello\\n");\n    return 0;\n}`,
    explanation:
      "Every opening brace in C must have a matching closing brace.",
  },
];

export function getDebuggingChallenges(language: LearningLanguage) {
  return debuggingChallenges.filter(
    (challenge) => challenge.language === language,
  );
}
