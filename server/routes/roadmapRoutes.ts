import { Router, type NextFunction, type Request, type Response } from "express";
import { GenerateRoadmapRequestSchema } from "../../src/shared/roadmapTypes.ts";
import { STUDENT_PRESETS } from "../../src/shared/sampleProfiles.ts";
import { generateCareerRoadmap } from "../services/roadmapEngine.ts";
import {
  getRoadmapById,
  listRecentRoadmapSummaries,
  saveRoadmap,
} from "../store/roadmapStore.ts";

export const roadmapRouter = Router();

roadmapRouter.get("/schema", (_req: Request, res: Response) => {
  res.json({
    engine: "Career Roadmap Engine",
    endpoints: [
      {
        method: "POST",
        path: "/api/roadmap/generate",
        description:
          "Validates a StudentProfile and CareerGoalInput and generates a personalized JSON CareerRoadmap.",
      },
      {
        method: "GET",
        path: "/api/roadmap/recent",
        description: "Lists summaries of recently generated roadmaps in this session.",
      },
      {
        method: "GET",
        path: "/api/roadmap/:id",
        description: "Retrieves a previously generated CareerRoadmap by roadmapId.",
      },
    ],
    studentProfileFields: {
      id: "string (unique identifier)",
      fullName: "string",
      educationStage:
        "class_10 | class_12 | undergraduate | postgraduate | graduate | career_switcher",
      currentStreamOrMajor: "string",
      interests: "string[]",
      currentSkills: "Array<{ name: string; proficiency: 'beginner' | 'intermediate' | 'advanced' }>",
      completedProjects: "string[]",
      weeklyHoursAvailable: "integer (1..70)",
      targetTimelineMonths: "integer (1..48)",
      learningStyle:
        "project_first | structured_courses | balanced | research_oriented",
      constraints: "string (optional)",
    },
    careerGoalFields: {
      targetRole: "string",
      targetIndustry: "string (optional)",
      focusArea: "string (optional)",
      preferredOutcome:
        "internship | entry_level_job | higher_studies | freelance_or_startup",
    },
    samplePresets: STUDENT_PRESETS,
  });
});

roadmapRouter.get("/recent", (_req: Request, res: Response) => {
  res.json({ items: listRecentRoadmapSummaries() });
});

roadmapRouter.post(
  "/generate",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = GenerateRoadmapRequestSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: "Invalid request payload.",
          code: "VALIDATION_ERROR",
          details: parsed.error.issues.map((issue) => ({
            field: issue.path.join("."),
            message: issue.message,
          })),
        });
        return;
      }

      const { profile, goal } = parsed.data;
      const roadmap = await generateCareerRoadmap(profile, goal);
      saveRoadmap(roadmap);

      res.status(200).json({
        success: true,
        roadmap,
      });
    } catch (err) {
      next(err);
    }
  }
);

roadmapRouter.get("/:id", (req: Request, res: Response) => {
  const id = String(req.params.id || "").trim();
  if (!/^rm_[a-zA-Z0-9_-]{4,32}$/.test(id)) {
    res.status(400).json({
      error: "Invalid roadmap ID format.",
      code: "INVALID_ID",
    });
    return;
  }

  const roadmap = getRoadmapById(id);
  if (!roadmap) {
    res.status(404).json({
      error: "Roadmap not found.",
      code: "NOT_FOUND",
    });
    return;
  }

  res.json({ success: true, roadmap });
});
