type Language = "python" | "c";

export type Topic =
  | "arithmetic"
  | "even-odd"
  | "prime"
  | "factorial"
  | "fibonacci"
  | "palindrome"
  | "armstrong"
  | "reverse"
  | "largest"
  | "loops"
  | "arrays"
  | "strings"
  | "functions"
  | "recursion"
  | "search"
  | "sort"
  | "search-and-sort";

export type RuleIntent =
  | "generate"
  | "explain"
  | "syntax"
  | "debug";

export type RuleQuestionAnalysis = {
  intent: RuleIntent;
  topic: Topic | null;
  supported: boolean;
  message: string;
  hint: string;
};

export type RuleGeneration = {
  code: string;
  explanation: string;
  learningNotes: string[];
  topic: Topic;
};

export type RuleExplanation = {
  whatItDoes: string;
  whyUsed: string;
  howItWorks: string;
  beginnerExplanation: string;
};

export type DebugFinding = {
  category: string;
  location: string;
  explanation: string;
  correction: string;
};

export type RuleDebugResult = {
  correctedCode: string;
  identifiedError: string;
  explanation: string;
  suggestions: string[];
  findings: DebugFinding[];
  detectable: boolean;
};

type Template = {
  python: string;
  c: string;
  explanation: string;
  notes: string[];
};

const templates: Record<Topic, Template> = {
  arithmetic: {
    python: `number1 = 12\nnumber2 = 5\nprint("Sum:", number1 + number2)\nprint("Difference:", number1 - number2)\nprint("Product:", number1 * number2)\nprint("Quotient:", number1 / number2)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int a = 12;\n    int b = 5;\n    printf("Sum: %d\\n", a + b);\n    printf("Difference: %d\\n", a - b);\n    printf("Product: %d\\n", a * b);\n    printf("Quotient: %.2f\\n", (float)a / b);\n    return 0;\n}`,
    explanation:
      "This program stores two numbers and applies the four basic arithmetic operators.",
    notes: [
      "The +, -, *, and / symbols are arithmetic operators.",
      "Python automatically chooses a numeric result type for division.",
      "C uses a cast here so integer division does not discard the decimal part.",
    ],
  },
  "even-odd": {
    python: `number = int(input("Enter a number: "))\n\nif number % 2 == 0:\n    print(number, "is even")\nelse:\n    print(number, "is odd")`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf("Enter a number: ");\n    scanf("%d", &number);\n\n    if (number % 2 == 0) {\n        printf("%d is even\\n", number);\n    } else {\n        printf("%d is odd\\n", number);\n    }\n    return 0;\n}`,
    explanation:
      "This program uses the remainder operator to decide whether a number is even or odd.",
    notes: [
      "The % operator returns the remainder after division.",
      "A remainder of 0 means the number is evenly divisible by 2.",
      "The else branch runs when the condition is false.",
    ],
  },
  prime: {
    python: `number = int(input("Enter a number: "))\nis_prime = number >= 2\n\nfor divisor in range(2, int(number ** 0.5) + 1):\n    if number % divisor == 0:\n        is_prime = False\n        break\n\nif is_prime:\n    print(number, "is prime")\nelse:\n    print(number, "is not prime")`,
    c: `#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    int number;\n    int is_prime = 1;\n    printf("Enter a number: ");\n    scanf("%d", &number);\n\n    if (number < 2) {\n        is_prime = 0;\n    }\n    for (int divisor = 2; divisor <= sqrt(number); divisor++) {\n        if (number % divisor == 0) {\n            is_prime = 0;\n            break;\n        }\n    }\n\n    if (is_prime) {\n        printf("%d is prime\\n", number);\n    } else {\n        printf("%d is not prime\\n", number);\n    }\n    return 0;\n}`,
    explanation:
      "This program tests divisors up to the square root and stops as soon as a factor is found.",
    notes: [
      "Numbers less than 2 are not prime.",
      "Checking only up to the square root is enough.",
      "break stops the loop after the first factor is found.",
    ],
  },
  factorial: {
    python: `number = int(input("Enter a non-negative number: "))\nresult = 1\n\nfor current in range(1, number + 1):\n    result *= current\n\nprint("Factorial:", result)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    unsigned long long result = 1;\n    printf("Enter a non-negative number: ");\n    scanf("%d", &number);\n\n    for (int current = 1; current <= number; current++) {\n        result *= current;\n    }\n    printf("Factorial: %llu\\n", result);\n    return 0;\n}`,
    explanation:
      "This program multiplies every integer from 1 through the entered number.",
    notes: [
      "The result starts at 1 because multiplying by 1 does not change it.",
      "The loop includes the entered number.",
      "Factorials grow quickly, so C uses a larger integer type.",
    ],
  },
  fibonacci: {
    python: `terms = int(input("How many terms? "))\nfirst = 0\nsecond = 1\n\nfor _ in range(terms):\n    print(first, end=" \")\n    first, second = second, first + second`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int terms;\n    int first = 0;\n    int second = 1;\n    printf("How many terms? ");\n    scanf("%d", &terms);\n\n    for (int index = 0; index < terms; index++) {\n        printf("%d \", first);\n        int next = first + second;\n        first = second;\n        second = next;\n    }\n    return 0;\n}`,
    explanation:
      "This program prints Fibonacci terms by adding the two previous terms.",
    notes: [
      "The sequence starts with 0 and 1.",
      "Each next term is the sum of the previous two terms.",
      "The variables move forward after each term.",
    ],
  },
  palindrome: {
    python: `text = input("Enter text: ").lower()\nreversed_text = text[::-1]\n\nif text == reversed_text:\n    print("It is a palindrome")\nelse:\n    print("It is not a palindrome")`,
    c: `#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    char text[100];\n    printf("Enter text: ");\n    scanf("%99s\", text);\n\n    int left = 0;\n    int right = (int)strlen(text) - 1;\n    while (left < right) {\n        if (tolower((unsigned char)text[left]) != tolower((unsigned char)text[right])) {\n            printf("It is not a palindrome\\n\");\n            return 0;\n        }\n        left++;\n        right--;\n    }\n    printf("It is a palindrome\\n\");\n    return 0;\n}`,
    explanation:
      "This program compares a text value with its reversed form.",
    notes: [
      "A palindrome reads the same forward and backward.",
      "Python uses slicing to reverse the string.",
      "C compares characters from both ends toward the middle.",
    ],
  },
  armstrong: {
    python: `number = int(input("Enter a number: "))\ndigits = str(number)\ntotal = sum(int(digit) ** len(digits) for digit in digits)\n\nif total == number:\n    print(number, "is an Armstrong number")\nelse:\n    print(number, "is not an Armstrong number")`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf("Enter a number: ");\n    scanf("%d\", &number);\n\n    int original = number;\n    int digits = 0;\n    int temporary = number;\n    while (temporary > 0) {\n        digits++;\n        temporary /= 10;\n    }\n\n    int total = 0;\n    temporary = number;\n    while (temporary > 0) {\n        int digit = temporary % 10;\n        int power = 1;\n        for (int i = 0; i < digits; i++) power *= digit;\n        total += power;\n        temporary /= 10;\n    }\n\n    if (total == original) {\n        printf("%d is an Armstrong number\\n", number);\n    } else {\n        printf("%d is not an Armstrong number\\n", number);\n    }\n    return 0;\n}`,
    explanation:
      "This program raises each digit to the number of digits and compares the sum with the original.",
    notes: [
      "An Armstrong number equals the sum of its digits raised to the digit count.",
      "The code counts digits before calculating powers.",
      "The original value is saved before it is changed.",
    ],
  },
  reverse: {
    python: `number = int(input("Enter a number: "))\nreversed_number = 0\n\nwhile number > 0:\n    digit = number % 10\n    reversed_number = reversed_number * 10 + digit\n    number //= 10\n\nprint("Reversed number:", reversed_number)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int number;\n    int reversed = 0;\n    printf("Enter a number: ");\n    scanf("%d\", &number);\n\n    while (number > 0) {\n        reversed = reversed * 10 + number % 10;\n        number /= 10;\n    }\n    printf("Reversed number: %d\\n", reversed);\n    return 0;\n}`,
    explanation:
      "This program removes the last digit repeatedly and places it at the front of the reversed number.",
    notes: [
      "% 10 extracts the last digit.",
      "Multiplying by 10 makes room for the next digit.",
      "Dividing by 10 removes the processed digit.",
    ],
  },
  largest: {
    python: `a = int(input("Enter first number: "))\nb = int(input("Enter second number: "))\nc = int(input("Enter third number: "))\nlargest = max(a, b, c)\nprint("Largest:", largest)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int a, b, c;\n    printf("Enter three numbers: ");\n    scanf("%d %d %d\", &a, &b, &c);\n\n    int largest = a;\n    if (b > largest) largest = b;\n    if (c > largest) largest = c;\n    printf("Largest: %d\\n", largest);\n    return 0;\n}`,
    explanation:
      "This program compares three values and keeps the largest one.",
    notes: [
      "Python's max() compares all three values.",
      "C starts with the first value as the current largest.",
      "Each later value replaces it only when it is bigger.",
    ],
  },
  loops: {
    python: `for number in range(1, 6):\n    print("Current number:", number)\n\ncount = 1\nwhile count <= 3:\n    print("While count:", count)\n    count += 1`,
    c: `#include <stdio.h>\n\nint main(void) {\n    for (int number = 1; number <= 5; number++) {\n        printf("Current number: %d\\n", number);\n    }\n\n    int count = 1;\n    while (count <= 3) {\n        printf("While count: %d\\n", count);\n        count++;\n    }\n    return 0;\n}`,
    explanation:
      "This program demonstrates a for loop and a while loop with counters.",
    notes: [
      "A for loop is useful when the number of repetitions is known.",
      "A while loop repeats while its condition remains true.",
      "Counters must change or the loop can repeat forever.",
    ],
  },
  arrays: {
    python: `numbers = [10, 20, 30, 40]\nfor index, value in enumerate(numbers):\n    print(index, value)\nprint("Sum:", sum(numbers))`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {10, 20, 30, 40};\n    int length = 4;\n    int sum = 0;\n\n    for (int index = 0; index < length; index++) {\n        printf("%d: %d\\n", index, numbers[index]);\n        sum += numbers[index];\n    }\n    printf("Sum: %d\\n", sum);\n    return 0;\n}`,
    explanation:
      "This program stores multiple values in an array and visits each element.",
    notes: [
      "Array indexes start at 0.",
      "The loop uses the index to access each element.",
      "The sum accumulates each element one at a time.",
    ],
  },
  strings: {
    python: `text = input("Enter text: ")\nprint("Length:", len(text))\nprint("Uppercase:", text.upper())\nprint("First character:", text[0])`,
    c: `#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    char text[100];\n    printf("Enter text: ");\n    scanf("%99s\", text);\n\n    printf("Length: %zu\\n", strlen(text));\n    printf("First character: %c\\n", text[0]);\n    printf("Uppercase: \");\n    for (int i = 0; text[i] != '\\0'; i++) {\n        printf("%c\", toupper((unsigned char)text[i]));\n    }\n    printf("\\n\");\n    return 0;\n}`,
    explanation:
      "This program reads text and shows its length, first character, and uppercase form.",
    notes: [
      "Strings are sequences of characters.",
      "The first character is at index 0.",
      "C strings end with a null character.",
    ],
  },
  functions: {
    python: `def add(a, b):\n    return a + b\n\nresult = add(7, 5)\nprint("Result:", result)`,
    c: `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    int result = add(7, 5);\n    printf("Result: %d\\n", result);\n    return 0;\n}`,
    explanation:
      "This program defines a reusable function that returns the sum of two values.",
    notes: [
      "Parameters are values passed into a function.",
      "A return statement sends a result back to the caller.",
      "The function can be reused with different arguments.",
    ],
  },
  recursion: {
    python: `def factorial(number):\n    if number <= 1:\n        return 1\n    return number * factorial(number - 1)\n\nprint("Factorial:", factorial(5))`,
    c: `#include <stdio.h>\n\nunsigned long long factorial(int number) {\n    if (number <= 1) {\n        return 1;\n    }\n    return number * factorial(number - 1);\n}\n\nint main(void) {\n    printf("Factorial: %llu\\n", factorial(5));\n    return 0;\n}`,
    explanation:
      "This recursive function solves a smaller version of the problem until it reaches a base case.",
    notes: [
      "Recursion means a function calls itself.",
      "The base case stops the recursion.",
      "Each call works with a smaller input.",
    ],
  },
  search: {
    python: `numbers = [4, 8, 15, 16, 23]\ntarget = 16\n\nfor index, value in enumerate(numbers):\n    if value == target:\n        print("Found at index", index)\n        break\nelse:\n    print("Not found")`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {4, 8, 15, 16, 23};\n    int length = 5;\n    int target = 16;\n\n    for (int index = 0; index < length; index++) {\n        if (numbers[index] == target) {\n            printf("Found at index %d\\n", index);\n            return 0;\n        }\n    }\n    printf("Not found\\n\");\n    return 0;\n}`,
    explanation:
      "This program performs a linear search by checking every array element.",
    notes: [
      "Linear search checks elements in order.",
      "break stops the search after finding the target.",
      "The index tells where the target was found.",
    ],
  },
  sort: {
    python: `numbers = [5, 1, 4, 2, 8]\n\nfor end in range(len(numbers) - 1, 0, -1):\n    for index in range(end):\n        if numbers[index] > numbers[index + 1]:\n            numbers[index], numbers[index + 1] = numbers[index + 1], numbers[index]\n\nprint("Sorted:", numbers)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {5, 1, 4, 2, 8};\n    int length = 5;\n\n    for (int end = length - 1; end > 0; end--) {\n        for (int index = 0; index < end; index++) {\n            if (numbers[index] > numbers[index + 1]) {\n                int temporary = numbers[index];\n                numbers[index] = numbers[index + 1];\n                numbers[index + 1] = temporary;\n            }\n        }\n    }\n\n    for (int index = 0; index < length; index++) {\n        printf("%d \", numbers[index]);\n    }\n    return 0;\n}`,
    explanation:
      "This program uses bubble sort to repeatedly swap neighboring out-of-order values.",
    notes: [
      "Bubble sort compares neighboring values.",
      "A temporary variable swaps two values safely.",
      "The largest remaining value moves to the end each pass.",
    ],
  },
  "search-and-sort": {
    python: `numbers = [5, 1, 4, 2, 8]\nnumbers.sort()\ntarget = 4\n\nif target in numbers:\n    print("Found", target, "at index", numbers.index(target))\nelse:\n    print("Not found")\nprint("Sorted:", numbers)`,
    c: `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {5, 1, 4, 2, 8};\n    int length = 5;\n    int target = 4;\n\n    for (int end = length - 1; end > 0; end--) {\n        for (int i = 0; i < end; i++) {\n            if (numbers[i] > numbers[i + 1]) {\n                int temporary = numbers[i];\n                numbers[i] = numbers[i + 1];\n                numbers[i + 1] = temporary;\n            }\n        }\n    }\n\n    for (int i = 0; i < length; i++) {\n        if (numbers[i] == target) {\n            printf("Found %d at index %d\\n", target, i);\n            return 0;\n        }\n    }\n    printf("Not found\\n\");\n    return 0;\n}`,
    explanation:
      "This program sorts an array first, then searches the sorted values.",
    notes: [
      "Sorting arranges values in increasing order.",
      "Searching checks sorted values for the target.",
      "The printed index is the target's position after sorting.",
    ],
  },
};

export function detectTopic(prompt: string): Topic | null {
  const normalized = prompt.toLowerCase().replace(/[^a-z0-9\s]/g, " ");
  const has = (pattern: RegExp) => pattern.test(normalized);

  if (has(/\b(searching|search)\b/) && has(/\b(sorting|sort)\b/)) {
    return "search-and-sort";
  }
  if (has(/\b(palindrome|palindromic)\b/)) return "palindrome";
  if (has(/\b(armstrong|narcissistic)\b/)) return "armstrong";
  if (has(/\b(fibonacci|fibonnaci)\b/)) return "fibonacci";
  if (has(/\b(factorial|factorials)\b/)) return "factorial";
  if (has(/\b(prime|primality)\b/)) return "prime";
  if (has(/\b(even|odd|parity)\b/)) return "even-odd";
  if (has(/\b(reverse|reversal|reversed)\b/)) return "reverse";
  if (has(/\b(largest|maximum|max)\b/) && has(/\b(three|3)\b/)) {
    return "largest";
  }
  if (has(/\b(recursive|recursion)\b/)) return "recursion";
  if (has(/\b(searching|search|find)\b/)) return "search";
  if (has(/\b(sorting|sort|bubble)\b/)) return "sort";
  if (has(/\b(array|arrays|list)\b/)) return "arrays";
  if (has(/\b(string|text|character)\b/)) return "strings";
  if (has(/\b(function|method|procedure)\b/)) return "functions";
  if (has(/\b(loop|loops|for loop|while loop|iteration)\b/)) return "loops";
  if (
    has(/\b(arithmetic|addition|subtract|multiply|division|sum|product)\b/)
  ) {
    return "arithmetic";
  }
  if (has(/\b(add|plus|calculate|calculator)\b/)) return "arithmetic";

  return null;
}

export function detectIntent(prompt: string): RuleIntent {
  const normalized = prompt.toLowerCase();

  if (
    /\b(debug|fix|error|mistake|broken|semicolon|colon|indentation|parenthesis|bracket)\b/.test(
      normalized,
    )
  ) {
    return "debug";
  }

  if (
    /\b(explain|what does|how does|why is|why does|line by line)\b/.test(
      normalized,
    )
  ) {
    return "explain";
  }

  if (
    /\b(syntax|how to write|structure|declaration|format)\b/.test(
      normalized,
    )
  ) {
    return "syntax";
  }

  return "generate";
}

const topicHints: Record<Topic, string> = {
  arithmetic: "Look for the four basic operators: +, -, *, and /.",
  "even-odd": "Use the remainder operator % and compare it with zero.",
  prime: "Check divisors from 2 to the square root of the number.",
  factorial: "Multiply each integer from 1 through the entered number.",
  fibonacci: "Start with 0 and 1, then add the previous two terms.",
  palindrome: "Compare the text with its reversed form.",
  armstrong: "Count digits, raise each digit to that count, and add the powers.",
  reverse: "Extract the last digit with % 10 and rebuild the number.",
  largest: "Keep the first value as current largest and replace it when a bigger value appears.",
  loops: "Choose for when the repetition count is known and while when a condition controls it.",
  arrays: "Use indexes starting at 0 to visit array elements.",
  strings: "Use character indexes or language string functions to inspect text.",
  functions: "Define parameters, a return value, and call the function with arguments.",
  recursion: "Define a base case first, then call the function with a smaller input.",
  search: "Check elements in order and stop when the target is found.",
  sort: "Compare neighboring values and swap them when they are out of order.",
  "search-and-sort": "Sort the values first, then search the sorted collection.",
};

export function analyzeRuleQuestion(prompt: string): RuleQuestionAnalysis {
  const intent = detectIntent(prompt);
  const topic = detectTopic(prompt);

  if (!topic) {
    return {
      intent,
      topic: null,
      supported: false,
      message:
        "This question is not currently supported by the local rule engine. Try a supported C or Python topic such as arithmetic, loops, arrays, strings, functions, recursion, searching, or sorting.",
      hint:
        "Use a topic keyword from the supported lesson roadmap.",
    };
  }

  const intentMessage =
    intent === "debug"
      ? "The question looks like a debugging request."
      : intent === "explain"
        ? "The question looks like a line or concept explanation request."
        : intent === "syntax"
          ? "The question looks like a syntax request."
          : "The question looks like a code-generation request.";

  return {
    intent,
    topic,
    supported: true,
    message: `${intentMessage} The detected topic is ${topic}.`,
    hint: topicHints[topic],
  };
}

export function generateRuleProgram(
  prompt: string,
  language: Language,
): RuleGeneration {
  const topic = detectTopic(prompt);

  if (!topic) {
    throw new Error(
      "This topic is not currently supported. Try arithmetic, even/odd, prime, factorial, Fibonacci, palindrome, Armstrong, reverse, largest of three, loops, arrays, strings, functions, recursion, searching, or sorting.",
    );
  }

  const template = templates[topic];
  return {
    code: template[language],
    explanation: template.explanation,
    learningNotes: template.notes,
    topic,
  };
}

function compactLine(line: string) {
  return line.trim();
}

function explainGenericLine(line: string, language: Language): RuleExplanation {
  const trimmed = compactLine(line);

  if (!trimmed) {
    return {
      whatItDoes: "This is a blank line.",
      whyUsed: "Blank lines make code easier to read.",
      howItWorks: "The language skips this empty line.",
      beginnerExplanation:
        "This line is just spacing. It does not change what the program does.",
    };
  }

  if (language === "c" && trimmed.startsWith("#include")) {
    return {
      whatItDoes: "This line includes a C library header.",
      whyUsed: "The header provides declarations for functions used by the program.",
      howItWorks:
        "The preprocessor inserts the header's declarations before compilation.",
      beginnerExplanation:
        "This line gives the program access to library tools such as input and output.",
    };
  }

  if (
    trimmed.startsWith("#") ||
    trimmed.startsWith("//") ||
    (language === "python" && trimmed.startsWith("#"))
  ) {
    return {
      whatItDoes: "This line is a comment.",
      whyUsed: "Comments explain code for people.",
      howItWorks: "The language ignores comments when running the program.",
      beginnerExplanation:
        "A comment is a note for programmers. It does not produce an output.",
    };
  }

  if (
    (language === "python" && /^(print|input)\s*\(/.test(trimmed)) ||
    (language === "c" && /^(printf|scanf)\s*\(/.test(trimmed))
  ) {
    const isInput =
      /^(input|scanf)\s*\(/.test(trimmed);
    return {
      whatItDoes: isInput
        ? "This line reads input from the user."
        : "This line displays output.",
      whyUsed: isInput
        ? "Programs need a way to receive data."
        : "Output lets the learner see the program's result.",
      howItWorks: isInput
        ? "The input is read and stored in the requested variable."
        : "The text and values are sent to the console.",
      beginnerExplanation: isInput
        ? "This line pauses for user input and saves that input."
        : "This line prints information on the screen.",
    };
  }

  if (
    (language === "python" && /^(def\s+\w+)/.test(trimmed)) ||
    (language === "c" && /\b\w+\s*\([^;]*\)\s*\{/.test(trimmed))
  ) {
    return {
      whatItDoes: "This line declares a function.",
      whyUsed: "Functions group reusable instructions.",
      howItWorks:
        "The function name, parameters, and return type define how the function can be called.",
      beginnerExplanation:
        "This creates a reusable block of code that can run when called.",
    };
  }

  if (/^return\b/.test(trimmed)) {
    return {
      whatItDoes: "This line sends a value back from a function.",
      whyUsed: "A caller needs the result of a computation.",
      howItWorks:
        "The expression is evaluated and the function stops at this point.",
      beginnerExplanation:
        "The function gives a result back to the code that called it.",
    };
  }

  if (/^(break|continue)\b/.test(trimmed)) {
    const isBreak = trimmed.startsWith("break");
    return {
      whatItDoes: isBreak
        ? "This line exits the current loop."
        : "This line skips to the next loop iteration.",
      whyUsed: isBreak
        ? "It stops repeating when the goal is reached."
        : "It skips work that is not needed for this iteration.",
      howItWorks: isBreak
        ? "Control jumps after the loop."
        : "Control jumps to the loop's next iteration.",
      beginnerExplanation: isBreak
        ? "The loop stops immediately."
        : "The current iteration is skipped and the loop continues.",
    };
  }

  if (
    (language === "python" &&
      /^(for|while|if|elif|else)\b/.test(trimmed)) ||
    (language === "c" &&
      /^(for|while|if|else)\s*\(/.test(trimmed))
  ) {
    const kind = trimmed.startsWith("for")
      ? "loop"
      : trimmed.startsWith("while")
        ? "loop"
        : "condition";
    return {
      whatItDoes:
        kind === "loop"
          ? "This line starts a loop."
          : "This line starts a condition.",
      whyUsed:
        kind === "loop"
          ? "Loops repeat instructions."
          : "Conditions choose which instructions run.",
      howItWorks:
        kind === "loop"
          ? "The loop checks its rule and repeats while it applies."
          : "The body runs only when the condition is true.",
      beginnerExplanation:
        kind === "loop"
          ? "This line tells the program to repeat a block of code."
          : "This line asks a yes-or-no question about the data.",
    };
  }

  if (
    (language === "python" && /^[A-Za-z_]\w*\s*=/.test(trimmed)) ||
    (language === "c" &&
      /^(int|float|double|char|long|unsigned|auto|const)\b/.test(trimmed))
  ) {
    return {
      whatItDoes: "This line creates or updates a variable.",
      whyUsed: "Variables store values for later use.",
      howItWorks:
        "The value on the right is calculated and saved under the name on the left.",
      beginnerExplanation:
        "This line gives a name to a value so the program can reuse it.",
    };
  }

  if (/\[[^\]]+\]/.test(trimmed)) {
    return {
      whatItDoes: "This line accesses an array or list element.",
      whyUsed: "Indexed access selects one value from a collection.",
      howItWorks:
        "The expression inside brackets is the position of the requested element.",
      beginnerExplanation:
        "The brackets choose one item from a list or array.",
    };
  }

  if (/[+\-*/%]=?|==|!=|<=|>=/.test(trimmed)) {
    return {
      whatItDoes: "This line uses an operator.",
      whyUsed: "Operators calculate values or compare data.",
      howItWorks:
        "The operator combines the values on either side according to its rule.",
      beginnerExplanation:
        "This line performs a calculation or comparison.",
    };
  }

  return {
    whatItDoes: "This line performs a programming instruction.",
    whyUsed: "It contributes to the program's overall task.",
    howItWorks:
      "The language evaluates the line from left to right using the current values.",
    beginnerExplanation:
      "This instruction changes a value, controls the flow, or prepares the next step.",
  };
}

export function explainRuleLine(
  code: string,
  language: Language,
  lineNumber: number,
  question?: string,
): RuleExplanation {
  const lines = code.split("\n");
  const line = lines[lineNumber - 1] ?? "";
  const explanation = explainGenericLine(line, language);

  if (question?.trim()) {
    return {
      ...explanation,
      beginnerExplanation: `${explanation.beginnerExplanation} Your question "${question.trim()}" relates to this selected line; the rule engine explains the line's syntax rather than executing it.`,
    };
  }

  return explanation;
}

function findPythonIssue(code: string): DebugFinding | null {
  const lines = code.split("\n");

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const trimmed = line.trim();

    if (
      /^(if|elif|for|while|def|class)\b/.test(trimmed) &&
      !trimmed.endsWith(":") &&
      !trimmed.includes("#")
    ) {
      return {
        category: "Missing colon",
        location: `Line ${index + 1}`,
        explanation:
          "Python control statements and function declarations must end with a colon.",
        correction: "Add a colon at the end of the statement.",
      };
    }

    if (
      index > 0 &&
      lines[index - 1].trim().endsWith(":") &&
      trimmed &&
      !line.startsWith(" ") &&
      !line.startsWith("\t")
    ) {
      return {
        category: "Incorrect indentation",
        location: `Line ${index + 1}`,
        explanation:
          "The statement belongs to a block that must be indented.",
        correction: "Indent the statement by four spaces.",
      };
    }

    if (/^(print|input|range|len|int|str|float)\s*\(/.test(trimmed)) {
      const open = (trimmed.match(/\(/g) ?? []).length;
      const close = (trimmed.match(/\)/g) ?? []).length;
      if (open > close) {
        return {
          category: "Missing parenthesis",
          location: `Line ${index + 1}`,
          explanation:
            "The function call has more opening parentheses than closing parentheses.",
          correction: "Add the missing closing parenthesis.",
        };
      }
    }
  }

  const bracketIssue = findBracketIssue(code);
  if (bracketIssue) {
    return {
      category: "Unmatched brackets",
      location: `Line ${bracketIssue.line}`,
      explanation: "The code contains unmatched opening or closing brackets.",
      correction: bracketIssue.correction,
    };
  }

  const assignments = new Set<string>();
  const usage = new Map<string, number>();
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const assignment = line.match(/^\s*([A-Za-z_]\w*)\s*=/)?.[1];
    if (assignment) assignments.add(assignment);
    const printCall = line.match(/(?:print|input)\s*\(\s*([A-Za-z_]\w*)/);
    if (printCall) usage.set(printCall[1], index + 1);
  }
  const undeclared = [...usage.entries()].find(
    ([name]) => !assignments.has(name),
  );
  if (undeclared) {
    return {
      category: "Undeclared variable",
      location: `Line ${undeclared[1]}`,
      explanation: `The variable "${undeclared[0]}" is used before it is assigned.`,
      correction: `Declare and assign "${undeclared[0]}" before using it.`,
    };
  }

  return null;
}

function findCIssue(code: string): DebugFinding | null {
  const lines = code.split("\n");

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || trimmed === "{" || trimmed === "}") {
      continue;
    }

    if (
      /^(if|for|while)\s*\(/.test(trimmed) &&
      !trimmed.includes(")")
    ) {
      return {
        category: "Missing parenthesis",
        location: `Line ${index + 1}`,
        explanation:
          "A control statement is missing its closing parenthesis.",
        correction: "Add the closing parenthesis before the opening brace.",
      };
    }

    const control = /^(if|for|while|else)\b/.test(trimmed);
    const endsBlock = trimmed.endsWith("{") || trimmed.endsWith("}");
    if (!control && !endsBlock && !trimmed.endsWith(";")) {
      return {
        category: "Missing semicolon",
        location: `Line ${index + 1}`,
        explanation:
          "C statements must normally end with a semicolon.",
        correction: "Add a semicolon at the end of the statement.",
      };
    }
  }

  const bracketIssue = findBracketIssue(code);
  if (bracketIssue) {
    return {
      category: "Unmatched brackets",
      location: `Line ${bracketIssue.line}`,
      explanation: "The code contains unmatched opening or closing brackets.",
      correction: bracketIssue.correction,
    };
  }

  const declared = new Set<string>();
  const used = new Map<string, number>();
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const declaration = line.match(
      /\b(?:int|float|double|char|long|unsigned)\s+([A-Za-z_]\w*)/,
    );
    if (declaration) declared.add(declaration[1]);
    const scanf = line.match(/scanf\s*\([^,]+,\s*&([A-Za-z_]\w*)/);
    if (scanf) used.set(scanf[1], index + 1);
  }
  const undeclared = [...used.entries()].find(
    ([name]) => !declared.has(name),
  );
  if (undeclared) {
    return {
      category: "Undeclared variable",
      location: `Line ${undeclared[1]}`,
      explanation: `The variable "${undeclared[0]}" is used without a declaration.`,
      correction: `Declare "${undeclared[0]}" before using it.`,
    };
  }

  return null;
}

function findBracketIssue(code: string): {
  line: number;
  correction: string;
} | null {
  const pairs: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: Array<{ char: string; line: number }> = [];
  const lines = code.split("\n");

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex++) {
    const line = lines[lineIndex];
    for (const char of line) {
      if (["(", "[", "{"].includes(char)) {
        stack.push({ char, line: lineIndex + 1 });
      } else if (pairs[char]) {
        const top = stack.pop();
        if (!top || top.char !== pairs[char]) {
          return {
            line: lineIndex + 1,
            correction: "Remove the extra closing bracket or add its opening pair.",
          };
        }
      }
    }
  }

  const open = stack.at(-1);
  if (open) {
    return {
      line: open.line,
      correction: `Add the matching closing bracket for "${open.char}".`,
    };
  }
  return null;
}

function applyPythonFix(code: string, finding: DebugFinding): string {
  const lines = code.split("\n");
  if (finding.category === "Missing colon") {
    const index = Number(finding.location.match(/\d+/)?.[0]) - 1;
    if (index >= 0) lines[index] = `${lines[index].trimEnd()}:`;
  } else if (finding.category === "Incorrect indentation") {
    const index = Number(finding.location.match(/\d+/)?.[0]) - 1;
    if (index >= 0) lines[index] = `    ${lines[index].trimStart()}`;
  } else if (finding.category === "Missing parenthesis") {
    const index = Number(finding.location.match(/\d+/)?.[0]) - 1;
    if (index >= 0) lines[index] = `${lines[index].trimEnd()})`;
  } else if (finding.category === "Unmatched brackets") {
    return fixUnmatchedBrackets(code);
  }
  return lines.join("\n");
}

function applyCFix(code: string, finding: DebugFinding): string {
  const lines = code.split("\n");
  if (finding.category === "Missing semicolon") {
    const index = Number(finding.location.match(/\d+/)?.[0]) - 1;
    if (index >= 0) lines[index] = `${lines[index].trimEnd()};`;
  } else if (finding.category === "Missing parenthesis") {
    const index = Number(finding.location.match(/\d+/)?.[0]) - 1;
    if (index >= 0) {
      const braceIndex = lines[index].indexOf("{");
      if (braceIndex >= 0) {
        lines[index] =
          `${lines[index].slice(0, braceIndex).trimEnd()}) ` +
          lines[index].slice(braceIndex);
      } else {
        lines[index] = `${lines[index].trimEnd()})`;
      }
    }
  } else if (finding.category === "Unmatched brackets") {
    return fixUnmatchedBrackets(code);
  }
  return lines.join("\n");
}

function fixUnmatchedBrackets(code: string): string {
  const pairs: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const closing: Record<string, string> = { ")": "(", "]": "[", "}": "{" };
  const stack: string[] = [];

  for (const char of code) {
    if (pairs[char]) {
      stack.push(char);
    } else if (closing[char]) {
      if (stack.at(-1) === closing[char]) {
        stack.pop();
      } else {
        return code.replace(new RegExp(`\\${char}(?!.*\\${char})`), "");
      }
    }
  }

  return code + stack.reverse().map((char) => pairs[char]).join("");
}

export function debugRuleCode(
  code: string,
  language: Language,
  errorDescription: string,
): RuleDebugResult {
  const finding =
    language === "python" ? findPythonIssue(code) : findCIssue(code);

  if (!finding) {
    return {
      correctedCode: code,
      identifiedError:
        "No error was detected by the rule-based engine.",
      explanation: `The supplied description (${errorDescription.trim()}) could not be matched to a supported syntax rule. Review the code manually or provide a more specific error description.`,
      suggestions: [
        "Check the exact error message and line number.",
        "Review variable names and declarations.",
        "Compare the code with a supported template.",
      ],
      findings: [],
      detectable: false,
    };
  }

  const correctedCode =
    language === "python"
      ? applyPythonFix(code, finding)
      : applyCFix(code, finding);

  return {
    correctedCode,
    identifiedError: `${finding.category} at ${finding.location}`,
    explanation: finding.explanation,
    suggestions: [finding.correction],
    findings: [finding],
    detectable: true,
  };
}
