import type { CareerRoadmap } from "../shared/roadmapTypes.ts";

interface RoadmapViewProps {
  roadmap: CareerRoadmap;
}

export function RoadmapView({ roadmap }: RoadmapViewProps) {
  const totalSkills = roadmap.phases.reduce(
    (sum, phase) => sum + phase.skillSteps.length,
    0
  );
  const totalProjects = roadmap.phases.reduce(
    (sum, phase) => sum + phase.projectMilestones.length,
    0
  );

  return (
    <div className="space-y-8">
      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-2">
          <span>{roadmap.studentName}</span>
          <span aria-hidden="true">·</span>
          <span className="capitalize">
            {roadmap.educationStage.replace("_", " ")}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{roadmap.roadmapId}</span>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 tracking-tight text-balance">
          {roadmap.careerGoal}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed mt-2 max-w-3xl">
          {roadmap.executiveSummary}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-6 pt-5 border-t border-slate-200">
          <div>
            <div className="text-xs text-slate-500">Total Duration</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {roadmap.estimatedTotalWeeks} weeks
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Phases</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {roadmap.phases.length}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Skill Steps</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {totalSkills}
            </div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Project Milestones</div>
            <div className="text-lg font-semibold text-slate-900 tabular-nums mt-0.5">
              {totalProjects}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Readiness & Skill-Gap Analysis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
              Current Profile Fit
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {roadmap.readinessAssessment.currentMatchSummary}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
              Priority Skill Gaps
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-700">
              {roadmap.readinessAssessment.keySkillGaps.map((gap, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-slate-400 font-mono text-xs mt-0.5 tabular-nums">
                    {String(i + 1).padStart(2, "0")}.
                  </span>
                  <span>{gap}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
              Recommended Entry Track
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {roadmap.readinessAssessment.recommendedEntryTrack}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-baseline justify-between">
          <h2 className="text-base font-semibold text-slate-900">
            Execution Phases
          </h2>
          <span className="text-xs text-slate-500">
            Skill-building steps & project milestones
          </span>
        </div>

        {roadmap.phases.map((phase) => (
          <div
            key={phase.phaseNumber}
            className="bg-white border border-slate-200 rounded-xl p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-slate-200">
              <div>
                <div className="text-xs font-medium text-blue-600 mb-1">
                  Phase {String(phase.phaseNumber).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-semibold text-slate-900">
                  {phase.title}
                </h3>
                <p className="text-sm text-slate-600 mt-1">{phase.objective}</p>
              </div>
              <div className="text-xs font-mono tabular-nums text-slate-600 shrink-0">
                {phase.durationWeeks} weeks
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-semibold text-slate-500 mb-3">
                Skill-Building Steps
              </h4>
              <div className="divide-y divide-slate-200">
                {phase.skillSteps.map((step) => (
                  <div key={step.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold text-sm text-slate-900">
                        {step.skillName}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className="capitalize">{step.priority}</span>
                        <span aria-hidden="true">·</span>
                        <span className="capitalize">
                          {step.category.replace("_", " ")}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Target: {step.targetLevel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700">
                          {step.estimatedHours}h
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 mt-1.5">
                      {step.whyItMatters}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 text-xs">
                      <div>
                        <span className="font-semibold text-slate-700">
                          Topics:{" "}
                        </span>
                        <span className="text-slate-600">
                          {step.actionableTopics.join(" · ")}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-slate-700">
                          Practice Task:{" "}
                        </span>
                        <span className="text-slate-600">
                          {step.practiceTask}
                        </span>
                      </div>
                    </div>

                    <div className="mt-2 text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">
                        Resources:{" "}
                      </span>
                      {step.recommendedResources.join(" · ")}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-200">
              <h4 className="text-xs font-semibold text-slate-500 mb-3">
                Project Milestones
              </h4>
              <div className="divide-y divide-slate-200">
                {phase.projectMilestones.map((project) => (
                  <div key={project.id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="font-semibold text-sm text-slate-900">
                        {project.title}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                        <span className="capitalize">{project.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono text-slate-700">
                          {project.estimatedHours}h
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 mt-1.5">
                      {project.description}
                    </p>

                    <div className="mt-2.5 text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">
                        Skills Applied:{" "}
                      </span>
                      {project.skillsApplied.join(" · ")}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3 text-xs">
                      <div>
                        <div className="font-semibold text-slate-700 mb-1">
                          Deliverables
                        </div>
                        <ul className="space-y-1 text-slate-600 list-disc list-inside">
                          {project.deliverables.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="font-semibold text-slate-700 mb-1">
                          Acceptance Criteria
                        </div>
                        <ul className="space-y-1 text-slate-600 list-disc list-inside">
                          {project.acceptanceCriteria.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-2.5 text-xs text-slate-600">
                      <span className="font-semibold text-slate-700">
                        GitHub Showcase Tip:{" "}
                      </span>
                      {project.githubShowcaseTip}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Certification Recommendations
        </h2>
        <div className="divide-y divide-slate-200">
          {roadmap.certificationRecommendations.map((cert) => (
            <div key={cert.id} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="text-sm font-semibold text-slate-900">
                  {cert.name}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span>{cert.provider}</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{cert.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>Phase {cert.recommendedAtPhase}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-slate-700">
                    {cert.estimatedHours}h
                  </span>
                </div>
              </div>

              <p className="text-sm text-slate-600 mt-1.5">
                {cert.relevanceReason}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-500">
                <span>
                  {cert.isFreeOrAuditAvailable
                    ? "Free / Audit option available"
                    : "Paid credential"}
                </span>
                <span aria-hidden="true">·</span>
                <span>{cert.estimatedCostNote}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-600">
                  Search: &ldquo;{cert.officialSearchQuery}&rdquo;
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-base font-semibold text-slate-900 mb-4">
          Alternative Pathways
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {roadmap.alternativePathways.map((alt, idx) => (
            <div key={idx} className="border-t border-slate-100 pt-3">
              <h3 className="text-sm font-semibold text-slate-900">
                {alt.title}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{alt.description}</p>
              <p className="text-xs text-slate-500 mt-2">
                <span className="font-semibold text-slate-700">
                  Transition Tip:{" "}
                </span>
                {alt.transitionTip}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
