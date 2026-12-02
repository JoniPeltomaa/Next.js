"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Link from "next/link"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Field, FieldContent } from "@/components/ui/field"
import { Label } from "@/components/ui/label"
import { loginUser } from "@/actions/users"
import { useUserStore } from "@/store"

// Form schema with validation
const formScema = z.object({
    email: z
        .string()
        .min(1, "Email is required")
        .email("Please enter a valid email address"),
    password: z
        .string()
        .min(1, "password is required")
        .min(8, "Password must be at least 8 characters"),
})

type FormValues = z.infer<typeof formScema>

export default function LoginPage() {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState(false)
    const setUser = useUserStore((state) => state.setUser)
    
    const form = useForm<FormValues>({
        resolver: zodResolver(formScema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    async function onSubmit(data: FormValues) {
        setIsLoading(true)
        try {
            const response = await loginUser(data)

            if (response.success) {
                // Store user in Zustand store
                setUser(response.data as any)
                toast.success("Logged in successfully! Redirecting...")
                setTimeout(() => {
                    router.push("/manage")
                }, 1500)
            } else {
                toast.error(response.error || "Failed to login")
            }
        } catch (error) {
            console.error("Login error:", error)
            toast.error(
                error instanceof Error ? error.message : "An error occurred"
            )
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
            <div className="w-full max-w-md space-y-8 rounded-xl border border-gray-200 bg-white p-8 shadow-lg">
                <div className="space-y-2 text-center">
                    <h1 className="text-2xl font-bold">Welcome Back</h1>
                    <p className="text-sm text-muted-foreground">
                        Sign in to your account
                    </p>
                </div>

                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    {/* Email Field */}
                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        {...field}
                                        id="email"
                                        type="email"
                                        placeholder="Enter your email"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <p className="text-sm text-destructive">
                                            {fieldState.error?.message}
                                        </p>
                                    )}
                                </FieldContent>
                            </Field>
                        )}>
                    </Controller>

                    {/* Password Field */}
                    <Controller
                        name="password"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldContent>
                                    <Label htmlFor="password">Password</Label>
                                    <Input
                                        {...field}
                                        id="password"
                                        type="password"
                                        placeholder="Enter your password"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && (
                                        <p className="text-sm text-destructive">
                                            {fieldState.error?.message}
                                        </p>
                                    )}
                                </FieldContent>
                            </Field>
                        )}>
                    </Controller>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full"
                    >
                        Sign In
                    </Button> 
                </form>

                {/* Login Link */}
                <div className="text-center text-sm">
                    <span className="text-muted-foreground">
                        Don´t have an account?{" "} 
                    </span>
                    <Link 
                        href="/register"
                        className="font-medium text-primary hover:underline"
                    >
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    )
}
