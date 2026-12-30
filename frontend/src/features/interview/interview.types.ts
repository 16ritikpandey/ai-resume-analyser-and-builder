export interface Question {
    question: string
    intention: string
    answer: string
}

export interface SkillGap {
    skill: string
    severity: "low" | "medium" | "high"
}

export interface PreparationDay {
    day: number
    focus: string
    tasks: string[]
}

/** What the list endpoint returns: the long fields are left out. */
export interface InterviewReportSummary {
    _id: string
    title: string
    matchScore: number
    createdAt: string
}

export interface InterviewReport extends InterviewReportSummary {
    technicalQuestions: Question[]
    behavioralQuestions: Question[]
    skillGaps: SkillGap[]
    preparationPlan: PreparationDay[]
}

export interface GenerateReportInput {
    jobDescription: string
    selfDescription: string
    resumeFile?: File
}
