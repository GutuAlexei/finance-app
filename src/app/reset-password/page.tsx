"use client";

import { useState } from 'react';
import { resetPassword } from '@/app/auth/actions';
import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function ResetPasswordPage() {
    const [error, setError] = useState<string | null>(null);
    const [successMsg, setSuccessMsg] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setError(null);
        setSuccessMsg(null);

        try {
            const res = await resetPassword(formData);
            if (res?.error) {
                setError(res.error);
            } else {
                setSuccessMsg("Check your email for the password reset link.");
            }
        } catch (e: any) {
            setError(e.message || "An unexpected error occurred");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-brand-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-brand-bg/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                <div className="flex flex-col items-center mb-8">
                    <div className="w-12 h-12 rounded-xl bg-brand-accent flex items-center justify-center text-white shadow-[0_0_15px_rgba(139,92,246,0.5)] mb-4">
                        <Activity className="w-7 h-7" />
                    </div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">Reset Password</h1>
                    <p className="text-sm text-brand-text mt-2 text-center">Enter your email and we'll send you a link to reset your password</p>
                </div>

                <form action={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-white mb-2" htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="w-full bg-black/50 border border-white/10 text-white rounded-xl px-4 py-3 focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all"
                        />
                    </div>

                    {error && (
                        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                            {error}
                        </div>
                    )}

                    {successMsg && (
                        <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">
                            {successMsg}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading || !!successMsg}
                        className="w-full bg-brand-accent text-white py-3 rounded-xl font-medium hover:bg-brand-accent/90 transition-all shadow-[0_0_15px_rgba(139,92,246,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? 'Sending link...' : 'Send Reset Link'}
                    </button>

                    <p className="text-center text-sm text-brand-text">
                        <Link href="/login" className="text-brand-accent hover:text-brand-accent/80 transition-colors font-medium">
                            Back to Sign in
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
}
