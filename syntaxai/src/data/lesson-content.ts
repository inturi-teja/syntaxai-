import {
  getLearningPath,
  type LearningLanguage,
} from "./learning-paths.ts";

export type LessonExample = {
  title: string;
  code: string;
};

export type PracticeQuestion = {
  difficulty: "Easy" | "Medium" | "Hard";
  question: string;
  hint: string;
  solution: string;
};

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number;
};

export type LessonContent = {
  language: LearningLanguage;
  day: number;
  title: string;
  introduction: string;
  explanation: string;
  definitions: Array<{ term: string; meaning: string }>;
  syntax: string;
  examples: LessonExample[];
  commonMistakes: string[];
  practiceQuestions: PracticeQuestion[];
  debugExercise: {
    brokenCode: string;
    hint: string;
    solution: string;
  };
  quiz: QuizQuestion[];
};

function pythonExamples(day: number): string[] {
  switch (day) {
    case 1:
      return [
        `print("Hello, Python!")`,
        `name = "SyntaxAI"\nprint("Welcome to", name)`,
        `def welcome():\n    print("Python is ready")\n\nwelcome()`,
      ];
    case 2:
      return [
        `name = "Mira"\nage = 18\nprint(name, age)`,
        `score = 10\nscore = score + 5\nprint(score)`,
        `first = "Ada"\nsecond = first\nprint(second)`,
      ];
    case 3:
      return [
        `whole = 10\ntext = "ten"\nflag = True\nprint(type(whole), type(text), type(flag))`,
        `decimal = 3.5\nprint(decimal, type(decimal))`,
        `items = [1, 2, 3]\nprint(items, type(items))`,
      ];
    case 4:
      return [
        `name = input("Name: ")\nprint("Hello", name)`,
        `number = int(input("Number: "))\nprint(number * 2)`,
        `print("A", "B", "C", sep="-")`,
      ];
    case 5:
      return [
        `text = "25"\nnumber = int(text)\nprint(number + 5)`,
        `value = 4.8\nprint(int(value), str(value))`,
        `number = float(input("Enter a decimal: "))\nprint(number + 1.5)`,
      ];
    case 6:
      return [
        `a = 12\nb = 5\nprint(a + b, a - b, a * b, a / b)`,
        `number = 17\nprint(number % 2)`,
        `base = 2\npower = 3\nprint(base ** power)`,
      ];
    case 7:
      return [
        `age = 20\nprint(age >= 18)`,
        `score = 80\nprint(score >= 60 and score <= 100)`,
        `is_admin = False\nprint(not is_admin or score == 100)`,
      ];
    case 8:
      return [
        `score = 75\nif score >= 50:\n    print("Pass")\nelse:\n    print("Try again")`,
        `mark = 82\nif mark >= 90:\n    print("A")\nelif mark >= 75:\n    print("B")\nelse:\n    print("C")`,
        `number = 8\nif number % 2 == 0:\n    print("Even")`,
      ];
    case 9:
      return [
        `age = 20\nif age >= 18:\n    if age >= 21:\n        print("Adult")\n    else:\n        print("Young adult")`,
        `number = 15\nif number > 0:\n    if number % 3 == 0:\n        print("Positive multiple of 3")`,
        `x = 4\ny = 6\nif x > 0:\n    if y > x:\n        print("y is larger")`,
      ];
    case 10:
      return [
        `day = 2\nmatch day:\n    case 1:\n        print("Monday")\n    case 2:\n        print("Tuesday")\n    case _:\n        print("Other day")`,
        `command = "start"\nmatch command:\n    case "start":\n        print("Starting")\n    case "stop":\n        print("Stopping")`,
        `value = 7\nmatch value:\n    case 0 | 1:\n        print("Small")\n    case _:\n        print("Other")`,
      ];
    case 11:
      return [
        `for number in range(1, 6):\n    print(number)`,
        `for letter in "PYTHON":\n    print(letter)`,
        `total = 0\nfor number in range(1, 4):\n    total += number\nprint(total)`,
      ];
    case 12:
      return [
        `count = 1\nwhile count <= 3:\n    print(count)\n    count += 1`,
        `number = 5\nwhile number > 0:\n    print(number)\n    number -= 1`,
        `answer = ""\nwhile answer != "yes":\n    answer = input("Type yes: ")`,
      ];
    case 13:
      return [
        `for number in range(1, 6):\n    if number == 3:\n        break\n    print(number)`,
        `for number in range(1, 6):\n    if number % 2 == 0:\n        continue\n    print(number)`,
        `count = 0\nwhile count < 5:\n    count += 1\n    if count == 3:\n        continue\n    print(count)`,
      ];
    case 14:
      return [
        `for row in range(2):\n    for column in range(3):\n        print(row, column)`,
        `for x in range(1, 4):\n    for y in range(1, 4):\n        print(x * y, end=" ")\n    print()`,
        `for outer in range(3):\n    print("Outer", outer)\n    for inner in range(2):\n        print(" Inner", inner)`,
      ];
    case 15:
      return [
        `for row in range(1, 5):\n    print("*" * row)`,
        `for row in range(1, 4):\n    print(" " * (3 - row) + "*" * (2 * row - 1))`,
        `for row in range(1, 5):\n    for column in range(row):\n        print(column + 1, end="")\n    print()`,
      ];
    case 16:
      return [
        `text = "SyntaxAI"\nprint(text.upper(), text.lower())`,
        `word = "python"\nprint(len(word), word[0], word[-1])`,
        `text = "  hello  "\nprint(text.strip())`,
      ];
    case 17:
      return [
        `numbers = [10, 20, 30]\nprint(numbers[0], len(numbers))`,
        `items = ["a", "b"]\nitems.append("c")\nprint(items)`,
        `values = [1, 2, 3]\nvalues[1] = 20\nprint(values)`,
      ];
    case 18:
      return [
        `point = (3, 4)\nprint(point[0], point[1])`,
        `colors = ("red", "green", "blue")\nfor color in colors:\n    print(color)`,
        `a, b = (10, 20)\nprint(a + b)`,
      ];
    case 19:
      return [
        `student = {"name": "Mira", "score": 92}\nprint(student["name"])`,
        `student = {"name": "Mira"}\nstudent["score"] = 92\nprint(student)`,
        `for key, value in {"a": 1, "b": 2}.items():\n    print(key, value)`,
      ];
    case 20:
      return [
        `numbers = {1, 2, 3, 3}\nprint(numbers)`,
        `a = {1, 2, 3}\nb = {3, 4}\nprint(a | b, a & b)`,
        `colors = {"red", "blue"}\ncolors.add("green")\nprint(colors)`,
      ];
    case 21:
      return [
        `def greet():\n    print("Hello!")\n\ngreet()`,
        `def add(a, b):\n    return a + b\n\nprint(add(3, 5))`,
        `def square(number):\n    return number * number\n\nprint(square(4))`,
      ];
    case 22:
      return [
        `def greet(name):\n    print("Hello", name)\n\ngreet("Mira")`,
        `def power(value, exponent=2):\n    return value ** exponent\n\nprint(power(3), power(2, 3))`,
        `def total(*numbers):\n    return sum(numbers)\n\nprint(total(1, 2, 3))`,
      ];
    case 23:
      return [
        `def countdown(number):\n    if number == 0:\n        return\n    print(number)\n    countdown(number - 1)\n\ncountdown(3)`,
        `def factorial(number):\n    if number <= 1:\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))`,
        `def sum_to(number):\n    if number == 0:\n        return 0\n    return number + sum_to(number - 1)\n\nprint(sum_to(4))`,
      ];
    case 24:
      return [
        `squares = [number * number for number in range(1, 6)]\nprint(squares)`,
        `evens = [number for number in range(10) if number % 2 == 0]\nprint(evens)`,
        `labels = {number: str(number) for number in range(3)}\nprint(labels)`,
      ];
    case 25:
      return [
        `with open("notes.txt", "w", encoding="utf-8") as file:\n    file.write("Hello")`,
        `with open("notes.txt", "r", encoding="utf-8") as file:\n    print(file.read())`,
        `with open("notes.txt", "a", encoding="utf-8") as file:\n    file.write("\\nMore notes")`,
      ];
    case 26:
      return [
        `try:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")`,
        `try:\n    number = int("abc")\nexcept ValueError:\n    print("Not an integer")`,
        `try:\n    print(10 / 2)\nfinally:\n    print("Finished")`,
      ];
    case 27:
      return [
        `import math\nprint(math.sqrt(16))`,
        `from random import randint\nprint(randint(1, 10))`,
        `import statistics\nprint(statistics.mean([2, 4, 6]))`,
      ];
    case 28:
      return [
        `class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def show(self):\n        print(self.name)\n\nStudent("Mira").show()`,
        `class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increment(self):\n        self.value += 1\n\ncounter = Counter()\ncounter.increment()\nprint(counter.value)`,
        `class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    pass\n\nprint(Student("Mira").name)`,
      ];
    case 29:
      return [
        `numbers = [3, 1, 4, 2]\nprint(sorted(numbers))`,
        `def average(values):\n    return sum(values) / len(values)\n\nprint(average([5, 10, 15]))`,
        `for number in range(1, 6):\n    if number % 2 == 0:\n        print(number, "is even")`,
      ];
    case 30:
      return [
        `name = input("Name: ")\nprint("Hello", name)`,
        `def factorial(number):\n    if number <= 1:\n        return 1\n    return number * factorial(number - 1)\n\nprint(factorial(5))`,
        `numbers = [5, 1, 4, 2]\nprint(sorted(numbers))`,
      ];
    default:
      return [
        `print("Example one")`,
        `value = "Example two"\nprint(value)`,
        `def example():\n    print("Example three")\n\nexample()`,
      ];
  }
}

function cExamples(day: number): string[] {
  switch (day) {
    case 1:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, C!\\n");\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    printf("SyntaxAI\\n");\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    printf("C is ready\\n");\n    return 0;\n}`,
      ];
    case 2:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    printf("A C program\\n");\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int value = 10;\n    printf("%d\\n", value);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    printf("Start\\n");\n    printf("Finish\\n");\n    return 0;\n}`,
      ];
    case 3:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int age = 18;\n    printf("%d\\n", age);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int a = 5;\n    int b = 7;\n    printf("%d\\n", a + b);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    float price = 12.5f;\n    printf("%.2f\\n", price);\n    return 0;\n}`,
      ];
    case 4:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int whole = 10;\n    float decimal = 2.5f;\n    char letter = 'A';\n    printf("%d %.1f %c\\n", whole, decimal, letter);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    double value = 3.14159;\n    printf("%.2f\\n", value);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int count = 3;\n    printf("Size: %zu\\n", sizeof(count));\n    return 0;\n}`,
      ];
    case 5:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int number;\n    printf("Enter a number: ");\n    scanf("%d", &number);\n    printf("You entered %d\\n", number);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    char name[30];\n    printf("Enter name: ");\n    scanf("%29s", name);\n    printf("Hello %s\\n", name);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int a, b;\n    scanf("%d %d", &a, &b);\n    printf("%d\\n", a + b);\n    return 0;\n}`,
      ];
    case 6:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int a = 12, b = 5;\n    printf("%d %d %d %.2f\\n", a + b, a - b, a * b, (float)a / b);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 17;\n    printf("%d\\n", number % 2);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int count = 5;\n    count++;\n    printf("%d\\n", count);\n    return 0;\n}`,
      ];
    case 7:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int age = 20;\n    printf("%d\\n", age >= 18);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int score = 80;\n    printf("%d\\n", score >= 60 && score <= 100);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int a = 4, b = 8;\n    printf("%d\\n", a < b || a == b);\n    return 0;\n}`,
      ];
    case 8:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int score = 75;\n    if (score >= 50) {\n        printf("Pass\\n");\n    } else {\n        printf("Try again\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int mark = 82;\n    if (mark >= 90) printf("A\\n");\n    else if (mark >= 75) printf("B\\n");\n    else printf("C\\n");\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 8;\n    if (number % 2 == 0) printf("Even\\n");\n    return 0;\n}`,
      ];
    case 9:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int age = 20;\n    if (age >= 18) {\n        if (age >= 21) printf("Adult\\n");\n        else printf("Young adult\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 15;\n    if (number > 0) {\n        if (number % 3 == 0) printf("Positive multiple of 3\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int x = 4, y = 6;\n    if (x > 0) {\n        if (y > x) printf("y is larger\\n");\n    }\n    return 0;\n}`,
      ];
    case 10:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int day = 2;\n    switch (day) {\n        case 1: printf("Monday\\n"); break;\n        case 2: printf("Tuesday\\n"); break;\n        default: printf("Other day\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    char command = 's';\n    switch (command) {\n        case 's': printf("Start\\n"); break;\n        case 'x': printf("Stop\\n"); break;\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int option = 3;\n    switch (option) {\n        case 1:\n        case 2: printf("Small\\n"); break;\n        default: printf("Other\\n");\n    }\n    return 0;\n}`,
      ];
    case 11:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) printf("%d\\n", i);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int total = 0;\n    for (int i = 1; i <= 4; i++) total += i;\n    printf("%d\\n", total);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    for (int i = 5; i >= 1; i--) printf("%d\\n", i);\n    return 0;\n}`,
      ];
    case 12:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int count = 1;\n    while (count <= 3) {\n        printf("%d\\n", count);\n        count++;\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 5;\n    while (number > 0) {\n        printf("%d\\n", number);\n        number--;\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int total = 0, i = 1;\n    while (i <= 4) {\n        total += i;\n        i++;\n    }\n    printf("%d\\n", total);\n    return 0;\n}`,
      ];
    case 13:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int count = 1;\n    do {\n        printf("%d\\n", count);\n        count++;\n    } while (count <= 3);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 0;\n    do {\n        printf("Runs once\\n");\n        number++;\n    } while (number < 1);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int total = 0, i = 1;\n    do {\n        total += i;\n        i++;\n    } while (i <= 4);\n    printf("%d\\n", total);\n    return 0;\n}`,
      ];
    case 14:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) break;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        if (i % 2 == 0) continue;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int i = 0;\n    while (i < 5) {\n        i++;\n        if (i == 3) continue;\n        printf("%d\\n", i);\n    }\n    return 0;\n}`,
      ];
    case 15:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    for (int row = 0; row < 2; row++) {\n        for (int col = 0; col < 3; col++) printf("%d,%d \", row, col);\n        printf("\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= 3; j++) printf("%d \", i * j);\n        printf("\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    for (int row = 1; row <= 3; row++) {\n        for (int col = 1; col <= row; col++) printf("*\");\n        printf("\\n");\n    }\n    return 0;\n}`,
      ];
    case 16:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {10, 20, 30};\n    printf("%d\\n", numbers[1]);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int numbers[] = {2, 4, 6};\n    for (int i = 0; i < 3; i++) printf("%d \", numbers[i]);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[4] = {0};\n    values[2] = 8;\n    printf("%d\\n", values[2]);\n    return 0;\n}`,
      ];
    case 17:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int values[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i < 5; i++) printf("%d \", values[i]);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[3] = {10, 20, 30};\n    int sum = 0;\n    for (int i = 0; i < 3; i++) sum += values[i];\n    printf("%d\\n", sum);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[4] = {5, 1, 4, 2};\n    printf("%d\\n", values[0]);\n    return 0;\n}`,
      ];
    case 18:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int matrix[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    printf("%d\\n", matrix[1][2]);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int matrix[2][2] = {{1, 2}, {3, 4}};\n    for (int r = 0; r < 2; r++) {\n        for (int c = 0; c < 2; c++) printf("%d \", matrix[r][c]);\n        printf("\\n");\n    }\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int matrix[2][2] = {{1, 2}, {3, 4}};\n    printf("%d\\n", matrix[0][0] + matrix[1][1]);\n    return 0;\n}`,
      ];
    case 19:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    char word[] = "C language";\n    printf("%s\\n", word);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    char name[20];\n    scanf("%19s", name);\n    printf("Hello %s\\n", name);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    char text[] = "SyntaxAI";\n    printf("%c\\n", text[0]);\n    return 0;\n}`,
      ];
    case 20:
      return [
        `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char text[] = "hello\";\n    printf("%zu\\n", strlen(text));\n    return 0;\n}`,
        `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[20] = "Hello\";\n    char b[] = " C\";\n    strcat(a, b);\n    printf("%s\\n", a);\n    return 0;\n}`,
        `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char a[] = "hello\";\n    char b[] = "hello\";\n    printf("%d\\n", strcmp(a, b));\n    return 0;\n}`,
      ];
    case 21:
      return [
        `#include <stdio.h>\n\nvoid greet(void) {\n    printf("Hello\\n");\n}\n\nint main(void) {\n    greet();\n    return 0;\n}`,
        `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    printf("%d\\n", add(3, 5));\n    return 0;\n}`,
        `#include <stdio.h>\n\nfloat average(float a, float b) {\n    return (a + b) / 2.0f;\n}\n\nint main(void) {\n    printf("%.2f\\n", average(4.0f, 6.0f));\n    return 0;\n}`,
      ];
    case 22:
      return [
        `#include <stdio.h>\n\nint square(int value) {\n    return value * value;\n}\n\nint main(void) {\n    printf("%d\\n", square(4));\n    return 0;\n}`,
        `#include <stdio.h>\n\nvoid show(int value) {\n    printf("%d\\n", value);\n}\n\nint main(void) {\n    show(7);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint maximum(int a, int b) {\n    return a > b ? a : b;\n}\n\nint main(void) {\n    printf("%d\\n", maximum(8, 3));\n    return 0;\n}`,
      ];
    case 23:
      return [
        `#include <stdio.h>\n\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main(void) {\n    printf("%d\\n", factorial(5));\n    return 0;\n}`,
        `#include <stdio.h>\n\nint sum_to(int n) {\n    if (n == 0) return 0;\n    return n + sum_to(n - 1);\n}\n\nint main(void) {\n    printf("%d\\n", sum_to(4));\n    return 0;\n}`,
        `#include <stdio.h>\n\nvoid countdown(int n) {\n    if (n == 0) return;\n    printf("%d\\n", n);\n    countdown(n - 1);\n}\n\nint main(void) {\n    countdown(3);\n    return 0;\n}`,
      ];
    case 24:
      return [
        `#include <stdio.h>\n\nint global_value = 10;\n\nint main(void) {\n    int local_value = 5;\n    printf("%d %d\\n", global_value, local_value);\n    return 0;\n}`,
        `#include <stdio.h>\n\nvoid counter(void) {\n    static int value = 0;\n    value++;\n    printf("%d\\n", value);\n}\n\nint main(void) {\n    counter();\n    counter();\n    return 0;\n}`,
        `#include <stdio.h>\n\nvoid show(void) {\n    int local = 7;\n    printf("%d\\n", local);\n}\n\nint main(void) {\n    show();\n    return 0;\n}`,
      ];
    case 25:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int value = 10;\n    int *pointer = &value;\n    printf("%d\\n", *pointer);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int value = 7;\n    int *pointer = &value;\n    *pointer = 12;\n    printf("%d\\n", value);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int a = 3, b = 4;\n    int *p = &a;\n    printf("%p %p\\n", (void *)p, (void *)&b);\n    return 0;\n}`,
      ];
    case 26:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int values[] = {10, 20, 30};\n    int *p = values;\n    printf("%d\\n", *(p + 1));\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[] = {4, 5, 6};\n    int *p = values;\n    p++;\n    printf("%d\\n", *p);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[] = {1, 2, 3};\n    int *p = values;\n    printf("%ld\\n", (long)(p + 2 - p));\n    return 0;\n}`,
      ];
    case 27:
      return [
        `#include <stdio.h>\n\nstruct Student {\n    char name[20];\n    int score;\n};\n\nint main(void) {\n    struct Student s = {"Mira\", 92};\n    printf("%s %d\\n", s.name, s.score);\n    return 0;\n}`,
        `#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main(void) {\n    struct Point p = {3, 4};\n    printf("%d %d\\n", p.x, p.y);\n    return 0;\n}`,
        `#include <stdio.h>\n\nstruct Book {\n    char title[30];\n    float price;\n};\n\nint main(void) {\n    struct Book b = {"C Basics\", 12.5f};\n    printf("%s %.2f\\n", b.title, b.price);\n    return 0;\n}`,
      ];
    case 28:
      return [
        `#include <stdio.h>\n\nstruct Student {\n    char name[20];\n    int score;\n};\n\nint main(void) {\n    struct Student list[2] = {{\"Mira\", 92}, {\"Leo\", 85}};\n    printf("%s %d\\n", list[0].name, list[0].score);\n    return 0;\n}`,
        `#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main(void) {\n    struct Point points[2] = {{1, 2}, {3, 4}};\n    for (int i = 0; i < 2; i++) printf("%d %d\\n", points[i].x, points[i].y);\n    return 0;\n}`,
        `#include <stdio.h>\n\nstruct Item {\n    int id;\n    float price;\n};\n\nint main(void) {\n    struct Item items[3] = {{1, 10.0f}, {2, 20.0f}, {3, 30.0f}};\n    printf("%.2f\\n", items[2].price);\n    return 0;\n}`,
      ];
    case 29:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int values[] = {5, 1, 4, 2};\n    for (int i = 0; i < 4; i++) printf("%d \", values[i]);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\nint main(void) {\n    printf("%d\\n", add(7, 5));\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int number = 17;\n    if (number % 2 == 0) printf("Even\\n");\n    else printf("Odd\\n");\n    return 0;\n}`,
      ];
    case 30:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    int number;\n    scanf("%d\", &number);\n    printf("%d\\n\", number * number);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main(void) {\n    printf("%d\\n", factorial(5));\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int values[] = {3, 1, 2};\n    for (int i = 0; i < 3; i++) printf("%d \", values[i]);\n    return 0;\n}`,
      ];
    default:
      return [
        `#include <stdio.h>\n\nint main(void) {\n    printf("Example one\\n");\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    int value = 10;\n    printf("%d\\n", value);\n    return 0;\n}`,
        `#include <stdio.h>\n\nint main(void) {\n    printf("Example three\\n");\n    return 0;\n}`,
      ];
  }
}

function buildDefinitions(title: string) {
  return [
    {
      term: title,
      meaning: `The main programming concept covered in this lesson.`,
    },
    {
      term: "Syntax",
      meaning:
        "The exact spelling, punctuation, and structure required by the language.",
    },
    {
      term: "Program flow",
      meaning:
        "The order in which statements run from one instruction to the next.",
    },
  ];
}

function buildPracticeQuestions(
  language: LearningLanguage,
  title: string,
  examples: string[],
): PracticeQuestion[] {
  const languageName = language === "c" ? "C" : "Python";
  return [
    {
      difficulty: "Easy",
      question: `Write a small ${languageName} example that demonstrates ${title.toLowerCase()}.`,
      hint: "Start from the first example and change only one value.",
      solution: examples[0],
    },
    {
      difficulty: "Medium",
      question: `Modify the second example to use a different input or value.`,
      hint: "Keep the structure the same and change the data being processed.",
      solution: examples[1],
    },
    {
      difficulty: "Hard",
      question: `Combine ${title.toLowerCase()} with an input or a reusable function.`,
      hint: "Use the third example as a structure and add one extra step.",
      solution: examples[2],
    },
  ];
}

function buildQuiz(language: LearningLanguage, title: string): QuizQuestion[] {
  const languageName = language === "c" ? "C" : "Python";
  return [
    {
      question: `Which statement best describes ${title}?`,
      options: [
        "A programming concept used to solve a related problem",
        "A file extension only",
        "A computer hardware device",
        "A random spelling rule",
      ],
      answer: 0,
    },
    {
      question: `What should you check before writing ${languageName} code?`,
      options: [
        "The exact syntax and topic rules",
        "Only the screen colour",
        "The computer's model",
        "The file name of another program",
      ],
      answer: 0,
    },
    {
      question: "Why is line-by-line explanation useful?",
      options: [
        "It explains the purpose of each instruction",
        "It deletes the code",
        "It changes the language",
        "It guarantees a correct result",
      ],
      answer: 0,
    },
    {
      question: "What is a good response to a syntax mistake?",
      options: [
        "Read the error and compare with the required syntax",
        "Ignore every warning",
        "Delete the whole file",
        "Guess randomly",
      ],
      answer: 0,
    },
    {
      question: "Which habit helps beginners learn coding?",
      options: [
        "Test small examples and explain each line",
        "Memorise without practise",
        "Avoid reading code",
        "Use an unsupported topic",
      ],
      answer: 0,
    },
  ];
}

export function getLessonContent(
  language: LearningLanguage,
  day: number,
): LessonContent {
  const path = getLearningPath(language);
  const topic = path.topics.find((item) => item.day === day);

  if (!topic) {
    throw new Error(`Lesson ${day} does not exist for ${language}.`);
  }

  const codeExamples =
    language === "python" ? pythonExamples(day) : cExamples(day);
  const examples = codeExamples.map((code, index) => ({
    title: `Example ${index + 1}`,
    code,
  }));

  const debugExercise =
    language === "python"
      ? {
          brokenCode: `score = 75\nif score >= 50\n    print("Pass")`,
          hint: "Python control statements need a colon at the end.",
          solution: `score = 75\nif score >= 50:\n    print("Pass")`,
        }
      : {
          brokenCode: `#include <stdio.h>\n\nint main(void) {\n    int score = 75\n    printf("%d\\n", score);\n    return 0;\n}`,
          hint: "A C statement normally ends with a semicolon.",
          solution: `#include <stdio.h>\n\nint main(void) {\n    int score = 75;\n    printf("%d\\n", score);\n    return 0;\n}`,
        };

  return {
    language,
    day,
    title: topic.title,
    introduction: `This lesson introduces ${topic.title.toLowerCase()} with a beginner-friendly explanation and local examples.`,
    explanation: `The goal is to understand when to use ${topic.title.toLowerCase()}, how its syntax is structured, and how the statements control the program.`,
    definitions: buildDefinitions(topic.title),
    syntax:
      language === "python"
        ? `Use Python indentation and the correct keyword or operator for ${topic.title.toLowerCase()}.`
        : `Use C punctuation, braces, types, and semicolons for ${topic.title.toLowerCase()}.`,
    examples,
    commonMistakes: [
      "Skipping the topic explanation and copying code without understanding it.",
      "Missing required punctuation, indentation, or braces.",
      "Changing several parts of an example at once instead of testing one change.",
    ],
    practiceQuestions: buildPracticeQuestions(
      language,
      topic.title,
      codeExamples,
    ),
    debugExercise,
    quiz: buildQuiz(language, topic.title),
  };
}
