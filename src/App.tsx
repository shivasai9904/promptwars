import { useState } from "react";
import { Check, Copy } from "lucide-react";
import type {
  CareerGoalInput,
  CareerRoadmap,
  StudentProfile,
} from "./shared/roadmapTypes.ts";
import { STUDENT_PRESETS } from "./shared/sampleProfiles.ts";
import { ProfileForm } from "./components/ProfileForm.tsx";
import { RoadmapView } from "./components/RoadmapView.tsx";
import { ArchitecturePanel } from "./components/ArchitecturePanel.tsx";

type ActiveTab = "roadmap" | "json" | "architecture";

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() =>
    structuredClone(STUDENT_PRESETS[0].profile)
  );
  const [goal, setGoal] = useState<CareerGoalInput>(() =>
    structuredClone(STUDENT_PRESETS[0].goal)
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>("roadmap");
  const [roadmap, setRoadmap] = useState<CareerRoadmap | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/roadmap/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, goal }),
      });

      const data = await response.json();
      if (!response.ok || !data.roadmap) {
        const detailText = Array.isArray(data.details)
          ? ` (${data.details
              .map((d: { field: string; message: string }) => `${d.field}: ${d.message}`)
              .join(", ")})`
          : "";
        throw new Error(
          `${data.error || "Failed to generate roadmap."}${detailText}`
        );
      }

      setRoadmap(data.roadmap as CareerRoadmap);
      if (activeTab === "architecture") {
        setActiveTab("roadmap");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unexpected error generating roadmap."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyJson = async () => {
    if (!roadmap) return;
    await navigator.clipboard.writeText(JSON.stringify(roadmap, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 1800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-8">
        <a
          href="/"
          className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          CareerOS Engine
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => setActiveTab("roadmap")}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "roadmap"
                ? "text-slate-900 underline underline-offset-4"
                : "hover:text-slate-900"
            }`}
          >
            Roadmap View
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("json")}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "json"
                ? "text-slate-900 underline underline-offset-4"
                : "hover:text-slate-900"
            }`}
          >
            JSON Output
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("architecture")}
            className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === "architecture"
                ? "text-slate-900 underline underline-offset-4"
                : "hover:text-slate-900"
            }`}
          >
            Backend Architecture
          </button>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isGenerating ? "Generating..." : "Generate Roadmap"}
          </button>
        </div>
      </header>

      <div className="md:hidden bg-white border-b border-slate-200 px-4 py-2 flex items-center gap-2 overflow-x-auto">
        {(
          [
            { id: "roadmap", label: "Roadmap View" },
            { id: "json", label: "JSON Output" },
            { id: "architecture", label: "Backend Architecture" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 ${
              activeTab === tab.id
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-6 items-start">
        <ProfileForm
          profile={profile}
          goal={goal}
          onProfileChange={setProfile}
          onGoalChange={setGoal}
          onGenerate={handleGenerate}
          isGenerating={isGenerating}
        />

        <section className="min-w-0 space-y-5">
          {error && (
            <div
              role="alert"
              className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-4 py-3 text-sm"
            >
              <span className="font-semibold">Error: </span>
              {error}
            </div>
          )}

          {activeTab === "architecture" ? (
            <ArchitecturePanel />
          ) : isGenerating ? (
            <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-4 animate-pulse">
              <div className="h-5 bg-slate-200 rounded w-1/3" />
              <div className="h-4 bg-slate-100 rounded w-3/4" />
              <div className="h-4 bg-slate-100 rounded w-2/3" />
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="h-20 bg-slate-100 rounded-lg" />
                <div className="h-20 bg-slate-100 rounded-lg" />
                <div className="h-20 bg-slate-100 rounded-lg" />
              </div>
            </div>
          ) : !roadmap ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <h2 className="text-lg font-semibold text-slate-900">
                Career Roadmap Engine Ready
              </h2>
              <p className="text-sm text-slate-600 max-w-lg mx-auto mt-2">
                Select a student preset or customize the profile and target
                career goal on the left, then generate a structured JSON roadmap
                with skill steps, project milestones, and certifications.
              </p>
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
                >
                  Generate Sample Roadmap
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("architecture")}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  Inspect Backend Schema
                </button>
              </div>
            </div>
          ) : activeTab === "json" ? (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900">
                    Generated JSON Payload
                  </h2>
                  <p className="text-xs text-slate-500 font-mono">
                    POST /api/roadmap/generate · {roadmap.roadmapId}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                >
                  {copiedJson ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy JSON
                    </>
                  )}
                </button>
              </div>
              <pre className="bg-slate-950 text-slate-100 p-5 text-xs font-mono overflow-x-auto leading-relaxed max-h-[75vh]">
                {JSON.stringify(roadmap, null, 2)}
              </pre>
            </div>
          ) : (
            <RoadmapView roadmap={roadmap} />
          )}
        </section>
      </main>
    </div>
  );
}
