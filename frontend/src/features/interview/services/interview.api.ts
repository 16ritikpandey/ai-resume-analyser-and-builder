import axios from "axios"
import type { GenerateReportInput, InterviewReport, InterviewReportSummary } from "../interview.types"

const api = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL || "http://localhost:3000",
    withCredentials: true,
})

/**
 * @description Service to generate interview report based on user self description, resume and job description.
 */
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }: GenerateReportInput) => {

    const formData = new FormData()
    formData.append("jobDescription", jobDescription)
    formData.append("selfDescription", selfDescription)
    if (resumeFile) {
        formData.append("resume", resumeFile)
    }

    const response = await api.post<{ interviewReport: InterviewReport }>("/api/interview/", formData)

    return response.data
}

/**
 * @description Service to get interview report by interviewId.
 */
export const getInterviewReportById = async (interviewId: string) => {
    const response = await api.get<{ interviewReport: InterviewReport }>(`/api/interview/report/${interviewId}`)

    return response.data
}

/**
 * @description Service to get all interview reports of logged in user.
 */
export const getAllInterviewReports = async () => {
    const response = await api.get<{ interviewReports: InterviewReportSummary[] }>("/api/interview/")

    return response.data
}

/**
 * @description Service to download an AI-tailored resume PDF for a given interview report.
 * Returns the raw PDF blob (not JSON), since the backend streams a PDF file.
 */
export const downloadResumePdf = async (interviewId: string) => {
    const response = await api.get<Blob>(`/api/interview/resume-pdf/${interviewId}`, {
        responseType: "blob"
    })

    return response.data
}
