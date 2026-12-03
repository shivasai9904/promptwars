import type { CareerGoalInput, StudentProfile } from "./roadmapTypes.ts";

export interface StudentPreset {
  label: string;
  subtitle: string;
  profile: StudentProfile;
  goal: CareerGoalInput;
}

export const STUDENT_PRESETS: StudentPreset[] = [
  {
    label: "2nd-Year CS Student",
    subtitle: "Targeting an AI/ML Engineering Internship",
    profile: {
      id: "stu_aarav_01",
      fullName: "Aarav Sharma",
      educationStage: "undergraduate",
      currentStreamOrMajor: "B.Tech Computer Science (Semester 4)",
      interests: [
        "Applied AI",
        "Backend APIs",
        "Developer Tools",
        "Open Source",
      ],
      currentSkills: [
        { name: "Python", proficiency: "intermediate" },
        { name: "Data Structures", proficiency: "intermediate" },
        { name: "HTML/CSS", proficiency: "intermediate" },
        { name: "Git", proficiency: "beginner" },
      ],
      completedProjects: [
        "CLI expense tracker in Python",
        "Static college club landing page",
      ],
      weeklyHoursAvailable: 14,
      targetTimelineMonths: 6,
      learningStyle: "project_first",
      constraints:
        "Balancing semester coursework; prefer free or student-discounted certifications and buildable GitHub projects.",
    },
    goal: {
      targetRole: "Machine Learning & AI Application Engineer",
      targetIndustry: "SaaS & Developer Platforms",
      focusArea: "LLM workflows, RAG pipelines, and model evaluation",
      preferredOutcome: "internship",
    },
  },
  {
    label: "Class 10 Stream Explorer",
    subtitle: "Exploring Robotics & Embedded Systems",
    profile: {
      id: "stu_meera_02",
      fullName: "Meera Nair",
      educationStage: "class_10",
      currentStreamOrMajor: "Class 10 CBSE (Science & Maths)",
      interests: [
        "Robotics",
        "Physics",
        "Hardware Tinkering",
        "Problem Solving",
      ],
      currentSkills: [
        { name: "Scratch / Logic", proficiency: "intermediate" },
        { name: "Basic Python", proficiency: "beginner" },
        { name: "High School Mathematics", proficiency: "intermediate" },
      ],
      completedProjects: ["Line-following robot kit at school science fair"],
      weeklyHoursAvailable: 8,
      targetTimelineMonths: 12,
      learningStyle: "balanced",
      constraints:
        "Needs guidance on Class 11-12 subject choices, competitive exams, and beginner-friendly STEM projects without burnout.",
    },
    goal: {
      targetRole: "Robotics & Embedded Systems Engineer",
      targetIndustry: "Autonomous Systems & Hardware",
      focusArea: "Stream selection, foundational C++/Python, and microcontroller prototyping",
      preferredOutcome: "higher_studies",
    },
  },
  {
    label: "Commerce Graduate",
    subtitle: "Transitioning into Product Analytics",
    profile: {
      id: "stu_rohan_03",
      fullName: "Rohan Verma",
      educationStage: "graduate",
      currentStreamOrMajor: "B.Com (Hons) Finance & Accounting",
      interests: [
        "Business Metrics",
        "Consumer Apps",
        "Data Storytelling",
        "Fintech",
      ],
      currentSkills: [
        { name: "Microsoft Excel", proficiency: "advanced" },
        { name: "Financial Modeling", proficiency: "intermediate" },
        { name: "SQL", proficiency: "beginner" },
      ],
      completedProjects: [
        "Quarterly retail sales variance dashboard in Excel",
      ],
      weeklyHoursAvailable: 18,
      targetTimelineMonths: 5,
      learningStyle: "structured_courses",
      constraints:
        "Non-CS degree; needs high-signal portfolio case studies and industry-recognized certifications to pass recruiter screening.",
    },
    goal: {
      targetRole: "Product & Business Data Analyst",
      targetIndustry: "Fintech & Consumer Tech",
      focusArea: "SQL, BI dashboards, A/B testing, and funnel metrics",
      preferredOutcome: "entry_level_job",
    },
  },
];
