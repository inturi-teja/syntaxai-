import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import test from "node:test";
import { getLessonContent } from "../src/data/lesson-content.ts";
import type { LearningLanguage } from "../src/data/learning-paths.ts";

function balanced(value: string, open: string, close: string) {
  let count = 0;
  for (const character of value) {
    if (character === open) count += 1;
    if (character === close) count -= 1;
    if (count < 0) return false;
  }
  return count === 0;
}

test("every daily lesson contains the required local learning sections", () => {
  const languages: LearningLanguage[] = ["c", "python"];

  for (const language of languages) {
    for (let day = 1; day <= 30; day++) {
      const lesson = getLessonContent(language, day);
      assert.equal(lesson.examples.length, 3, `${language} day ${day}`);
      assert.equal(
        lesson.practiceQuestions.length,
        3,
        `${language} day ${day}`,
      );
      assert.equal(lesson.quiz.length, 5, `${language} day ${day}`);
      assert.ok(lesson.introduction.length > 0);
      assert.ok(lesson.explanation.length > 0);
      assert.equal(lesson.definitions.length, 3);
      assert.ok(lesson.syntax.length > 0);
      assert.equal(lesson.commonMistakes.length, 3);
      assert.ok(lesson.debugExercise.brokenCode.length > 0);
      assert.ok(lesson.debugExercise.solution.length > 0);
    }
  }
});

test("Python lesson examples compile", () => {
  for (let day = 1; day <= 30; day++) {
    const lesson = getLessonContent("python", day);
    for (const example of lesson.examples) {
      const result = spawnSync(
        "py",
        ["-3", "-c", `compile(${JSON.stringify(example.code)}, "<lesson>", "exec")`],
        { encoding: "utf8" },
      );
      assert.equal(
        result.status,
        0,
        `Python day ${day} ${example.title}: ${result.stderr}`,
      );
    }
  }
});

test("C lesson examples have balanced brackets and main functions", () => {
  for (let day = 1; day <= 30; day++) {
    const lesson = getLessonContent("c", day);
    for (const example of lesson.examples) {
      assert.match(example.code, /int main\(void\)/);
      assert.ok(balanced(example.code, "{", "}"), `C day ${day} braces`);
      assert.ok(balanced(example.code, "(", ")"), `C day ${day} parentheses`);
      assert.ok(balanced(example.code, "[", "]"), `C day ${day} brackets`);
    }
  }
});
