import crypto from "node:crypto";
import { ThinkingLevel, Type, type Schema } from "@google/genai";
import { getGeminiClient } from "../ai/geminiClient.ts";
import {
  CareerRoadmapPayloadSchema,
  type CareerGoalInput,
  type CareerRoadmap,
  type StudentProfile,
} from "../../src/shared/roadmapTypes.ts";

export const ROADMAP_MODEL = "gemini-4-hydrogen";

export class RoadmapEngineError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode = 500, code = "ROADMAP_ENGINE_ERROR") {
    super(message);
    this.name = "RoadmapEngineError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

const ROADMAP_RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    careerGoal: {
      type: Type.STRING,
      description: "Normalized, clear statement of the student's target career goal.",
    },
    executiveSummary: {
      type: Type.STRING,
      description:
        "2-3 sentence personalized summary connecting the student's current background to the target role.",
    },
    estimatedTotalWeeks: {
      type: Type.INTEGER,
      description:
        "Total realistic weeks required based on weeklyHoursAvailable and targetTimelineMonths.",
    },
    readinessAssessment: {
      type: Type.OBJECT,
      properties: {
        currentMatchSummary: {
          type: Type.STRING,
          description:
            "Assessment of how the student's existing skills and projects support this goal.",
        },
        keySkillGaps: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Specific missing competencies required for the target career goal.",
        },
        recommendedEntryTrack: {
          type: Type.STRING,
          description:
            "Best immediate next step (e.g., stream choice, summer internship prep, or capstone sprint).",
        },
      },
      required: ["currentMatchSummary", "keySkillGaps", "recommendedEntryTrack"],
    },
    phases: {
      type: Type.ARRAY,
      description: "3 to 4 sequential learning and building phases.",
      items: {
        type: Type.OBJECT,
        properties: {
          phaseNumber: { type: Type.INTEGER },
          title: { type: Type.STRING },
          durationWeeks: { type: Type.INTEGER },
          objective: { type: Type.STRING },
          skillSteps: {
            type: Type.ARRAY,
            description: "2 to 4 concrete skill-building steps in this phase.",
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                skillName: { type: Type.STRING },
                category: {
                  type: Type.STRING,
                  enum: ["core", "tooling", "domain", "soft_skill"],
                },
                priority: {
                  type: Type.STRING,
                  enum: ["critical", "recommended", "stretch"],
                },
                targetLevel: {
                  type: Type.STRING,
                  enum: ["beginner", "intermediate", "advanced"],
                },
                estimatedHours: { type: Type.INTEGER },
                whyItMatters: { type: Type.STRING },
                actionableTopics: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                practiceTask: { type: Type.STRING },
                recommendedResources: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                "id",
                "skillName",
                "category",
                "priority",
                "targetLevel",
                "estimatedHours",
                "whyItMatters",
                "actionableTopics",
                "practiceTask",
                "recommendedResources",
              ],
            },
          },
          projectMilestones: {
            type: Type.ARRAY,
            description: "1 to 2 hands-on project milestones in this phase.",
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                difficulty: {
                  type: Type.STRING,
                  enum: ["starter", "intermediate", "capstone"],
                },
                estimatedHours: { type: Type.INTEGER },
                description: { type: Type.STRING },
                skillsApplied: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                deliverables: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                acceptanceCriteria: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                githubShowcaseTip: { type: Type.STRING },
              },
              required: [
                "id",
                "title",
                "difficulty",
                "estimatedHours",
                "description",
                "skillsApplied",
                "deliverables",
                "acceptanceCriteria",
                "githubShowcaseTip",
              ],
            },
          },
        },
        required: [
          "phaseNumber",
          "title",
          "durationWeeks",
          "objective",
          "skillSteps",
          "projectMilestones",
        ],
      },
    },
    certificationRecommendations: {
      type: Type.ARRAY,
      description: "2 to 4 relevant, verifiable certifications or credentials.",
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          name: { type: Type.STRING },
          provider: { type: Type.STRING },
          level: {
            type: Type.STRING,
            enum: ["foundational", "associate", "professional"],
          },
          isFreeOrAuditAvailable: { type: Type.BOOLEAN },
          estimatedCostNote: { type: Type.STRING },
          estimatedHours: { type: Type.INTEGER },
          recommendedAtPhase: { type: Type.INTEGER },
          relevanceReason: { type: Type.STRING },
          officialSearchQuery: { type: Type.STRING },
        },
        required: [
          "id",
          "name",
          "provider",
          "level",
          "isFreeOrAuditAvailable",
          "estimatedCostNote",
          "estimatedHours",
          "recommendedAtPhase",
          "relevanceReason",
          "officialSearchQuery",
        ],
      },
    },
    alternativePathways: {
      type: Type.ARRAY,
      description: "2 adjacent or backup career pathways based on the student's interests.",
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          transitionTip: { type: Type.STRING },
        },
        required: ["title", "description", "transitionTip"],
      },
    },
  },
  required: [
    "careerGoal",
    "executiveSummary",
    "estimatedTotalWeeks",
    "readinessAssessment",
    "phases",
    "certificationRecommendations",
    "alternativePathways",
  ],
};

function buildSystemInstruction(): string {
  return [
    "You are the CareerOS Roadmap Engine, a rigorous career architect for students and early-career learners.",
    "Generate a deeply personalized, realistic, JSON-structured career roadmap tailored strictly to the student's current education stage, existing skills, weekly time budget, target timeline, learning style, and constraints.",
    "Rules:",
    "1. Never give generic advice. Reference the student's existing skills, completed projects, and education stage directly.",
    "2. Keep weekly workloads realistic: total hours inside each phase must align with durationWeeks * weeklyHoursAvailable.",
    "3. If the student is in Class 10 or Class 12, include subject/stream/exam alignment and age-appropriate beginner milestones instead of senior-engineer prerequisites.",
    "4. Do not re-teach skills the student already knows at an intermediate/advanced level unless deepening them for the target role.",
    "5. Project milestones must produce tangible, portfolio-ready deliverables with clear acceptance criteria.",
    "6. Recommend only real, well-known certifications or recognized credentials (e.g., AWS, Google, Microsoft, Meta, DeepLearning.AI, freeCodeCamp, NPTEL/SWAYAM, Coursera) and accurately indicate whether free audit or financial aid exists.",
    "7. Use concise, scannable, non-fluffy engineering/career prose. Output strictly valid JSON matching the responseSchema.",
  ].join("\n");
}

function buildUserPrompt(profile: StudentProfile, goal: CareerGoalInput): string {
  const formattedSkills =
    profile.currentSkills.length > 0
      ? profile.currentSkills
          .map((s) => `${s.name} (${s.proficiency})`)
          .join(", ")
      : "None listed yet";

  const formattedProjects =
    profile.completedProjects.length > 0
      ? profile.completedProjects.join("; ")
      : "No completed projects yet";

  return JSON.stringify(
    {
      task: "Generate a personalized multi-phase JSON career roadmap with skill-building steps, project milestones, and certification recommendations.",
      studentProfile: {
        fullName: profile.fullName,
        educationStage: profile.educationStage,
        currentStreamOrMajor: profile.currentStreamOrMajor,
        interests: profile.interests,
        currentSkills: formattedSkills,
        completedProjects: formattedProjects,
        weeklyHoursAvailable: profile.weeklyHoursAvailable,
        targetTimelineMonths: profile.targetTimelineMonths,
        learningStyle: profile.learningStyle,
        constraints: profile.constraints ?? "None specified",
      },
      careerGoalInput: {
        targetRole: goal.targetRole,
        targetIndustry: goal.targetIndustry || "General / Open",
        focusArea: goal.focusArea || "Core competency across the role",
        preferredOutcome: goal.preferredOutcome,
      },
      outputGuidance: {
        phasesCount: "3 to 4 phases spanning the target timeline",
        certificationsCount: "2 to 4 high-signal certifications",
        alternativePathwaysCount: "2 realistic adjacent tracks",
      },
    },
    null,
    2
  );
}

function isRetryableError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  const msg = err.message.toLowerCase();
  return (
    msg.includes("429") ||
    msg.includes("503") ||
    msg.includes("unavailable") ||
    msg.includes("resource_exhausted") ||
    msg.includes("timeout")
  );
}

function mapGeminiError(err: unknown): RoadmapEngineError {
  if (err instanceof RoadmapEngineError) {
    return err;
  }

  const rawMessage = err instanceof Error ? err.message : "Unknown AI service error";
  const lower = rawMessage.toLowerCase();

  if (lower.includes("gemini_api_key is not configured")) {
    return new RoadmapEngineError(
      "GEMINI_API_KEY is missing on the server. Add it in Settings > Secrets.",
      503,
      "MISSING_API_KEY"
    );
  }
  if (lower.includes("api_key_invalid") || lower.includes("permission_denied") || lower.includes("403")) {
    return new RoadmapEngineError(
      "The configured Gemini API key was rejected. Verify your key in Settings > Secrets.",
      403,
      "INVALID_API_KEY"
    );
  }
  if (lower.includes("resource_exhausted") || lower.includes("429")) {
    return new RoadmapEngineError(
      "AI service quota temporarily exceeded. Please wait a moment and try again.",
      429,
      "RATE_LIMITED"
    );
  }
  if (lower.includes("not_found") || lower.includes("404")) {
    return new RoadmapEngineError(
      `Requested AI model '${ROADMAP_MODEL}' was not found or is unavailable.`,
      502,
      "MODEL_NOT_FOUND"
    );
  }

  return new RoadmapEngineError(
    `Failed to generate career roadmap: ${rawMessage}`,
    502,
    "AI_GENERATION_FAILED"
  );
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function generateCareerRoadmap(
  profile: StudentProfile,
  goal: CareerGoalInput
): Promise<CareerRoadmap> {
  const ai = getGeminiClient();
  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: ROADMAP_MODEL,
        contents: buildUserPrompt(profile, goal),
        config: {
          systemInstruction: buildSystemInstruction(),
          responseMimeType: "application/json",
          responseSchema: ROADMAP_RESPONSE_SCHEMA,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        throw new RoadmapEngineError(
          "AI service returned an empty roadmap payload.",
          502,
          "EMPTY_AI_RESPONSE"
        );
      }

      let parsedJson: unknown;
      try {
        parsedJson = JSON.parse(rawText);
      } catch {
        throw new RoadmapEngineError(
          "AI service returned malformed JSON that could not be parsed.",
          502,
          "MALFORMED_AI_JSON"
        );
      }

      const validation = CareerRoadmapPayloadSchema.safeParse(parsedJson);
      if (!validation.success) {
        const issueSummary = validation.error.issues
          .slice(0, 3)
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; ");
        throw new RoadmapEngineError(
          `AI output did not match the CareerRoadmap schema (${issueSummary}).`,
          502,
          "SCHEMA_MISMATCH"
        );
      }

      return {
        roadmapId: `rm_${crypto.randomUUID().slice(0, 12)}`,
        generatedAt: new Date().toISOString(),
        modelUsed: ROADMAP_MODEL,
        studentId: profile.id,
        studentName: profile.fullName,
        educationStage: profile.educationStage,
        ...validation.data,
      };
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts && isRetryableError(err)) {
        await sleep(500 * Math.pow(2, attempt - 1));
        continue;
      }
      throw mapGeminiError(err);
    }
  }

  throw mapGeminiError(lastError);
}
