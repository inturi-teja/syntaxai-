export type LearningLanguage = "c" | "python";

export type QuizScore = {
  lessonId: string;
  language: LearningLanguage;
  day: number;
  score: number;
  total: number;
  date: string;
};

export type PracticeHistoryItem = {
  date: string;
  language: LearningLanguage;
  topic: string;
  status: "attempted" | "completed";
};

export type LearningProgressSnapshot = {
  completedLessons: Record<LearningLanguage, number[]>;
  currentDay: Record<LearningLanguage, number>;
  quizScores: QuizScore[];
  practiceHistory: PracticeHistoryItem[];
  streak: number;
  lastActiveDate: string | null;
};

const STORAGE_KEY = "syntaxai-learning-progress";

export const emptyLearningProgress: LearningProgressSnapshot = {
  completedLessons: { c: [], python: [] },
  currentDay: { c: 1, python: 1 },
  quizScores: [],
  practiceHistory: [],
  streak: 0,
  lastActiveDate: null,
};

function isLearningLanguage(value: unknown): value is LearningLanguage {
  return value === "c" || value === "python";
}

function isLearningProgress(value: unknown): value is LearningProgressSnapshot {
  if (!value || typeof value !== "object") {
    return false;
  }

  const snapshot = value as Partial<LearningProgressSnapshot>;
  return (
    !!snapshot.completedLessons &&
    Array.isArray(snapshot.completedLessons.c) &&
    Array.isArray(snapshot.completedLessons.python) &&
    !!snapshot.currentDay &&
    typeof snapshot.currentDay.c === "number" &&
    typeof snapshot.currentDay.python === "number" &&
    Array.isArray(snapshot.quizScores) &&
    Array.isArray(snapshot.practiceHistory) &&
    typeof snapshot.streak === "number" &&
    (snapshot.lastActiveDate === null ||
      typeof snapshot.lastActiveDate === "string")
  );
}

export function loadLearningProgress(): LearningProgressSnapshot {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return {
        ...emptyLearningProgress,
        completedLessons: {
          c: [...emptyLearningProgress.completedLessons.c],
          python: [...emptyLearningProgress.completedLessons.python],
        },
        currentDay: { ...emptyLearningProgress.currentDay },
        quizScores: [],
        practiceHistory: [],
      };
    }

    const parsed: unknown = JSON.parse(stored);
    return isLearningProgress(parsed)
      ? parsed
      : {
          ...emptyLearningProgress,
          completedLessons: {
            c: [...emptyLearningProgress.completedLessons.c],
            python: [...emptyLearningProgress.completedLessons.python],
          },
          currentDay: { ...emptyLearningProgress.currentDay },
          quizScores: [],
          practiceHistory: [],
        };
  } catch (error) {
    console.warn("SyntaxAI could not load learning progress.", error);
    return {
      ...emptyLearningProgress,
      completedLessons: {
        c: [...emptyLearningProgress.completedLessons.c],
        python: [...emptyLearningProgress.completedLessons.python],
      },
      currentDay: { ...emptyLearningProgress.currentDay },
      quizScores: [],
      practiceHistory: [],
    };
  }
}

export function hasStoredLearningProgress() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== null;
  } catch (error) {
    console.warn("SyntaxAI could not inspect learning progress.", error);
    return false;
  }
}

export function saveLearningProgress(snapshot: LearningProgressSnapshot) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch (error) {
    console.warn("SyntaxAI could not save learning progress.", error);
  }
}

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function previousDateKey(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return dateKey(date);
}

function updateStreak(snapshot: LearningProgressSnapshot) {
  const today = dateKey(new Date());
  const yesterday = snapshot.lastActiveDate
    ? previousDateKey(snapshot.lastActiveDate)
    : "";

  if (snapshot.lastActiveDate !== today) {
    snapshot.streak =
      snapshot.lastActiveDate === yesterday ? snapshot.streak + 1 : 1;
    snapshot.lastActiveDate = today;
  }
}

export function completeLesson(language: LearningLanguage, day: number) {
  const snapshot = loadLearningProgress();
  const completed = snapshot.completedLessons[language];

  if (!completed.includes(day)) {
    completed.push(day);
    completed.sort((a, b) => a - b);
  }

  snapshot.currentDay[language] = Math.min(
    30,
    Math.max(snapshot.currentDay[language], day + 1),
  );
  updateStreak(snapshot);
  saveLearningProgress(snapshot);
  return snapshot;
}

export function recordQuizScore(
  language: LearningLanguage,
  day: number,
  score: number,
  total: number,
) {
  const snapshot = loadLearningProgress();
  snapshot.quizScores.push({
    lessonId: `${language}-${day}`,
    language,
    day,
    score,
    total,
    date: dateKey(new Date()),
  });
  updateStreak(snapshot);
  saveLearningProgress(snapshot);
  return snapshot;
}

export function recordPractice(
  language: LearningLanguage,
  topic: string,
  status: PracticeHistoryItem["status"],
) {
  const snapshot = loadLearningProgress();
  snapshot.practiceHistory.push({
    date: dateKey(new Date()),
    language,
    topic,
    status,
  });
  updateStreak(snapshot);
  saveLearningProgress(snapshot);
  return snapshot;
}

export function isSupportedLearningLanguage(
  value: unknown,
): value is LearningLanguage {
  return isLearningLanguage(value);
}
