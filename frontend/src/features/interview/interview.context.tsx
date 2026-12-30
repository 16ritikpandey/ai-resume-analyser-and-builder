import { createContext, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { InterviewReport, InterviewReportSummary } from "./interview.types";

interface InterviewContextValue {
    loading: boolean
    setLoading: Dispatch<SetStateAction<boolean>>
    report: InterviewReport | null
    setReport: Dispatch<SetStateAction<InterviewReport | null>>
    reports: InterviewReportSummary[]
    setReports: Dispatch<SetStateAction<InterviewReportSummary[]>>
}


export const InterviewContext = createContext<InterviewContextValue | null>(null)

export const InterviewProvider = ({ children }: { children: ReactNode }) => {
    const [loading, setLoading] = useState(false)
    const [report, setReport] = useState<InterviewReport | null>(null)
    const [reports, setReports] = useState<InterviewReportSummary[]>([])

    return (
        <InterviewContext.Provider value={{ loading, setLoading, report, setReport, reports, setReports }}>
            {children}
        </InterviewContext.Provider>
    )
}
