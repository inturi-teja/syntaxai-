import assert from "node:assert/strict";
import test from "node:test";
import {
  analyzeRuleQuestion,
  debugRuleCode,
  detectTopic,
  explainRuleLine,
  generateRuleProgram,
  type Topic,
} from "../src/lib/rule-engine.ts";

const topics: Array<[string, Topic]> = [
  ["basic arithmetic", "arithmetic"],
  ["check even or odd", "even-odd"],
  ["prime number", "prime"],
  ["factorial", "factorial"],
  ["fibonacci series", "fibonacci"],
  ["palindrome", "palindrome"],
  ["armstrong number", "armstrong"],
  ["reverse number", "reverse"],
  ["largest of three", "largest"],
  ["loops", "loops"],
  ["array", "arrays"],
  ["string", "strings"],
  ["function", "functions"],
  ["recursion", "recursion"],
  ["search", "search"],
  ["sort", "sort"],
  ["searching and sorting", "search-and-sort"],
];

test("detects every supported topic", () => {
  for (const [prompt, expected] of topics) {
    assert.equal(detectTopic(prompt), expected, prompt);
  }
});

test("generates Python and C templates for every topic", () => {
  for (const [prompt, expected] of topics) {
    const python = generateRuleProgram(prompt, "python");
    const c = generateRuleProgram(prompt, "c");

    assert.equal(python.topic, expected);
    assert.equal(c.topic, expected);
    assert.ok(python.code.includes("\n"), `${prompt}: Python template`);
    assert.ok(c.code.includes("int main(void)"), `${prompt}: C template`);
  }
});

test("returns a clear unsupported-topic response", () => {
  assert.throws(
    () => generateRuleProgram("build a blockchain", "python"),
    /not currently supported/,
  );
});

test("detects question intent and provides topic hints", () => {
  const generation = analyzeRuleQuestion(
    "write a Python prime number program",
  );
  const debugging = analyzeRuleQuestion(
    "fix this broken code with a missing semicolon",
  );
  const syntax = analyzeRuleQuestion(
    "show me the syntax for a for loop",
  );

  assert.equal(generation.intent, "generate");
  assert.equal(generation.topic, "prime");
  assert.equal(generation.supported, true);
  assert.match(generation.hint, /square root/);
  assert.equal(debugging.intent, "debug");
  assert.equal(syntax.intent, "syntax");
});

test("explains a selected line with local syntax rules", () => {
  const explanation = explainRuleLine(
    "for number in range(5):\n    print(number)",
    "python",
    1,
  );

  assert.match(explanation.whatItDoes, /loop/i);
  assert.match(explanation.beginnerExplanation, /repeat/i);
});

test("detects Python missing colon and C missing semicolon", () => {
  const python = debugRuleCode(
    "if x > 0\n    print(x)",
    "python",
    "syntax error",
  );
  const c = debugRuleCode(
    "int main(void) {\n    int x = 1\n    return 0;\n}",
    "c",
    "syntax error",
  );

  assert.equal(python.detectable, true);
  assert.equal(python.findings[0]?.category, "Missing colon");
  assert.match(python.correctedCode, /if x > 0:/);
  assert.equal(c.detectable, true);
  assert.equal(c.findings[0]?.category, "Missing semicolon");
  assert.match(c.correctedCode, /int x = 1;/);
});

test("clearly reports when no rule can detect an error", () => {
  const result = debugRuleCode(
    "print('hello')",
    "python",
    "the program behaves unexpectedly",
  );

  assert.equal(result.detectable, false);
  assert.equal(result.findings.length, 0);
  assert.match(result.identifiedError, /No error was detected/);
});
