const STUDENT_PROFILE_INTERFACE = `export interface StudentProfile {
  id: string;
  fullName: string;
  educationStage:
    | "class_10"
    | "class_12"
    | "undergraduate"
    | "postgraduate"
    | "graduate"
    | "career_switcher";
  currentStreamOrMajor: string;
  interests: string[];
  currentSkills: Array<{
    name: string;
    proficiency: "beginner" | "intermediate" | "advanced";
  }>;
  completedProjects: string[];
  weeklyHoursAvailable: number; // 1..70
  targetTimelineMonths: number; // 1..48
  learningStyle:
    | "project_first"
    | "structured_courses"
    | "balanced"
    | "research_oriented";
  constraints?: string;
}

export interface CareerGoalInput {
  targetRole: string;
  targetIndustry?: string;
  focusArea?: string;
  preferredOutcome:
    | "internship"
    | "entry_level_job"
    | "higher_studies"
    | "freelance_or_startup";
}`;

const ENGINE_FLOW = [
  {
    layer: "01. API Entry & Validation",
    file: "server/routes/roadmapRoutes.ts",
    detail:
      "POST /api/roadmap/generate validates the incoming { profile, goal } JSON payload using Zod (GenerateRoadmapRequestSchema) and returns structured 400 validation diagnostics on malformed inputs.",
  },
  {
    layer: "02. AI Roadmap Engine Service",
    file: "server/services/roadmapEngine.ts",
    detail:
      "generateCareerRoadmap(profile, goal) invokes Gemini (gemini-4-hydrogen) with a strict @google/genai Type responseSchema, exponential backoff retry logic, and Zod post-parse verification.",
  },
  {
    layer: "03. Server-Side AI Client",
    file: "server/ai/geminiClient.ts",
    detail:
      "Initializes a singleton GoogleGenAI client exclusively on the Node.js server using process.env.GEMINI_API_KEY so credentials never enter browser bundles.",
  },
  {
    layer: "04. Roadmap Repository & Error Middleware",
    file: "server/store/roadmapStore.ts · server/middleware/errorHandler.ts",
    detail:
      "Caches generated roadmaps by ID for GET /api/roadmap/:id retrieval and maps upstream AI/rate-limit/key errors into clean HTTP status responses.",
  },
];

export function ArchitecturePanel() {
  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-1">
          Backend Architecture Overview
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Layered Express + TypeScript architecture separating request validation,
          AI schema generation, credential isolation, and roadmap persistence.
        </p>

        <div className="divide-y divide-slate-200">
          {ENGINE_FLOW.map((item) => (
            <div key={item.layer} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.layer}
                </h3>
                <code className="text-xs font-mono text-slate-500">
                  {item.file}
                </code>
              </div>
              <p className="text-sm text-slate-600 mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-1">
          StudentProfile & CareerGoalInput Data Structure
        </h2>
        <p className="text-sm text-slate-600 mb-4">
          Shared contract defined in{" "}
          <code className="font-mono text-xs text-slate-800">
            src/shared/roadmapTypes.ts
          </code>{" "}
          and enforced at runtime with Zod.
        </p>
        <pre className="bg-slate-950 text-slate-100 rounded-lg p-4 text-xs font-mono overflow-x-auto leading-relaxed">
          {STUDENT_PROFILE_INTERFACE}
        </pre>
      </section>
    </div>
  );
}
