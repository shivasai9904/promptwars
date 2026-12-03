import type { CareerRoadmap } from "../../src/shared/roadmapTypes.ts";

const MAX_STORED_ROADMAPS = 100;
const roadmapStore = new Map<string, CareerRoadmap>();

export function saveRoadmap(roadmap: CareerRoadmap): void {
  if (roadmapStore.size >= MAX_STORED_ROADMAPS) {
    const oldestKey = roadmapStore.keys().next().value;
    if (oldestKey) {
      roadmapStore.delete(oldestKey);
    }
  }
  roadmapStore.set(roadmap.roadmapId, roadmap);
}

export function getRoadmapById(roadmapId: string): CareerRoadmap | undefined {
  return roadmapStore.get(roadmapId);
}

export function listRecentRoadmapSummaries(): Array<{
  roadmapId: string;
  careerGoal: string;
  studentName: string;
  educationStage: string;
  estimatedTotalWeeks: number;
  generatedAt: string;
}> {
  return Array.from(roadmapStore.values())
    .reverse()
    .map((rm) => ({
      roadmapId: rm.roadmapId,
      careerGoal: rm.careerGoal,
      studentName: rm.studentName,
      educationStage: rm.educationStage,
      estimatedTotalWeeks: rm.estimatedTotalWeeks,
      generatedAt: rm.generatedAt,
    }));
}
