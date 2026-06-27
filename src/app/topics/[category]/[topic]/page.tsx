import { notFound } from "next/navigation";
import { getTopicBySlug, getAllTopics } from "@/topics/registry";
import { TopicLayout } from "@/components/layout/TopicLayout";

interface Props {
  params: Promise<{ category: string; topic: string }>;
}

export async function generateStaticParams() {
  return getAllTopics().map((t) => ({
    category: t.meta.categoryId,
    topic: t.meta.id,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category, topic } = await params;
  const mod = getTopicBySlug(category, topic);
  if (!mod) return {};
  return {
    title: `${mod.meta.title} — Линейная алгебра`,
    description: mod.meta.shortDescription,
  };
}

export default async function TopicPage({ params }: Props) {
  const { category, topic } = await params;
  const mod = getTopicBySlug(category, topic);
  if (!mod) notFound();

  const { Content, meta } = mod;

  return (
    <TopicLayout meta={meta}>
      <Content />
    </TopicLayout>
  );
}
