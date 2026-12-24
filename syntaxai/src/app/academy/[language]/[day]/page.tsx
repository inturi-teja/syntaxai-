import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonWorkspace } from "@/components/LessonWorkspace";
import { getLearningPath } from "@/data/learning-paths";
import type { LearningLanguage } from "@/data/learning-paths";

type LessonPageProps = {
  params: Promise<{
    language: string;
    day: string;
  }>;
};

function parseLanguage(value: string): LearningLanguage | null {
  return value === "c" || value === "python" ? value : null;
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { language, day } = await params;
  const parsedLanguage = parseLanguage(language);
  const dayNumber = Number(day);

  if (!parsedLanguage || !Number.isInteger(dayNumber)) {
    return { title: "Lesson — SyntaxAI" };
  }

  const topic = getLearningPath(parsedLanguage).topics[dayNumber - 1];
  return {
    title: topic ? `${topic.title} — SyntaxAI` : "Lesson — SyntaxAI",
    description:
      "A local, structured daily lesson with examples, practice, debugging, and quiz.",
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { language, day } = await params;
  const parsedLanguage = parseLanguage(language);
  const dayNumber = Number(day);

  if (
    !parsedLanguage ||
    !Number.isInteger(dayNumber) ||
    dayNumber < 1 ||
    dayNumber > 30
  ) {
    notFound();
  }

  return (
    <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-24 size-72 rounded-full bg-brand/10 blur-[110px]"
      />
      <div className="relative">
        <LessonWorkspace language={parsedLanguage} day={dayNumber} />
      </div>
    </div>
  );
}
