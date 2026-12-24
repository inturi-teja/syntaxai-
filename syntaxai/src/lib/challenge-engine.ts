import type { DailyChallenge } from "../data/daily-challenges.ts";

export type ChallengeEvaluation = {
  passed: boolean;
  matched: number;
  total: number;
  missingRequirements: string[];
  message: string;
};

export function evaluateChallengeAnswer(
  code: string,
  challenge: DailyChallenge,
): ChallengeEvaluation {
  const missingRequirements: string[] = [];
  let matched = 0;

  for (const requirement of challenge.requirements) {
    const expression = new RegExp(
      requirement.pattern,
      requirement.flags ?? "i",
    );

    if (expression.test(code)) {
      matched += 1;
    } else {
      missingRequirements.push(requirement.label);
    }
  }

  const passed = missingRequirements.length === 0;
  return {
    passed,
    matched,
    total: challenge.requirements.length,
    missingRequirements,
    message: passed
      ? "Good attempt. Your code includes the required programming rules."
      : `Your answer matches ${matched} of ${challenge.requirements.length} required rules. Review the missing requirements and try again.`,
  };
}
