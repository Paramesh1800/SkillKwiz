"use client";

import type React from "react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Upload, CheckCircle2, X } from "lucide-react";
import {
  validateEmail,
  validateName,
  validatePhone,
  validateResumeFile,
} from "@/lib/validation";

const availableSkills = ["C++", "Python", "Java", "C#", "SQL", "React"];

type FieldErrors = Partial<
  Record<
    "firstName" | "lastName" | "email" | "phone" | "resume" | "skills",
    string
  >
>;

export default function EmployerAssessmentRequest() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "C++",
    "Python",
  ]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [showSubmitted, setShowSubmitted] = useState(false);

  const clearError = (field: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
    clearError("skills");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    const firstErr = validateName(firstName, "Candidate First Name", 2);
    const lastErr = validateName(lastName, "Candidate Last Name", 1);
    const emailErr = validateEmail(email);
    const phoneErr = validatePhone(phone);
    if (!resumeFile) {
      nextErrors.resume = "Candidate resume is required (PDF, DOC, or DOCX).";
    } else {
      const resumeErr = validateResumeFile(resumeFile);
      if (resumeErr) nextErrors.resume = resumeErr;
    }

    if (firstErr) nextErrors.firstName = firstErr;
    if (lastErr) nextErrors.lastName = lastErr;
    if (emailErr) nextErrors.email = emailErr;
    if (phoneErr) nextErrors.phone = phoneErr;
    if (selectedSkills.length === 0) {
      nextErrors.skills = "Select at least one skill to assess.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setShowSubmitted(true);
  };

  const fieldCls = (hasErr: boolean) =>
    `w-full bg-[#242938] border rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 ${
      hasErr
        ? "border-red-400 focus:ring-red-300"
        : "border-white/10 focus:ring-[#48caed]"
    }`;

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-1">
        Employer Skill
      </h1>
      <h2 className="text-2xl font-semibold text-center text-blue-100 mb-6">
        Assessment Request
      </h2>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {/* Candidate Name */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Name
          </label>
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

        {/* Candidate Email */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            placeholder="Enter Email"
            className={fieldCls(!!errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.email}
            </p>
          )}
        </div>

        {/* Candidate Phone */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Candidate Phone
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError("phone");
            }}
            placeholder="Enter Phone No. (10–15 digits)"
            className={fieldCls(!!errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.phone}
            </p>
          )}
        </div>

        {/* Candidate ID */}
        <div>
          <label className="block mb-2 text-sm font-medium">Candidate ID</label>
          <select className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]">
            <option>PAN Card</option>
            <option>Aadhar Card</option>
            <option>Voter ID</option>
            <option>Passport</option>
          </select>
        </div>

        {/* Upload Resume */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Upload Resume <span className="text-red-400">*</span>
          </label>
          <label
            className={`w-full bg-[#242938] border rounded-lg px-4 py-3 text-white hover:bg-[#31384d] flex items-center cursor-pointer ${
              errors.resume ? "border-red-400" : "border-white/10"
            }`}
          >
            <Upload className="w-5 h-5 mr-2 shrink-0" />
            <span className="truncate">
              {resumeFile ? resumeFile.name : "Upload Candidate Resume"}
            </span>
            <input
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                setResumeFile(file);
                const err = file ? validateResumeFile(file) : "Candidate resume is required.";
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

        {/* Skills */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Skills (click to toggle)
          </label>
          <div className="bg-[#242938] border border-white/10 rounded-lg p-4">
            <div className="flex flex-wrap gap-2">
              {availableSkills.map((skill) => {
                const isSelected = selectedSkills.includes(skill);
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-white text-[#00418d] shadow-sm"
                        : "bg-white/10 text-blue-100 hover:bg-white/20"
                    }`}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>
          {errors.skills && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.skills}
            </p>
          )}
        </div>

        {/* Cost Unit */}
        <div>
          <label className="block mb-2 text-sm font-medium">Cost Unit</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]">
              <option>HR</option>
              <option>Finance</option>
              <option>Operations</option>
            </select>
            <select className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]">
              <option>Talent Acquisition</option>
              <option>Recruitment</option>
              <option>Staffing</option>
            </select>
            <select className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]">
              <option>TA-BU1</option>
              <option>TA-BU2</option>
              <option>TA-BU3</option>
            </select>
          </div>
        </div>

        {/* Credit Cards */}
        <div>
          <label className="block mb-2 text-sm font-medium">Credit Cards</label>
          <select className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]">
            <option>ICICI Card</option>
            <option>HDFC Card</option>
            <option>SBI Card</option>
            <option>Axis Card</option>
          </select>
        </div>

        {/* Authorization Text */}
        <div className="text-center text-sm text-blue-100">
          <p>
            I authorize Delos Infosystems Private Limited to debit the credit
            card account stated above for US $40 as payment for conducting the
            skill assessment of specified job candidate.
          </p>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-12 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-lg transition-opacity"
          >
            Submit Assessment Request
          </button>
        </div>
      </form>

      {showSubmitted &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            onClick={() => setShowSubmitted(false)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl text-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowSubmitted(false)}
                aria-label="Close popup"
                className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-[#00418d] mb-2">
                Request Submitted!
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Your assessment request for{" "}
                <strong>
                  {firstName.trim()} {lastName.trim()}
                </strong>{" "}
                ({selectedSkills.join(", ")}) has been received.
              </p>
              <button
                type="button"
                onClick={() => setShowSubmitted(false)}
                className="w-full rounded-lg bg-[#00418d] hover:bg-[#003270] px-6 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
