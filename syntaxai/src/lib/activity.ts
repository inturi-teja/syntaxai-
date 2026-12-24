export type Language = "python" | "c";

export type ProgressSnapshot = {
  generatedPrograms: number;
  problemsSolved: number;
  streak: number;
  languageStats: Record<Language, number>;
  activity: Array<{ date: string; count: number }>;
  lastActiveDate: string | null;
  topicsPractised: string[];
};

const STORAGE_KEY = "syntaxai-progress";

export const emptyProgress: ProgressSnapshot = {
  generatedPrograms: 0,
  problemsSolved: 0,
  streak: 0,
  languageStats: { python: 0, c: 0 },
  activity: [],
  lastActiveDate: null,
  topicsPractised: [],
};

function createEmptyProgress(): ProgressSnapshot {
  return {
    generatedPrograms: 0,
    problemsSolved: 0,
    streak: 0,
    languageStats: {
      python: 0,
      c: 0,
    },
    activity: [],
    lastActiveDate: null,
    topicsPractised: [],
  };
}

function isProgressSnapshot(value: unknown): value is ProgressSnapshot {
  if (!value || typeof value !== "object") {
    return false;
  }

  const snapshot = value as Partial<ProgressSnapshot>;
  return (
    typeof snapshot.generatedPrograms === "number" &&
    typeof snapshot.problemsSolved === "number" &&
    typeof snapshot.streak === "number" &&
    typeof snapshot.languageStats?.python === "number" &&
    typeof snapshot.languageStats?.c === "number" &&
    Array.isArray(snapshot.activity) &&
    (snapshot.lastActiveDate === null ||
      typeof snapshot.lastActiveDate === "string") &&
    (snapshot.topicsPractised === undefined ||
      (Array.isArray(snapshot.topicsPractised) &&
        snapshot.topicsPractised.every((topic) => typeof topic === "string")))
  );
}

export function loadProgress(): ProgressSnapshot | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return null;
    }

    const parsed: unknown = JSON.parse(stored);
    if (!isProgressSnapshot(parsed)) {
      return null;
    }

    return {
      ...parsed,
      topicsPractised: parsed.topicsPractised ?? [],
    };
  } catch (error) {
    console.warn("SyntaxAI could not load saved progress.", error);
    return null;
  }
}

function saveProgress(snapshot: ProgressSnapshot) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch (error) {
    console.warn("SyntaxAI could not save progress.", error);
  }
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function previousDateKey(dateKeyValue: string) {
  const date = new Date(`${dateKeyValue}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return dateKey(date);
}

function recordActivity(
  kind: "generated" | "solved",
  language: Language,
  topic?: string,
) {
  const current = loadProgress() ?? createEmptyProgress();
  const today = dateKey(new Date());
  const yesterday = previousDateKey(today);

  if (kind === "generated") {
    current.generatedPrograms += 1;
  } else {
    current.problemsSolved += 1;
  }

  current.languageStats[language] += 1;

  if (kind === "generated" && topic && !current.topicsPractised.includes(topic)) {
    current.topicsPractised.push(topic);
  }

  if (current.lastActiveDate !== today) {
    current.streak =
      current.lastActiveDate === yesterday ? current.streak + 1 : 1;
    current.lastActiveDate = today;
  }

  const existingActivity = current.activity.find(
    (item) => item.date === today,
  );

  if (existingActivity) {
    existingActivity.count += 1;
  } else {
    current.activity.push({ date: today, count: 1 });
  }

  current.activity = current.activity
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-7);

  saveProgress(current);
}

export function recordGeneratedProgram(language: Language, topic: string) {
  recordActivity("generated", language, topic);
}

export function recordProblemSolved(language: Language) {
  recordActivity("solved", language);
}
