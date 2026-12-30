"use client";

import type React from "react";
import { useState } from "react";
import {
  validateEmail,
  validateName,
  validateOtp,
  validatePhone,
} from "@/lib/validation";

interface EmployerRegistrationProps {
  onSubmit: () => void;
}

type FieldErrors = Partial<
  Record<
    | "firstName"
    | "lastName"
    | "company"
    | "email"
    | "emailOtp"
    | "phone"
    | "phoneOtp"
    | "authorized"
    | "authDetails",
    string
  >
>;

export default function EmployerRegistration({
  onSubmit,
}: EmployerRegistrationProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [emailOtp, setEmailOtp] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [authorized, setAuthorized] = useState<"yes" | "no" | null>(null);
  const [authDetails, setAuthDetails] = useState("");
  const [department, setDepartment] = useState("Human Resources");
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
    setCompany("");
    setEmail("");
    setEmailOtp("");
    setPhone("");
    setPhoneOtp("");
    setAuthorized(null);
    setAuthDetails("");
    setDepartment("Human Resources");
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

    if (firstErr) nextErrors.firstName = firstErr;
    if (lastErr) nextErrors.lastName = lastErr;
    if (company.trim().length < 2) {
      nextErrors.company = "Company name is required (at least 2 characters).";
    }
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
    if (!authorized) {
      nextErrors.authorized = "Please select Yes or No.";
    } else if (authorized === "yes" && authDetails.trim().length < 3) {
      nextErrors.authDetails =
        "Please provide authorization details (at least 3 characters).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    onSubmit();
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
        Employer Registration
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

        {/* Company Field */}
        <div>
          <label className="block mb-2 text-sm font-medium">Company</label>
          <input
            type="text"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              clearError("company");
            }}
            placeholder="Enter Company Name"
            className={fieldCls(!!errors.company)}
          />
          {errors.company && (
            <p className="mt-1 text-xs text-red-200 font-medium">
              {errors.company}
            </p>
          )}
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
              placeholder="Enter Work Email"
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

        {/* Authorization */}
        <div>
          <label className="block mb-2 text-sm font-medium">
            Are you Authorized to Pay ?
          </label>
          <div className="flex items-center space-x-6 mb-3">
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                id="auth-yes"
                name="authorized"
                className="mr-2"
                onChange={() => {
                  setAuthorized("yes");
                  clearError("authorized");
                }}
                checked={authorized === "yes"}
              />
              Yes
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="radio"
                id="auth-no"
                name="authorized"
                className="mr-2"
                onChange={() => {
                  setAuthorized("no");
                  clearError("authorized");
                  clearError("authDetails");
                }}
                checked={authorized === "no"}
              />
              No
            </label>
          </div>
          {errors.authorized && (
            <p className="mb-2 text-xs text-red-200 font-medium">
              {errors.authorized}
            </p>
          )}
          {authorized === "yes" && (
            <div>
              <input
                type="text"
                value={authDetails}
                onChange={(e) => {
                  setAuthDetails(e.target.value);
                  clearError("authDetails");
                }}
                placeholder="Authorization Details"
                className={fieldCls(!!errors.authDetails)}
              />
              {errors.authDetails && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {errors.authDetails}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Department */}
        <div>
          <label htmlFor="department" className="block mb-2 text-sm font-medium">
            Department
          </label>
          <select
            id="department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
          >
            <option>Human Resources</option>
            <option>Engineering</option>
            <option>Marketing</option>
            <option>Sales</option>
            <option>Finance</option>
          </select>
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
