"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User, Building2 } from "lucide-react";
import { validateEmail, validateSignInPassword } from "@/lib/validation";

interface LoginFormProps {
  onLogin: (userType: "employer" | "employee") => void;
  onSignUp?: (userType: "employer" | "employee") => void;
}

export default function LoginForm({ onLogin, onSignUp }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"employer" | "employee">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { email?: string; password?: string } = {};
    const emailErr = validateEmail(email);
    const passErr = validateSignInPassword(password);
    if (emailErr) nextErrors.email = emailErr;
    if (passErr) nextErrors.password = passErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onLogin(userType);
  };

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">Login</h1>
      <p className="text-center text-blue-100 mb-7 text-sm">
        Sign in to access your SkillKwiz account
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* User Type Selection */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            type="button"
            onClick={() => setUserType("employee")}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium text-white transition-all ${
              userType === "employee"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] shadow-md ring-2 ring-white/40"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            <User className="w-4 h-4" /> Employee
          </button>
          <button
            type="button"
            onClick={() => setUserType("employer")}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-medium text-white transition-all ${
              userType === "employer"
                ? "bg-gradient-to-r from-[#2a8bea] to-[#00418d] shadow-md ring-2 ring-white/40"
                : "bg-white/15 hover:bg-white/25"
            }`}
          >
            <Building2 className="w-4 h-4" /> Employer
          </button>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="portal-email" className="block mb-1.5 text-sm">
            Email
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Mail className="w-5 h-5 text-slate-400" />
            </div>
            <input
              id="portal-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
              }}
              placeholder="Enter your email"
              aria-invalid={!!errors.email}
              className={`w-full bg-[#242938] border rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-400 focus:ring-red-300"
                  : "border-white/10 focus:ring-[#48caed]"
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="portal-password" className="block mb-1.5 text-sm">
            Password
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Lock className="w-5 h-5 text-slate-400" />
            </div>
            <input
              id="portal-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password)
                  setErrors((p) => ({ ...p, password: undefined }));
              }}
              placeholder="Enter your password"
              aria-invalid={!!errors.password}
              className={`w-full bg-[#242938] border rounded-lg pl-10 pr-10 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
                errors.password
                  ? "border-red-400 focus:ring-red-300"
                  : "border-white/10 focus:ring-[#48caed]"
              }`}
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-white"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.password}
            </p>
          )}
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white hover:opacity-95 font-semibold shadow-md transition-opacity"
        >
          Login
        </button>

        {/* Sign Up Link */}
        <div className="text-center pt-1">
          <p className="text-blue-100 text-sm">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={() =>
                onSignUp ? onSignUp(userType) : onLogin(userType)
              }
              className="text-[#f6c648] font-semibold hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
