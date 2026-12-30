"use client";

import type React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Eye, EyeOff, AlertCircle } from "lucide-react";
import {
  validateEmail,
  validateName,
  validateSignInPassword,
  validateSignUpPassword,
} from "@/lib/validation";

type FieldErrors = Partial<
  Record<
    "fullName" | "email" | "password" | "confirmPassword" | "terms",
    string
  >
>;

export default function LoginSection() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [role, setRole] = useState<"employee" | "employer">("employee");
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const switchMode = (nextMode: "signin" | "signup") => {
    setMode(nextMode);
    setErrors({});
    setFeedback(null);
  };

  const handleForgotPassword = () => {
    const emailErr = validateEmail(email);
    if (emailErr) {
      setErrors({ email: emailErr });
      setFeedback({
        type: "error",
        text: "Enter your valid email address first to reset your password.",
      });
      return;
    }
    setErrors({});
    setFeedback({
      type: "success",
      text: `Password reset link would be sent to ${email.trim()} (frontend demo — no database connected).`,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const emailErr = validateEmail(email);
    if (emailErr) nextErrors.email = emailErr;

    if (mode === "signup") {
      const nameErr = validateName(fullName, "Full Name", 2);
      if (nameErr) nextErrors.fullName = nameErr;

      const passErr = validateSignUpPassword(password);
      if (passErr) nextErrors.password = passErr;

      if (!confirmPassword) {
        nextErrors.confirmPassword = "Please confirm your password.";
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = "Passwords do not match.";
      }

      if (!acceptedTerms) {
        nextErrors.terms = "You must agree to the Terms and Privacy Policy.";
      }
    } else {
      const passErr = validateSignInPassword(password);
      if (passErr) nextErrors.password = passErr;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setFeedback({
        type: "error",
        text: "Please fix the highlighted fields before continuing.",
      });
      return;
    }

    setErrors({});
    if (mode === "signup") {
      setFeedback({
        type: "success",
        text: `Validated successfully for ${fullName.trim()} (${role}). Note: no backend/database is connected in this demo—continue in Services to explore registration.`,
      });
      return;
    }

    setFeedback({
      type: "success",
      text: `Validated successfully for ${email.trim()}. Note: no backend/database is connected in this demo—open the Services portal to continue.`,
    });
  };

  const inputClass = (hasError: boolean) =>
    `w-full bg-white text-slate-800 placeholder-slate-400 p-3 rounded-md text-sm focus:outline-none border-2 transition-colors ${
      hasError
        ? "border-red-400 focus:ring-2 focus:ring-red-300"
        : "border-transparent focus:ring-2 focus:ring-[#48caed]"
    }`;

  return (
    <section className="py-16 bg-[#000c2a]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2">
          {/* Left Side - Full-bleed Light Illustration */}
          <div className="relative bg-[#f3f7fa] min-h-[320px] md:min-h-[500px] overflow-hidden">
            <Image
              src="/images/homepage/login-light.jpg"
              alt="Candidate completing a verified online skill assessment"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              loading="eager"
              className="object-cover object-center"
            />
          </div>

          {/* Right Side - Sign In / Sign Up Form with Validation */}
          <div className="bg-[#00418d] p-7 sm:p-9 flex flex-col justify-center">
            <div className="w-full">
              {/* Mode Toggle Tabs */}
              <div className="grid grid-cols-2 bg-white/10 p-1 rounded-lg mb-6">
                <button
                  type="button"
                  onClick={() => switchMode("signin")}
                  className={`py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signin"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("signup")}
                  className={`py-2 text-sm font-semibold rounded-md transition-all ${
                    mode === "signup"
                      ? "bg-white text-[#00418d] shadow-sm"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <h2 className="text-2xl font-bold text-white mb-1">
                {mode === "signin"
                  ? "Sign in to SkillKwiz"
                  : "Create your SkillKwiz account"}
              </h2>
              <p className="text-blue-200 text-sm mb-5">
                {mode === "signin"
                  ? "Access verified assessments and reports."
                  : "Get started as a candidate or employer in seconds."}
              </p>

              {feedback && (
                <div
                  role="alert"
                  className={`mb-4 rounded-lg p-3 text-sm flex items-start gap-2 ${
                    feedback.type === "success"
                      ? "bg-emerald-500/20 border border-emerald-300/40 text-emerald-50"
                      : "bg-red-500/25 border border-red-300/50 text-red-50"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-300" />
                  ) : (
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-200" />
                  )}
                  <div>
                    <p>{feedback.text}</p>
                    {feedback.type === "success" && (
                      <Link
                        href={
                          mode === "signup"
                            ? "/services?mode=signup"
                            : "/services"
                        }
                        className="inline-block mt-1.5 text-[#f6c648] font-medium hover:underline"
                      >
                        Go to Services Portal →
                      </Link>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {mode === "signup" && (
                  <>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setRole("employee")}
                        className={`py-2 px-3 rounded-md text-xs font-medium border transition-colors ${
                          role === "employee"
                            ? "bg-[#f6c648] text-[#001a4d] border-[#f6c648]"
                            : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                        }`}
                      >
                        Candidate / Employee
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("employer")}
                        className={`py-2 px-3 rounded-md text-xs font-medium border transition-colors ${
                          role === "employer"
                            ? "bg-[#f6c648] text-[#001a4d] border-[#f6c648]"
                            : "bg-white/10 text-white border-white/20 hover:bg-white/20"
                        }`}
                      >
                        Employer / Recruiter
                      </button>
                    </div>
                    <div>
                      <label htmlFor="home-auth-fullname" className="sr-only">
                        Full Name
                      </label>
                      <input
                        id="home-auth-fullname"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          clearError("fullName");
                        }}
                        placeholder="Full Name"
                        aria-invalid={!!errors.fullName}
                        className={inputClass(!!errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-200 font-medium">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                  </>
                )}

                <div>
                  <label htmlFor="home-auth-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="home-auth-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      clearError("email");
                    }}
                    placeholder="Email address"
                    aria-invalid={!!errors.email}
                    className={inputClass(!!errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-200 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <label htmlFor="home-auth-password" className="sr-only">
                      Password
                    </label>
                    <input
                      id="home-auth-password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete={
                        mode === "signup" ? "new-password" : "current-password"
                      }
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        clearError("password");
                      }}
                      placeholder="Password"
                      aria-invalid={!!errors.password}
                      className={`${inputClass(!!errors.password)} pr-10`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-slate-700"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {errors.password ? (
                    <p className="mt-1 text-xs text-red-200 font-medium">
                      {errors.password}
                    </p>
                  ) : mode === "signup" ? (
                    <p className="mt-1 text-[11px] text-blue-200">
                      Min 8 chars with uppercase, lowercase, number &amp; special
                      character.
                    </p>
                  ) : null}
                </div>

                {mode === "signup" && (
                  <div>
                    <label
                      htmlFor="home-auth-confirm-password"
                      className="sr-only"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="home-auth-confirm-password"
                      name="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        clearError("confirmPassword");
                      }}
                      placeholder="Confirm Password"
                      aria-invalid={!!errors.confirmPassword}
                      className={inputClass(!!errors.confirmPassword)}
                    />
                    {errors.confirmPassword && (
                      <p className="mt-1 text-xs text-red-200 font-medium">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                )}

                {mode === "signin" ? (
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <label className="flex items-center text-white cursor-pointer">
                      <input
                        type="checkbox"
                        className="h-4 w-4 mr-2 rounded"
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      onClick={handleForgotPassword}
                      className="text-blue-100 hover:text-white hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                ) : (
                  <div>
                    <label className="flex items-start text-xs text-blue-100 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => {
                          setAcceptedTerms(e.target.checked);
                          clearError("terms");
                        }}
                        className="h-4 w-4 mr-2 mt-0.5 rounded shrink-0"
                      />
                      I agree to SkillKwiz&apos;s Terms of Service and Privacy
                      Policy.
                    </label>
                    {errors.terms && (
                      <p className="mt-1 text-xs text-red-200 font-medium">
                        {errors.terms}
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#f73e5d] hover:bg-[#e12d4d] text-white p-3 rounded-md font-semibold text-sm shadow-md transition-colors"
                >
                  {mode === "signin" ? "Sign In" : "Create Account"}
                </button>

                <div className="text-center text-white pt-1">
                  <p className="text-xs text-blue-200 mb-3">
                    — Or {mode === "signin" ? "continue" : "sign up"} with —
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback({
                          type: "success",
                          text: "Google single sign-on is not connected in this frontend demo.",
                        })
                      }
                      aria-label="Continue with Google"
                      className="w-10 h-10 bg-white hover:bg-slate-100 rounded-full flex items-center justify-center shadow transition-colors"
                    >
                      <Image
                        src="/images/homepage/google 1.svg"
                        alt="Google"
                        width={20}
                        height={20}
                        loading="eager"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFeedback({
                          type: "success",
                          text: "Apple single sign-on is not connected in this frontend demo.",
                        })
                      }
                      aria-label="Continue with Apple"
                      className="w-10 h-10 bg-white hover:bg-slate-100 rounded-full flex items-center justify-center shadow transition-colors"
                    >
                      <Image
                        src="/images/homepage/Vector.svg"
                        alt="Apple"
                        width={16}
                        height={20}
                        loading="eager"
                      />
                    </button>
                  </div>
                </div>

                <p className="text-center text-sm text-blue-100 pt-2">
                  {mode === "signin" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signin")}
                        className="text-[#f6c648] font-semibold hover:underline"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
