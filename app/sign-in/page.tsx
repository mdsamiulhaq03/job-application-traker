"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Lock, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth/authClient";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "w-full h-12 px-3 pl-11 pr-11 rounded-lg bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 transition",
        className,
      )}
      {...props}
    />
  );
}

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      setError("");
      setIsLoading(true);

      try {
        const result = await authClient.signIn.email({
          email: email.trim(),
          password,
          callbackURL: "/dashboard",
          rememberMe,
        });

        if (result.error) {
          setError(result.error.message ?? "Invalid email or password");
          return;
        }

        if (result.data?.url) {
          window.location.href = result.data.url;
          return;
        }

        router.replace("/dashboard");
      } catch (err: unknown) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unexpected sign-in error occurred");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [email, password, rememberMe, router],
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="absolute w-[600px] h-[600px] bg-white/10 blur-[120px] rounded-full -z-10" />

      <div className="w-full max-w-md border border-white/10 bg-white/5 backdrop-blur-2xl rounded-3xl p-10 shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 flex items-center justify-center rounded-full border border-white/10 mb-4 bg-white/5">
            <Image src="/globe.svg" alt="logo" width={26} height={26} />
          </div>

          <h1 className="text-2xl font-semibold text-white">Welcome Back</h1>
          <p className="text-sm text-white/50 mt-1">Sign in to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <Mail className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
            <Input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3.5 cursor-pointer text-white/40 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-sm text-white/60">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="accent-white scale-110"
              />
              Remember me
            </label>

            <Link href="/forgot-password" className="hover:text-white">
              Forgot password?
            </Link>
          </div>

          {error && (
            <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 bg-white text-black rounded-xl font-medium flex items-center justify-center gap-2 hover:opacity-90 transition disabled:cursor-not-allowed disabled:opacity-70"
          >
            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"
                />
              ) : (
                <motion.span key="text" className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <p className="text-center text-sm text-white/50">
            Don&apos;t have an account?{" "}
            <Link href="/sign-up" className="text-white hover:underline">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
