import assert from "node:assert/strict";
import test from "node:test";
import { dailyChallenges } from "../src/data/daily-challenges.ts";
import { evaluateChallengeAnswer } from "../src/lib/challenge-engine.ts";

test("every supplied challenge solution satisfies its local rules", () => {
  for (const language of ["c", "python"] as const) {
    for (const challenge of dailyChallenges[language]) {
      const result = evaluateChallengeAnswer(challenge.solution, challenge);
      assert.equal(
        result.passed,
        true,
        `${language}: ${challenge.title} - ${result.missingRequirements.join(", ")}`,
      );
    }
  }
});

test("an incomplete attempt receives clear missing requirements", () => {
  const challenge = dailyChallenges.python[0];
  const result = evaluateChallengeAnswer("print('hello')", challenge);

  assert.equal(result.passed, false);
  assert.ok(result.missingRequirements.length > 0);
  assert.match(result.message, /required rules/);
});
