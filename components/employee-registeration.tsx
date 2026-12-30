"use client";

import type React from "react";
import { useState } from "react";
import { Upload } from "lucide-react";
import {
  validateEmail,
  validateName,
  validateOtp,
  validatePhone,
  validateResumeFile,
} from "@/lib/validation";

interface EmployeeRegistrationProps {
  onNext: () => void;
}

type FieldErrors = Partial<
  Record<
    "firstName" | "lastName" | "email" | "emailOtp" | "phone" | "phoneOtp" | "resume",
    string
  >
>;

export default function EmployeeRegistration({
  onNext,
}: EmployeeRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [phoneOtpSent, setPhoneOtpSent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleGetEmailOtp = () => {
    const err = validateEmail(email);
    if (err) {
      setErrors((prev) => ({ ...prev, email: err }));
      return;
    }
    clearError("email");
    setEmailOtpSent(true);
  };

  const handleGetPhoneOtp = () => {
    const err = validatePhone(phone);
    if (err) {
      setErrors((prev) => ({ ...prev, phone: err }));
      return;
    }
    clearError("phone");
    setPhoneOtpSent(true);
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setEmailOtp("");
    setPhone("");
    setPhoneOtp("");
    setResumeFile(null);
    setEmailOtpSent(false);
    setPhoneOtpSent(false);
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const firstErr = validateName(firstName, "First Name", 2);
    const lastErr = validateName(lastName, "Last Name", 1);
    const emailErr = validateEmail(email);
    const phoneErr = validatePhone(phone);
    const resumeErr = validateResumeFile(resumeFile);

    if (firstErr) nextErrors.firstName = firstErr;
    if (lastErr) nextErrors.lastName = lastErr;
    if (emailErr) nextErrors.email = emailErr;
    if (emailOtpSent) {
      const otpErr = validateOtp(emailOtp);
      if (otpErr) nextErrors.emailOtp = otpErr;
    }
    if (phoneErr) nextErrors.phone = phoneErr;
    if (phoneOtpSent) {
      const otpErr = validateOtp(phoneOtp);
      if (otpErr) nextErrors.phoneOtp = otpErr;
    }
    if (resumeErr) nextErrors.resume = resumeErr;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onNext();
  };

  const fieldCls = (hasErr: boolean) =>
    `w-full bg-[#242938] border rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
      hasErr
        ? "border-red-400 focus:ring-red-300"
        : "border-white/10 focus:ring-[#48caed]"
    }`;

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-8">
        Employee Registration
      </h1>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Name Fields */}
        <div>
          <label className="block mb-2 text-sm font-medium">Name</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                value={firstName}
                onChange={(e) => {
                  setFirstName(e.target.value);
                  clearError("firstName");
                }}
                placeholder="First Name"
                className={fieldCls(!!errors.firstName)}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {errors.firstName}
                </p>
              )}
            </div>
            <div>
              <input
                type="text"
                value={lastName}
                onChange={(e) => {
                  setLastName(e.target.value);
                  clearError("lastName");
                }}
                placeholder="Last Name"
                className={fieldCls(!!errors.lastName)}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {errors.lastName}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Email Field */}
        <div>
          <label className="block mb-2 text-sm font-medium">Email</label>
          <div className="flex">
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError("email");
              }}
              placeholder="Enter Email"
              className={`flex-1 bg-[#242938] border rounded-l-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-400 focus:ring-red-300"
                  : "border-white/10 focus:ring-[#48caed]"
              }`}
            />
            <button
              type="button"
              className="bg-[#00418d] hover:bg-[#003270] rounded-r-lg px-4 py-3 text-sm font-medium text-white border border-l-0 border-white/10 shrink-0"
              onClick={handleGetEmailOtp}
            >
              Get OTP
            </button>
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.email}
            </p>
          )}
          {emailOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={emailOtp}
                onChange={(e) => {
                  setEmailOtp(e.target.value.replace(/\D/g, ""));
                  clearError("emailOtp");
                }}
                placeholder="6-digit OTP"
                className={`w-44 ${fieldCls(!!errors.emailOtp)}`}
              />
              {errors.emailOtp && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {errors.emailOtp}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Phone Field */}
        <div>
          <label className="block mb-2 text-sm font-medium">Phone</label>
          <div className="flex">
            <input
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                clearError("phone");
              }}
              placeholder="Enter Phone No. (10–15 digits)"
              className={`flex-1 bg-[#242938] border rounded-l-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-red-400 focus:ring-red-300"
                  : "border-white/10 focus:ring-[#48caed]"
              }`}
            />
            <button
              type="button"
              className="bg-[#00418d] hover:bg-[#003270] rounded-r-lg px-4 py-3 text-sm font-medium text-white border border-l-0 border-white/10 shrink-0"
              onClick={handleGetPhoneOtp}
            >
              Get OTP
            </button>
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.phone}
            </p>
          )}
          {phoneOtpSent && (
            <div className="mt-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={phoneOtp}
                onChange={(e) => {
                  setPhoneOtp(e.target.value.replace(/\D/g, ""));
                  clearError("phoneOtp");
                }}
                placeholder="6-digit OTP"
                className={`w-44 ${fieldCls(!!errors.phoneOtp)}`}
              />
              {errors.phoneOtp && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {errors.phoneOtp}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Upload Resume (PDF, DOC, DOCX — max 5 MB)
          </label>
          <label
            className={`w-full bg-[#242938] border rounded-lg px-4 py-3 text-white hover:bg-[#31384d] flex items-center cursor-pointer ${
              errors.resume ? "border-red-400" : "border-white/10"
            }`}
          >
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">
              {resumeFile ? resumeFile.name : "Upload your Resume"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                setResumeFile(file);
                const err = validateResumeFile(file);
                setErrors((prev) => ({
                  ...prev,
                  resume: err ?? undefined,
                }));
              }}
            />
          </label>
          {errors.resume && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.resume}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 pt-2">
          <button
            type="submit"
            className="px-10 py-2.5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-md"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-10 py-2.5 rounded-lg bg-[#242938] border border-white/15 text-white hover:bg-[#31384d]"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
