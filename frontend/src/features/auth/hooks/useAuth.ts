import { isAxiosError } from "axios";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";
import type { LoginInput, RegisterInput } from "../auth.types";

const getErrorMessage = (err: unknown, fallback: string): string =>
    (isAxiosError<{ message?: string }>(err) && err.response?.data?.message) || fallback



export const useAuth = () => {

    const context = useContext(AuthContext)
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }

    const { user, setUser, loading, setLoading } = context
    const [ error, setError ] = useState<string | null>(null)


    const handleLogin = async ({ email, password }: LoginInput) => {
        setLoading(true)
        setError(null)
        try {
            const data = await login({ email, password })
            setUser(data.user)
            return data.user
        } catch (err) {
            setError(getErrorMessage(err, "Login failed. Please try again."))
            setUser(null)
            throw err
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }: RegisterInput) => {
        setLoading(true)
        setError(null)
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            return data.user
        } catch (err) {
            setError(getErrorMessage(err, "Registration failed. Please try again."))
            setUser(null)
            throw err
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        try {
            await logout()
            setUser(null)
        } catch (err) {
            console.error(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {

        const getAndSetUser = async () => {
            try {

                const data = await getMe()
                setUser(data.user)
            } catch { setUser(null) } finally {
                setLoading(false)
            }
        }

        getAndSetUser()

    }, [ setUser, setLoading ])

    return { user, loading, error, handleRegister, handleLogin, handleLogout }
}
