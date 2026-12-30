"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Info,
  Calendar,
  Clock,
  CheckCircle2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { validateDateParts, validateTimeParts } from "@/lib/validation";

interface CompanyOption {
  id: string;
  name: string;
  skills: string;
}

const companies: CompanyOption[] = [
  {
    id: "microsoft",
    name: "Microsoft",
    skills: "C#, SQL Server, Web 2.0, and React",
  },
  {
    id: "google",
    name: "Google",
    skills: "TypeScript, Cloud Architecture, and Data Structures",
  },
  {
    id: "amazon",
    name: "Amazon",
    skills: "AWS, System Design, Java, and Microservices",
  },
  {
    id: "meta",
    name: "Meta",
    skills: "React, GraphQL, Frontend Performance, and Testing",
  },
  {
    id: "ibm",
    name: "IBM",
    skills: "Python, Data Engineering, AI Fundamentals, and SQL",
  },
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function ScheduleAssessment() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [selectedCompany, setSelectedCompany] = useState<string>("microsoft");
  const [country, setCountry] = useState("India");
  const [zipCode, setZipCode] = useState("560041");
  const [centre, setCentre] = useState("SkillKwiz Jayanagar Centre, Bangalore");
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [period, setPeriod] = useState("AM");
  const [showThankYou, setShowThankYou] = useState(false);
  const [dateError, setDateError] = useState<string | null>(null);
  const [timeError, setTimeError] = useState<string | null>(null);

  // Mini Calendar Popover state
  const [showCalendar, setShowCalendar] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const datePickerRef = useRef<HTMLDivElement>(null);

  const activeCompany =
    companies.find((c) => c.id === selectedCompany) ?? companies[0];

  useEffect(() => {
    if (!showThankYou) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowThankYou(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showThankYou]);

  useEffect(() => {
    if (!showCalendar) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        datePickerRef.current &&
        !datePickerRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowCalendar(false);
    };
    document.addEventListener("mousedown", handleOutside);
    window.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      window.removeEventListener("keydown", handleKey);
    };
  }, [showCalendar]);

  const toggleCalendar = () => {
    if (!showCalendar && month && day && year) {
      const m = Number(month);
      const y = Number(year);
      if (m >= 1 && m <= 12 && y >= 2025 && y <= 2035) {
        setViewMonth(m - 1);
        setViewYear(y);
      }
    }
    setShowCalendar((prev) => !prev);
  };

  const prevCalendarMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextCalendarMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectCalendarDate = (selectedDay: number) => {
    setMonth(String(viewMonth + 1).padStart(2, "0"));
    setDay(String(selectedDay).padStart(2, "0"));
    setYear(String(viewYear));
    setDateError(null);
    setShowCalendar(false);
  };

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dErr = validateDateParts(month, day, year);
    const tErr = validateTimeParts(hour, minute);
    setDateError(dErr);
    setTimeError(tErr);
    if (dErr || tErr) return;
    setShowThankYou(true);
  };

  const formattedDate =
    month && day && year ? `${month}/${day}/${year}` : "Next available date";
  const formattedTime =
    hour && minute ? `${hour}:${minute} ${period}` : "Preferred morning slot";

  return (
    <div className="text-white">
      <h1 className="text-3xl font-semibold text-center mb-2">
        Schedule Assessment
      </h1>
      <p className="text-center text-blue-100 mb-6">
        Register for your preferred skill assessment slot
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-7">
        {/* Message */}
        <p className="text-center text-base sm:text-lg text-blue-50">
          Great! Multiple employers have authorized you to take a skill
          assessment with SkillKwiz. Choose one below. You can revisit this page
          to schedule for others.
        </p>

        {/* Company Selection */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {companies.slice(0, 3).map((company) => (
              <button
                key={company.id}
                type="button"
                className={`flex items-center justify-center gap-2.5 bg-[#242938] rounded-lg px-4 py-3 text-white hover:bg-[#31384d] transition-colors border-2 ${
                  selectedCompany === company.id
                    ? "border-emerald-400"
                    : "border-transparent"
                }`}
                onClick={() => setSelectedCompany(company.id)}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full ${
                    selectedCompany === company.id
                      ? "bg-emerald-400"
                      : "bg-slate-500"
                  }`}
                />
                {company.name}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {companies.slice(3).map((company) => (
              <button
                key={company.id}
                type="button"
                className={`flex items-center justify-center gap-2.5 bg-[#242938] rounded-lg px-4 py-3 text-white hover:bg-[#31384d] transition-colors border-2 ${
                  selectedCompany === company.id
                    ? "border-emerald-400"
                    : "border-transparent"
                }`}
                onClick={() => setSelectedCompany(company.id)}
              >
                <span
                  className={`w-3.5 h-3.5 rounded-full ${
                    selectedCompany === company.id
                      ? "bg-emerald-400"
                      : "bg-slate-500"
                  }`}
                />
                {company.name}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Info Box */}
        <div className="bg-[#00418d]/80 border border-blue-300/30 rounded-xl p-4 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#f6c648] mt-0.5 shrink-0" />
          <p className="text-sm sm:text-base">
            <strong>{activeCompany.name}</strong> has authorized you to take an
            assessment for {activeCompany.skills}.
          </p>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          <div>
            <label htmlFor="country" className="block mb-2 text-sm font-medium">
              Select Country
            </label>
            <select
              id="country"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            >
              <option value="India">India</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          <div>
            <label htmlFor="zipCode" className="block mb-2 text-sm font-medium">
              Select Zip Code
            </label>
            <select
              id="zipCode"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            >
              <option value="560041">560041 - Jayanagar, Bangalore</option>
              <option value="560001">560001 - MG Road, Bangalore</option>
              <option value="110001">110001 - Connaught Place, Delhi</option>
            </select>
          </div>

          <div>
            <label htmlFor="centre" className="block mb-2 text-sm font-medium">
              Select Testing Centre
            </label>
            <select
              id="centre"
              value={centre}
              onChange={(e) => setCentre(e.target.value)}
              className="w-full bg-[#242938] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#48caed]"
            >
              <option value="SkillKwiz Jayanagar Centre, Bangalore">
                SkillKwiz Jayanagar Centre, Bangalore
              </option>
              <option value="SkillKwiz Koramangala Hub, Bangalore">
                SkillKwiz Koramangala Hub, Bangalore
              </option>
              <option value="SkillKwiz Central Centre, New Delhi">
                SkillKwiz Central Centre, New Delhi
              </option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Date Input with Clickable Mini Calendar Popover */}
            <div ref={datePickerRef} className="relative">
              <label className="block mb-2 text-sm font-medium">
                Select a Date
              </label>
              <div
                className={`flex items-center bg-[#242938] border rounded-lg px-4 py-3 text-white ${
                  dateError ? "border-red-400" : "border-white/10"
                }`}
              >
                <input
                  type="text"
                  maxLength={2}
                  value={month}
                  onChange={(e) => {
                    setMonth(e.target.value.replace(/\D/g, ""));
                    if (dateError) setDateError(null);
                  }}
                  placeholder="MM"
                  aria-label="Month"
                  className="w-12 bg-transparent focus:outline-none text-center placeholder-slate-400"
                />
                <span className="mx-1 text-slate-500">|</span>
                <input
                  type="text"
                  maxLength={2}
                  value={day}
                  onChange={(e) => {
                    setDay(e.target.value.replace(/\D/g, ""));
                    if (dateError) setDateError(null);
                  }}
                  placeholder="DD"
                  aria-label="Day"
                  className="w-12 bg-transparent focus:outline-none text-center placeholder-slate-400"
                />
                <span className="mx-1 text-slate-500">|</span>
                <input
                  type="text"
                  maxLength={4}
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value.replace(/\D/g, ""));
                    if (dateError) setDateError(null);
                  }}
                  placeholder="YYYY"
                  aria-label="Year"
                  className="w-16 bg-transparent focus:outline-none text-center placeholder-slate-400"
                />
                <button
                  type="button"
                  onClick={toggleCalendar}
                  aria-label="Open date calendar"
                  aria-expanded={showCalendar}
                  className="ml-auto p-1 rounded-md text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <Calendar className="w-5 h-5" />
                </button>
              </div>

              {dateError && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {dateError}
                </p>
              )}

              {/* Little Interactive Calendar Dropdown */}
              {showCalendar && (
                <div
                  role="dialog"
                  aria-label="Select assessment date"
                  className="absolute right-0 mt-2 w-72 rounded-xl bg-white text-slate-800 shadow-2xl border border-slate-200 p-3 z-30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={prevCalendarMonth}
                      aria-label="Previous month"
                      className="p-1.5 rounded-md hover:bg-slate-100 text-[#00418d]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-semibold text-[#00418d]">
                      {MONTHS[viewMonth]} {viewYear}
                    </span>
                    <button
                      type="button"
                      onClick={nextCalendarMonth}
                      aria-label="Next month"
                      className="p-1.5 rounded-md hover:bg-slate-100 text-[#00418d]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {WEEKDAYS.map((wd) => (
                      <span
                        key={wd}
                        className="text-[11px] font-semibold text-slate-400 py-1"
                      >
                        {wd}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center">
                    {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
                      <span key={`empty-${idx}`} />
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const d = idx + 1;
                      const cellDate = new Date(viewYear, viewMonth, d);
                      cellDate.setHours(0, 0, 0, 0);
                      const isPast = cellDate < today;
                      const isToday = cellDate.getTime() === today.getTime();
                      const isSelected =
                        Number(year) === viewYear &&
                        Number(month) === viewMonth + 1 &&
                        Number(day) === d;

                      return (
                        <button
                          key={d}
                          type="button"
                          disabled={isPast}
                          onClick={() => selectCalendarDate(d)}
                          className={`h-8 w-8 mx-auto rounded-lg text-xs font-medium transition-colors ${
                            isSelected
                              ? "bg-[#00418d] text-white font-semibold"
                              : isPast
                              ? "text-slate-300 cursor-not-allowed"
                              : isToday
                              ? "bg-blue-50 text-[#00418d] ring-1 ring-[#00418d]/40 hover:bg-blue-100"
                              : "hover:bg-slate-100 text-slate-700"
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium">
                Select Time
              </label>
              <div
                className={`flex items-center bg-[#242938] border rounded-lg px-4 py-3 text-white ${
                  timeError ? "border-red-400" : "border-white/10"
                }`}
              >
                <input
                  type="text"
                  maxLength={2}
                  value={hour}
                  onChange={(e) => {
                    setHour(e.target.value.replace(/\D/g, ""));
                    if (timeError) setTimeError(null);
                  }}
                  placeholder="09"
                  aria-label="Hour"
                  className="w-12 bg-transparent focus:outline-none text-center placeholder-slate-400"
                />
                <span className="mx-1 text-slate-500">|</span>
                <input
                  type="text"
                  maxLength={2}
                  value={minute}
                  onChange={(e) => {
                    setMinute(e.target.value.replace(/\D/g, ""));
                    if (timeError) setTimeError(null);
                  }}
                  placeholder="30"
                  aria-label="Minute"
                  className="w-12 bg-transparent focus:outline-none text-center placeholder-slate-400"
                />
                <span className="mx-1 text-slate-500">|</span>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  aria-label="AM or PM"
                  className="bg-[#242938] focus:outline-none text-white cursor-pointer"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
                <Clock className="ml-auto w-5 h-5 text-slate-300" />
              </div>
              {timeError && (
                <p className="mt-1 text-xs text-red-200 font-medium">
                  {timeError}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="px-16 py-3 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 shadow-lg transition-opacity"
          >
            Submit
          </button>
        </div>
      </form>

      {/* Clearly Visible Thank You Modal Popup */}
      {showThankYou &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="thank-you-title"
            onClick={() => setShowThankYou(false)}
          >
            <div
              className="relative w-full max-w-md rounded-2xl bg-white p-7 text-center shadow-2xl text-slate-900"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                aria-label="Close popup"
                className="absolute right-4 top-4 rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <CheckCircle2 className="h-9 w-9 text-emerald-600" />
              </div>

              <h2
                id="thank-you-title"
                className="text-2xl font-bold text-[#00418d] mb-2"
              >
                Thank You!
              </h2>
              <p className="text-sm text-slate-600 mb-5">
                Your skill assessment for <strong>{activeCompany.name}</strong>{" "}
                has been scheduled successfully. Confirmation details are below:
              </p>

              <div className="rounded-xl bg-[#f4f9ff] border border-blue-100 p-4 text-left text-sm text-slate-700 space-y-1.5 mb-6">
                <p>
                  <span className="font-semibold text-[#00418d]">Employer:</span>{" "}
                  {activeCompany.name}
                </p>
                <p>
                  <span className="font-semibold text-[#00418d]">Centre:</span>{" "}
                  {centre} ({country}, {zipCode})
                </p>
                <p>
                  <span className="font-semibold text-[#00418d]">Date:</span>{" "}
                  {formattedDate}
                </p>
                <p>
                  <span className="font-semibold text-[#00418d]">Time:</span>{" "}
                  {formattedTime}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowThankYou(false)}
                className="w-full rounded-lg bg-[#00418d] hover:bg-[#003270] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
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
