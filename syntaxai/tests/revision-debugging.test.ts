import assert from "node:assert/strict";
import test from "node:test";
import { debuggingChallenges } from "../src/data/debugging-challenges.ts";
import { getRevisionTopics } from "../src/data/revision-content.ts";
import { debugRuleCode } from "../src/lib/rule-engine.ts";

test("revision content has definitions, syntax, FAQs, and practice tests", () => {
  for (const language of ["c", "python"] as const) {
    const topics = getRevisionTopics(language);
    assert.ok(topics.length >= 12);

    for (const topic of topics) {
      assert.equal(topic.definitions.length, 3);
      assert.ok(topic.syntax.length > 0);
      assert.equal(topic.faqs.length, 3);
      assert.equal(topic.testQuestions.length, 3);
    }
  }
});

test("debugging challenge solutions remove detectable rule errors", () => {
  for (const challenge of debuggingChallenges) {
    const broken = debugRuleCode(
      challenge.brokenCode,
      challenge.language,
      "challenge",
    );
    const fixed = debugRuleCode(
      challenge.solution,
      challenge.language,
      "challenge",
    );

    assert.equal(broken.detectable, true, challenge.id);
    assert.equal(fixed.detectable, false, challenge.id);
  }
});
