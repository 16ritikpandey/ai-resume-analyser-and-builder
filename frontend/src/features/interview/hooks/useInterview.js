import { getAllInterviewReports, generateInterviewReport, getInterviewReportById, downloadResumePdf } from "../services/interview.api"
import { useContext, useCallback } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router"


export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const { loading, setLoading, report, setReport, reports, setReports } = context

    const generateReport = useCallback(async ({ jobDescription, selfDescription, resumeFile }) => {
        setLoading(true)
        let response = null
        try {
            response = await generateInterviewReport({ jobDescription, selfDescription, resumeFile })
            setReport(response.interviewReport)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReport
    }, [ setLoading, setReport ])

    const getReportById = useCallback(async (interviewId) => {
        setLoading(true)
        let response = null
        try {
            response = await getInterviewReportById(interviewId)
            setReport(response.interviewReport)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
        return response.interviewReport
    }, [ setLoading, setReport ])

    const getReports = useCallback(async () => {
        setLoading(true)
        let response = null
        try {
            response = await getAllInterviewReports()
            setReports(response.interviewReports)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }

        return response.interviewReports
    }, [ setLoading, setReports ])

    /**
     * @description Downloads an AI-tailored resume PDF for the given interview report from the backend,
     * and triggers the browser download.
     */
    const getResumePdf = useCallback(async (targetInterviewId) => {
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