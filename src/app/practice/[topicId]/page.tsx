import { notFound } from "next/navigation";
import { getTasksByTopic, getTopicIdsWithTasks } from "@/practice/registry";
import { TOPIC_MODULES } from "@/topics/registry";
import { PracticeSession } from "@/components/practice/PracticeSession";

interface PageProps {
  params: Promise<{ topicId: string }>;
}

export function generateStaticParams() {
  return getTopicIdsWithTasks().map((id) => ({ topicId: id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { topicId } = await params;
  const topic = TOPIC_MODULES.find((t) => t.meta.id === topicId);
  return {
    title: topic ? `Тренировка: ${topic.meta.title}` : "Тренировка",
  };
}

export default async function PracticeTopicPage({ params }: PageProps) {
  const { topicId } = await params;
  const topic = TOPIC_MODULES.find((t) => t.meta.id === topicId);

  if (!topic) notFound();

  const tasks = getTasksByTopic(topicId);

  return (
    <PracticeSession
      tasks={tasks}
      topicTitle={topic.meta.title}
      topicId={topicId}
      categoryId={topic.meta.categoryId}
    />
  );
}
