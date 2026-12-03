import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type {
  CareerGoalInput,
  EducationStage,
  LearningStyle,
  PreferredOutcome,
  SkillProficiency,
  StudentProfile,
} from "../shared/roadmapTypes.ts";
import { STUDENT_PRESETS } from "../shared/sampleProfiles.ts";

interface ProfileFormProps {
  profile: StudentProfile;
  goal: CareerGoalInput;
  onProfileChange: (next: StudentProfile) => void;
  onGoalChange: (next: CareerGoalInput) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

const EDUCATION_STAGES: Array<{ value: EducationStage; label: string }> = [
  { value: "class_10", label: "Class 10" },
  { value: "class_12", label: "Class 11-12 / Intermediate" },
  { value: "undergraduate", label: "Undergraduate (College)" },
  { value: "postgraduate", label: "Postgraduate" },
  { value: "graduate", label: "Fresh Graduate" },
  { value: "career_switcher", label: "Career Switcher" },
];

const LEARNING_STYLES: Array<{ value: LearningStyle; label: string }> = [
  { value: "project_first", label: "Project-First (Hands-on)" },
  { value: "structured_courses", label: "Structured Courses" },
  { value: "balanced", label: "Balanced Mix" },
  { value: "research_oriented", label: "Research & Theory" },
];

const PREFERRED_OUTCOMES: Array<{ value: PreferredOutcome; label: string }> = [
  { value: "internship", label: "Land an Internship" },
  { value: "entry_level_job", label: "First Full-Time Role" },
  { value: "higher_studies", label: "Stream / Higher Studies" },
  { value: "freelance_or_startup", label: "Build / Freelance" },
];

export function ProfileForm({
  profile,
  goal,
  onProfileChange,
  onGoalChange,
  onGenerate,
  isGenerating,
}: ProfileFormProps) {
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillLevel, setNewSkillLevel] =
    useState<SkillProficiency>("beginner");
  const [newInterest, setNewInterest] = useState("");
  const [newProject, setNewProject] = useState("");

  const applyPreset = (index: number) => {
    const preset = STUDENT_PRESETS[index];
    if (!preset) return;
    onProfileChange(structuredClone(preset.profile));
    onGoalChange(structuredClone(preset.goal));
  };

  const addSkill = () => {
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    onProfileChange({
      ...profile,
      currentSkills: [
        ...profile.currentSkills,
        { name: trimmed, proficiency: newSkillLevel },
      ],
    });
    setNewSkillName("");
  };

  const removeSkill = (idx: number) => {
    onProfileChange({
      ...profile,
      currentSkills: profile.currentSkills.filter((_, i) => i !== idx),
    });
  };

  const addInterest = () => {
    const trimmed = newInterest.trim();
    if (!trimmed) return;
    onProfileChange({
      ...profile,
      interests: [...profile.interests, trimmed],
    });
    setNewInterest("");
  };

  const removeInterest = (idx: number) => {
    if (profile.interests.length <= 1) return;
    onProfileChange({
      ...profile,
      interests: profile.interests.filter((_, i) => i !== idx),
    });
  };

  const addProject = () => {
    const trimmed = newProject.trim();
    if (!trimmed) return;
    onProfileChange({
      ...profile,
      completedProjects: [...profile.completedProjects, trimmed],
    });
    setNewProject("");
  };

  const removeProject = (idx: number) => {
    onProfileChange({
      ...profile,
      completedProjects: profile.completedProjects.filter((_, i) => i !== idx),
    });
  };

  return (
    <aside className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col gap-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-slate-900">
            Sample Student Presets
          </h2>
          <span className="text-xs text-slate-500">Quick fill</span>
        </div>
        <div className="grid grid-cols-1 gap-1.5">
          {STUDENT_PRESETS.map((preset, idx) => {
            const isSelected = profile.id === preset.profile.id;
            return (
              <button
                key={preset.profile.id}
                type="button"
                onClick={() => applyPreset(idx)}
                className={`text-left px-3 py-2 rounded-lg border transition-colors ${
                  isSelected
                    ? "bg-blue-50/70 border-blue-200 text-slate-900"
                    : "bg-slate-50/60 border-slate-200 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <div className="text-xs font-semibold truncate">
                  {preset.label}
                </div>
                <div className="text-xs text-slate-500 truncate mt-0.5">
                  {preset.subtitle}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-slate-200 pt-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Target Career Goal
        </h2>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Target Role
          </label>
          <input
            type="text"
            value={goal.targetRole}
            onChange={(e) =>
              onGoalChange({ ...goal, targetRole: e.target.value })
            }
            placeholder="e.g. Machine Learning Engineer"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Industry
            </label>
            <input
              type="text"
              value={goal.targetIndustry ?? ""}
              onChange={(e) =>
                onGoalChange({ ...goal, targetIndustry: e.target.value })
              }
              placeholder="e.g. Fintech"
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Outcome
            </label>
            <select
              value={goal.preferredOutcome}
              onChange={(e) =>
                onGoalChange({
                  ...goal,
                  preferredOutcome: e.target.value as PreferredOutcome,
                })
              }
              className="w-full px-2.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              {PREFERRED_OUTCOMES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Focus Area
          </label>
          <input
            type="text"
            value={goal.focusArea ?? ""}
            onChange={(e) =>
              onGoalChange({ ...goal, focusArea: e.target.value })
            }
            placeholder="e.g. Backend APIs and system design"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-5 space-y-4">
        <h2 className="text-sm font-semibold text-slate-900">
          Student Profile Input
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Student Name
            </label>
            <input
              type="text"
              value={profile.fullName}
              onChange={(e) =>
                onProfileChange({ ...profile, fullName: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Education Stage
            </label>
            <select
              value={profile.educationStage}
              onChange={(e) =>
                onProfileChange({
                  ...profile,
                  educationStage: e.target.value as EducationStage,
                })
              }
              className="w-full px-2.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            >
              {EDUCATION_STAGES.map((stage) => (
                <option key={stage.value} value={stage.value}>
                  {stage.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Current Stream or Major
          </label>
          <input
            type="text"
            value={profile.currentStreamOrMajor}
            onChange={(e) =>
              onProfileChange({
                ...profile,
                currentStreamOrMajor: e.target.value,
              })
            }
            className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Weekly Hours
            </label>
            <input
              type="number"
              min={1}
              max={70}
              value={profile.weeklyHoursAvailable}
              onChange={(e) =>
                onProfileChange({
                  ...profile,
                  weeklyHoursAvailable: Math.max(
                    1,
                    Math.min(70, Number(e.target.value) || 1)
                  ),
                })
              }
              className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Timeline (Months)
            </label>
            <input
              type="number"
              min={1}
              max={48}
              value={profile.targetTimelineMonths}
              onChange={(e) =>
                onProfileChange({
                  ...profile,
                  targetTimelineMonths: Math.max(
                    1,
                    Math.min(48, Number(e.target.value) || 1)
                  ),
                })
              }
              className="w-full px-3 py-2 text-sm tabular-nums bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Learning Style
          </label>
          <select
            value={profile.learningStyle}
            onChange={(e) =>
              onProfileChange({
                ...profile,
                learningStyle: e.target.value as LearningStyle,
              })
            }
            className="w-full px-2.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          >
            {LEARNING_STYLES.map((style) => (
              <option key={style.value} value={style.value}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Current Skills
          </label>
          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg mb-2">
            {profile.currentSkills.length === 0 ? (
              <div className="px-3 py-2 text-xs text-slate-500">
                No existing skills added.
              </div>
            ) : (
              profile.currentSkills.map((skill, idx) => (
                <div
                  key={`${skill.name}-${idx}`}
                  className="flex items-center justify-between px-3 py-1.5 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-medium text-slate-800 truncate">
                      {skill.name}
                    </span>
                    <span className="text-slate-400" aria-hidden="true">
                      /
                    </span>
                    <span className="text-slate-500 capitalize">
                      {skill.proficiency}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeSkill(idx)}
                    aria-label={`Remove ${skill.name}`}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Add skill"
              className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <select
              value={newSkillLevel}
              onChange={(e) =>
                setNewSkillLevel(e.target.value as SkillProficiency)
              }
              className="px-2 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
            <button
              type="button"
              onClick={addSkill}
              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
              aria-label="Add skill"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Interests
          </label>
          <div className="space-y-1 mb-2">
            {profile.interests.map((interest, idx) => (
              <div
                key={`${interest}-${idx}`}
                className="flex items-center justify-between text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
              >
                <span className="text-slate-700 truncate">{interest}</span>
                {profile.interests.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeInterest(idx)}
                    aria-label={`Remove ${interest}`}
                    className="text-slate-400 hover:text-red-600 ml-2"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addInterest();
                }
              }}
              placeholder="Add interest"
              className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={addInterest}
              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
              aria-label="Add interest"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Completed Projects
          </label>
          <div className="space-y-1 mb-2">
            {profile.completedProjects.map((proj, idx) => (
              <div
                key={`${proj}-${idx}`}
                className="flex items-center justify-between text-xs px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-md"
              >
                <span className="text-slate-700 truncate">{proj}</span>
                <button
                  type="button"
                  onClick={() => removeProject(idx)}
                  aria-label={`Remove ${proj}`}
                  className="text-slate-400 hover:text-red-600 ml-2"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-1.5">
            <input
              type="text"
              value={newProject}
              onChange={(e) => setNewProject(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addProject();
                }
              }}
              placeholder="Add completed project"
              className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
            />
            <button
              type="button"
              onClick={addProject}
              className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
              aria-label="Add project"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Constraints & Context
          </label>
          <textarea
            rows={2}
            value={profile.constraints ?? ""}
            onChange={(e) =>
              onProfileChange({ ...profile, constraints: e.target.value })
            }
            placeholder="Budget limits, exam schedules, or resource preferences"
            className="w-full px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>
      </div>

      <button
        type="button"
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
      >
        {isGenerating ? "Generating Roadmap..." : "Generate Career Roadmap"}
      </button>
    </aside>
  );
}
