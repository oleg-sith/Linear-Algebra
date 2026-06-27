/**
 * Central topic registry.
 *
 * HOW TO ADD A NEW TOPIC:
 *   1. Create src/topics/<category>/<topic>/meta.ts  — export a TopicMeta
 *   2. Create src/topics/<category>/<topic>/content.tsx — export default React component
 *   3. Create src/topics/<category>/<topic>/index.ts — re-export both
 *   4. Import module below and add to TOPIC_MODULES
 *
 * That's it — navigation, routing, and breadcrumbs are auto-generated.
 */

import type { TopicModule, CategoryId } from "./types";
import { CATEGORIES } from "./types";

// ── topic imports ────────────────────────────────────────────────────────────
import * as vectorsModule from "./foundations/vectors";
import * as linearCombinationsModule from "./foundations/linear-combinations";
import * as linearMapsModule from "./linear-maps/linear-maps";
import * as rankKernelModule from "./linear-maps/rank-kernel-image";
import * as groupsHomomorphismsModule from "./algebra/groups-homomorphisms";

// ── registry ─────────────────────────────────────────────────────────────────
export const TOPIC_MODULES: TopicModule[] = [
  vectorsModule,
  linearCombinationsModule,
  linearMapsModule,
  rankKernelModule,
  groupsHomomorphismsModule,
];

export function getTopicBySlug(
  category: string,
  topic: string
): TopicModule | undefined {
  return TOPIC_MODULES.find(
    (m) => m.meta.categoryId === category && m.meta.id === topic
  );
}

export function getTopicsByCategory(categoryId: CategoryId): TopicModule[] {
  return TOPIC_MODULES.filter((m) => m.meta.categoryId === categoryId);
}

export function getCategoriesWithTopics() {
  return Object.values(CATEGORIES)
    .sort((a, b) => a.order - b.order)
    .map((cat) => ({
      ...cat,
      topics: getTopicsByCategory(cat.id),
    }))
    .filter((cat) => cat.topics.length > 0);
}

export function getAllTopics(): TopicModule[] {
  return TOPIC_MODULES;
}
