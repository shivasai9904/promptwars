import { z } from "zod";

export const EducationStageSchema = z.enum([
  "class_10",
  "class_12",
  "undergraduate",
  "postgraduate",
  "graduate",
  "career_switcher",
]);

export type EducationStage = z.infer<typeof EducationStageSchema>;

export const SkillProficiencySchema = z.enum([
  "beginner",
  "intermediate",
  "advanced",
]);

export type SkillProficiency = z.infer<typeof SkillProficiencySchema>;

export const LearningStyleSchema = z.enum([
  "project_first",
  "structured_courses",
  "balanced",
  "research_oriented",
]);

export type LearningStyle = z.infer<typeof LearningStyleSchema>;

export const PreferredOutcomeSchema = z.enum([
  "internship",
  "entry_level_job",
  "higher_studies",
  "freelance_or_startup",
]);

export type PreferredOutcome = z.infer<typeof PreferredOutcomeSchema>;

export const StudentSkillSchema = z.object({
  name: z.string().trim().min(1).max(80),
  proficiency: SkillProficiencySchema,
});

export type StudentSkill = z.infer<typeof StudentSkillSchema>;

export const StudentProfileSchema = z.object({
  id: z.string().trim().min(1).max(80),
  fullName: z.string().trim().min(1).max(120),
  educationStage: EducationStageSchema,
  currentStreamOrMajor: z.string().trim().min(1).max(140),
  interests: z.array(z.string().trim().min(1).max(80)).min(1).max(12),
  currentSkills: z.array(StudentSkillSchema).max(20),
  completedProjects: z.array(z.string().trim().min(1).max(140)).max(15),
  weeklyHoursAvailable: z.number().int().min(1).max(70),
  targetTimelineMonths: z.number().int().min(1).max(48),
  learningStyle: LearningStyleSchema,
  constraints: z.string().trim().max(300).optional(),
});

export type StudentProfile = z.infer<typeof StudentProfileSchema>;

export const CareerGoalInputSchema = z.object({
  targetRole: z.string().trim().min(2).max(140),
  targetIndustry: z.string().trim().max(100).optional(),
  focusArea: z.string().trim().max(160).optional(),
  preferredOutcome: PreferredOutcomeSchema.default("entry_level_job"),
});

export type CareerGoalInput = z.infer<typeof CareerGoalInputSchema>;

export const GenerateRoadmapRequestSchema = z.object({
  profile: StudentProfileSchema,
  goal: CareerGoalInputSchema,
});

export type GenerateRoadmapRequest = z.infer<typeof GenerateRoadmapRequestSchema>;

export const SkillBuildingStepSchema = z.object({
  id: z.string().min(1),
  skillName: z.string().min(1),
  category: z.enum(["core", "tooling", "domain", "soft_skill"]),
  priority: z.enum(["critical", "recommended", "stretch"]),
  targetLevel: SkillProficiencySchema,
  estimatedHours: z.number().int().min(1),
  whyItMatters: z.string().min(1),
  actionableTopics: z.array(z.string().min(1)).min(1),
  practiceTask: z.string().min(1),
  recommendedResources: z.array(z.string().min(1)).min(1),
});

export type SkillBuildingStep = z.infer<typeof SkillBuildingStepSchema>;

export const ProjectMilestoneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  difficulty: z.enum(["starter", "intermediate", "capstone"]),
  estimatedHours: z.number().int().min(1),
  description: z.string().min(1),
  skillsApplied: z.array(z.string().min(1)).min(1),
  deliverables: z.array(z.string().min(1)).min(1),
  acceptanceCriteria: z.array(z.string().min(1)).min(1),
  githubShowcaseTip: z.string().min(1),
});

export type ProjectMilestone = z.infer<typeof ProjectMilestoneSchema>;

export const CertificationRecommendationSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  provider: z.string().min(1),
  level: z.enum(["foundational", "associate", "professional"]),
  isFreeOrAuditAvailable: z.boolean(),
  estimatedCostNote: z.string().min(1),
  estimatedHours: z.number().int().min(1),
  recommendedAtPhase: z.number().int().min(1),
  relevanceReason: z.string().min(1),
  officialSearchQuery: z.string().min(1),
});

export type CertificationRecommendation = z.infer<
  typeof CertificationRecommendationSchema
>;

export const RoadmapPhaseSchema = z.object({
  phaseNumber: z.number().int().min(1),
  title: z.string().min(1),
  durationWeeks: z.number().int().min(1),
  objective: z.string().min(1),
  skillSteps: z.array(SkillBuildingStepSchema).min(1),
  projectMilestones: z.array(ProjectMilestoneSchema).min(1),
});

export type RoadmapPhase = z.infer<typeof RoadmapPhaseSchema>;

export const AlternativePathwaySchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  transitionTip: z.string().min(1),
});

export type AlternativePathway = z.infer<typeof AlternativePathwaySchema>;

export const CareerRoadmapPayloadSchema = z.object({
  careerGoal: z.string().min(1),
  executiveSummary: z.string().min(1),
  estimatedTotalWeeks: z.number().int().min(1),
  readinessAssessment: z.object({
    currentMatchSummary: z.string().min(1),
    keySkillGaps: z.array(z.string().min(1)).min(1),
    recommendedEntryTrack: z.string().min(1),
  }),
  phases: z.array(RoadmapPhaseSchema).min(2),
  certificationRecommendations: z
    .array(CertificationRecommendationSchema)
    .min(1),
  alternativePathways: z.array(AlternativePathwaySchema).min(1),
});

export type CareerRoadmapPayload = z.infer<typeof CareerRoadmapPayloadSchema>;

export interface CareerRoadmap extends CareerRoadmapPayload {
  roadmapId: string;
  generatedAt: string;
  modelUsed: string;
  studentId: string;
  studentName: string;
  educationStage: EducationStage;
}
