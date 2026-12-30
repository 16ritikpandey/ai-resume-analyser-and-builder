import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, downloadResumePdf } from "../services/interview.api"
import { useContext, useCallback } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"
import type { GenerateReportInput } from "../interview.types"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }: GenerateReportInput) => {
        setLoading(true)
        try {
            const response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.error(error)
            return null
        } finally {
            setLoading(false)
        }
    }, [ setLoading, setReport ])

    const getReportById = useCallback(async (interviewId: string) => {
        setLoading(true)
        try {
            const response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
            return response.interviewReport
        } catch (error) {
            console.error(error)
            return null
        } finally {
            setLoading(false)
        }
    }, [ setLoading, setReport ])

    const getReports = useCallback(async () => {
        setLoading(true)
        try {
            const response = await getAllInterviewReports()
            setReports(response.interviewReports)
            return response.interviewReports
        } catch (error) {
            console.error(error)
            return null
        } finally {
            setLoading(false)
        }
    }, [ setLoading, setReports ])

    /**
     * @description Downloads an AI-tailored resume PDF for the given interview report from the backend,
     * and triggers the browser download.
     */
    const getResumePdf = useCallback(async (targetInterviewId?: string) => {
        const id = targetInterviewId || interviewId
        if (!id) {
            console.error("No interviewId available to download resume for.")
            return
        }

        setLoading(true)
        try {
            const pdfBlob = await downloadResumePdf(id)
            const url = window.URL.createObjectURL(pdfBlob)
            const link = document.createElement("a")
            link.href = url
            link.download = `resume-${id}.pdf`
            document.body.appendChild(link)
            link.click()
            link.remove()
            window.URL.revokeObjectURL(url)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }, [ interviewId, setLoading ])

    return { loading, report, reports, generateReport, getReportById, getReports, getResumePdf }

}
