import { getTopicIdsWithTasks } from "@/practice/registry";
import { TOPIC_MODULES } from "@/topics/registry";
import { TopicSelector } from "@/components/practice/TopicSelector";

export const metadata = {
  title: "Тренировка доказательств | Линейная алгебра",
  description: "Проверьте понимание определений, теорем и доказательств",
};

export default function PracticePage() {
  const topicIds = getTopicIdsWithTasks();
  const topics = TOPIC_MODULES.filter((t) => topicIds.includes(t.meta.id));

  return <TopicSelector topics={topics} />;
}
