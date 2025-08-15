"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Eye, EyeOff, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { z } from "zod"
import { authClient } from "@/lib/client"
import { toast, Toaster } from "sonner"
import { useRouter } from "next/router"

const loginSchema = z.object({
    email: z.string().min(1, "Email is required").email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
})

export default function LoginPage() {
    const route = useRouter()
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })
    const [errors, setErrors] = useState({
        email: "",
        password: "",
    })

    const validateForm = () => {
        try {
            loginSchema.parse(formData)
            setErrors({ email: "", password: "" })
            return true
        } catch (error) {
            if (error instanceof z.ZodError) {
                const newErrors = { email: "", password: "" }
                error.issues.forEach((issue) => {
                    if (issue.path[0] === "email") {
                        newErrors.email = issue.message
                    } else if (issue.path[0] === "password") {
                        newErrors.password = issue.message
                    }
                })
                setErrors(newErrors)
            }
            return false
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!validateForm()) return

        setIsLoading(true)
        const reponse = await authClient.signIn.email({
            email: formData.email,
            password: formData.password,
            rememberMe: true,
            fetchOptions: {
                onSuccess: () => {
                    route.push("/")
                }
            }
        })
        toast.error(reponse.error?.message || "Something went wrong. Please try again later.")
        setIsLoading(false)
    }

    const handleInputChange = (field: string, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }))
        // Clear error when user starts typing
        if (errors[field as keyof typeof errors]) {
            setErrors((prev) => ({ ...prev, [field]: "" }))
        }
    }

    return (
        <div className="h-screen bg-black relative overflow-hidden flex items-center justify-center p-4">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,_hsl(240,100%,70%)_0%,_transparent_50%)] opacity-20"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_hsl(240,100%,70%)_0%,_transparent_50%)] opacity-20"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_40%,_hsl(240,100%,70%)_0%,_transparent_70%)] opacity-10"></div>
            </div>
            <Toaster />
            {/* Animated Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-20 w-2 h-2 bg-blue-500 rounded-full animate-bounce opacity-60"></div>
            <div className="absolute top-40 right-32 w-1 h-1 bg-blue-400 rounded-full animate-ping opacity-40"></div>
            <div className="absolute bottom-32 left-40 w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse opacity-50"></div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-md">
                <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-4 shadow-2xl shadow-blue-500/25">
                        <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-1 font-sans">Welcome Back</h1>
                    <p className="text-gray-400">Sign in to your account</p>
                </div>

                <Card className="bg-gray-900/50 border-gray-800 backdrop-blur-xl shadow-2xl shadow-black/50">
                    <CardHeader className="space-y-1 pb-4">
                        <CardTitle className="text-xl font-bold text-white text-center font-sans">Sign In</CardTitle>
                        <CardDescription className="text-gray-400 text-center text-sm">
                            Enter your credentials to access your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-gray-300 font-medium text-sm">Email</label>
                                <Input
                                    placeholder="Enter your email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => handleInputChange("email", e.target.value)}
                                    className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 h-10 transition-all duration-200"
                                />
                                {errors.email && <p className="text-red-400 text-sm">{errors.email}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-gray-300 font-medium text-sm">Password</label>
                                <div className="relative">
                                    <Input
                                        placeholder="Enter your password"
                                        type={showPassword ? "text" : "password"}
                                        value={formData.password}
                                        onChange={(e) => handleInputChange("password", e.target.value)}
                                        className="bg-gray-800/50 border-gray-700 text-white placeholder:text-gray-500 focus:border-blue-500 focus:ring-blue-500/20 h-10 pr-10 transition-all duration-200"
                                    />
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="absolute right-0 top-0 h-10 px-3 text-gray-400 hover:text-white hover:bg-transparent"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </Button>
                                </div>
                                {errors.password && <p className="text-red-400 text-sm">{errors.password}</p>}
                            </div>

                            <div className="flex items-center justify-between">
                                <Link
                                    href="/forgot-password"
                                    className="text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200"
                                >
                                    Forgot password?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold h-10 rounded-lg transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98]"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        <span>Signing in...</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center space-x-2">
                                        <span>Sign In</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </div>
                                )}
                            </Button>
                        </form>

                        <div className="mt-4 text-center">
                            <p className="text-gray-400">
                                Don't have an account?{" "}
                                <Link
                                    href="/register"
                                    className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-200"
                                >
                                    Sign up
                                </Link>
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
