import type { ProofTask, TaskType, PracticeDifficulty } from "./types";
import { linearCombinationsTasks } from "./tasks/linear-combinations";
import { rankKernelImageTasks } from "./tasks/rank-kernel-image";
import { linearMapsTasks } from "./tasks/linear-maps";
import { groupsHomomorphismsTasks } from "./tasks/groups-homomorphisms";

export const ALL_TASKS: ProofTask[] = [
  ...linearCombinationsTasks,
  ...rankKernelImageTasks,
  ...linearMapsTasks,
  ...groupsHomomorphismsTasks,
];

export function getTasksByTopic(topicId: string): ProofTask[] {
  return ALL_TASKS.filter((t) => t.topicId === topicId);
}

export function getTopicIdsWithTasks(): string[] {
  return [...new Set(ALL_TASKS.map((t) => t.topicId))];
}

export function getTasksByType(type: TaskType): ProofTask[] {
  return ALL_TASKS.filter((t) => t.type === type);
}

export function getTasksByDifficulty(difficulty: PracticeDifficulty): ProofTask[] {
  return ALL_TASKS.filter((t) => t.difficulty === difficulty);
}

export function getTaskById(id: string): ProofTask | undefined {
  return ALL_TASKS.find((t) => t.id === id);
}

export function getTaskCountByTopic(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const task of ALL_TASKS) {
    counts[task.topicId] = (counts[task.topicId] ?? 0) + 1;
  }
  return counts;
}
