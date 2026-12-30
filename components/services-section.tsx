"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { motion } from "framer-motion";
import LoginForm from "@/components/login-form";
import EmployeeRegistration from "@/components/employee-registeration";
import ScheduleAssessment from "@/components/schedule-assessment";
import EmployerRegistration from "@/components/employer-registeration";
import EmployerProfile from "@/components/employer-profile";
import EmployerAssessmentRequest from "@/components/employer-assessment-request";
import EmployerCandidateList from "@/components/employer-candidate-list";
import SuccessMessage from "@/components/success-message";

function ServicesPortalContent({
  isStandalonePage = false,
}: {
  isStandalonePage?: boolean;
}) {
  const searchParams = useSearchParams();
  const initialMode =
    searchParams.get("mode") === "signup" ? "signup" : "login";

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"employer" | "employee" | null>(
    null
  );
  const [showSignupChoices, setShowSignupChoices] = useState(
    initialMode === "signup"
  );

  const [employeeRegistrationSuccess, setEmployeeRegistrationSuccess] =
    useState(false);
  const [employerRegistrationSuccess, setEmployerRegistrationSuccess] =
    useState(false);

  const [employeeScreen, setEmployeeScreen] = useState<
    "registration" | "assessment"
  >("registration");
  const [employerScreen, setEmployerScreen] = useState<
    "registration" | "profile" | "assessment" | "candidates"
  >("registration");

  useEffect(() => {
    if (searchParams.get("mode") === "signup" && !isLoggedIn) {
      setShowSignupChoices(true);
    }
  }, [searchParams, isLoggedIn]);

  const handleLogin = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    setShowSignupChoices(false);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);

    // Existing users logging in go directly to their dashboard/assessment screen
    if (type === "employer") {
      setEmployerScreen("profile");
    } else {
      setEmployeeScreen("assessment");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType(null);
    setShowSignupChoices(false);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);
    setEmployeeScreen("assessment");
    setEmployerScreen("profile");
  };

  const handleSignUpStart = (type: "employer" | "employee") => {
    setIsLoggedIn(true);
    setUserType(type);
    setShowSignupChoices(false);
    setEmployeeRegistrationSuccess(false);
    setEmployerRegistrationSuccess(false);
    setEmployeeScreen("registration");
    setEmployerScreen("registration");
  };

  const handleEmployeeRegistrationComplete = () => {
    setEmployeeRegistrationSuccess(true);
  };

  const handleEmployerRegistrationComplete = () => {
    setEmployerRegistrationSuccess(true);
  };

  const continueToEmployeeAssessment = () => {
    setEmployeeRegistrationSuccess(false);
    setEmployeeScreen("assessment");
  };

  const continueToEmployerProfile = () => {
    setEmployerRegistrationSuccess(false);
    setEmployerScreen("profile");
  };

  return (
    <div
      className={`${
        isStandalonePage ? "min-h-screen pt-28 pb-16" : "py-14"
      } bg-[#050e2d] relative overflow-x-hidden`}
    >
      {/* Live Animated Background (with instant 80KB poster fallback) */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#050e2d]">
        <video
          className="absolute inset-0 w-full h-full object-cover opacity-90 transform-gpu"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/servicespage/services-bg.jpg"
        >
          <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-[#050e2d]/40" />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 max-w-5xl">
          {!isStandalonePage && (
            <div className="text-center text-white mb-8">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Our Services Portal
              </h2>
              <p className="text-blue-100 text-sm sm:text-base max-w-2xl mx-auto">
                Sign in as an employee to schedule assessments or as an employer
                to manage candidates and download verified reports.
              </p>
            </div>
          )}

          {!isLoggedIn ? (
            <motion.div
              key={showSignupChoices ? "signup-choice" : "login-card"}
              initial={{ y: 12, scale: 0.98 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="bg-gradient-to-br from-[#2b3b68]/95 to-[#51628e]/95 rounded-2xl p-8 max-w-md mx-auto shadow-2xl border border-white/15"
            >
              {showSignupChoices ? (
                <div className="text-white text-center space-y-5">
                  <h2 className="text-3xl font-semibold">Create Account</h2>
                  <p className="text-sm text-blue-100">
                    Select how you want to register with SkillKwiz.
                  </p>
                  <div className="space-y-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleSignUpStart("employee")}
                      className="w-full py-3 px-5 rounded-lg bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] text-white font-semibold hover:opacity-95 transition-opacity"
                    >
                      Register as Employee / Candidate
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSignUpStart("employer")}
                      className="w-full py-3 px-5 rounded-lg bg-[#f73e5d] hover:bg-[#e12d4d] text-white font-semibold transition-colors"
                    >
                      Register as Employer / Recruiter
                    </button>
                  </div>
                  <p className="text-sm text-blue-100 pt-2">
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => setShowSignupChoices(false)}
                      className="text-[#f6c648] font-semibold hover:underline"
                    >
                      Sign In
                    </button>
                  </p>
                </div>
              ) : (
                <LoginForm
                  onLogin={handleLogin}
                  onSignUp={handleSignUpStart}
                />
              )}
            </motion.div>
          ) : (
            <>
              {/* Top utility bar with Back / Sign Out */}
              <div className="flex items-center justify-between mb-4">
                {userType === "employee" &&
                employeeScreen === "assessment" &&
                !employeeRegistrationSuccess ? (
                  <button
                    type="button"
                    onClick={() => setEmployeeScreen("registration")}
                    className="text-white hover:text-[#f6c648] inline-flex items-center gap-1 text-sm font-medium transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                    Registration Form
                  </button>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-xs sm:text-sm text-blue-100 hover:text-white bg-white/10 hover:bg-white/20 px-4 py-1.5 rounded-full border border-white/20 transition-colors"
                >
                  Log Out
                </button>
              </div>

              {userType === "employee" ? (
                <div className="bg-gradient-to-br from-[#2b3b68]/95 to-[#51628e]/95 rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/15">
                  {employeeRegistrationSuccess ? (
                    <SuccessMessage
                      title="Registration Successful!"
                      message="Your employee account has been created successfully. You can now proceed to schedule your assessment."
                      buttonText="Continue to Assessment"
                      onContinue={continueToEmployeeAssessment}
                    />
                  ) : employeeScreen === "registration" ? (
                    <EmployeeRegistration
                      onNext={handleEmployeeRegistrationComplete}
                    />
                  ) : (
                    <ScheduleAssessment />
                  )}
                </div>
              ) : (
                <>
                  {employerRegistrationSuccess ? (
                    <div className="bg-gradient-to-br from-[#2b3b68]/95 to-[#51628e]/95 rounded-2xl p-8 shadow-2xl border border-white/15">
                      <SuccessMessage
                        title="Registration Successful!"
                        message="Your employer account has been created successfully. You can now access all employer features."
                        buttonText="Continue to Profile"
                        onContinue={continueToEmployerProfile}
                      />
                    </div>
                  ) : employerScreen === "registration" ? (
                    <div className="bg-gradient-to-br from-[#2b3b68]/95 to-[#51628e]/95 rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/15">
                      <EmployerRegistration
                        onSubmit={handleEmployerRegistrationComplete}
                      />
                    </div>
                  ) : (
                    <>
                      <div className="bg-white/20 rounded-xl p-1 mb-5">
                        <div className="grid grid-cols-3 gap-1">
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("profile")}
                            className={`py-3 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors ${
                              employerScreen === "profile"
                                ? "bg-[#00418d] shadow-md"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Profile
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("assessment")}
                            className={`py-3 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors ${
                              employerScreen === "assessment"
                                ? "bg-[#00418d] shadow-md"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Assessment Request
                          </button>
                          <button
                            type="button"
                            onClick={() => setEmployerScreen("candidates")}
                            className={`py-3 px-4 text-center text-white text-sm sm:text-base font-medium rounded-lg transition-colors ${
                              employerScreen === "candidates"
                                ? "bg-[#00418d] shadow-md"
                                : "hover:bg-white/10"
                            }`}
                          >
                            Candidate List
                          </button>
                        </div>
                      </div>

                      <motion.div
                        key={employerScreen}
                        initial={{ y: 10 }}
                        animate={{ y: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="bg-gradient-to-br from-[#2b3b68]/95 to-[#51628e]/95 rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/15"
                      >
                        {employerScreen === "profile" && <EmployerProfile />}
                        {employerScreen === "assessment" && (
                          <EmployerAssessmentRequest />
                        )}
                        {employerScreen === "candidates" && (
                          <EmployerCandidateList />
                        )}
                      </motion.div>
                    </>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

interface ServicesSectionProps {
  isStandalonePage?: boolean;
}

export default function ServicesSection({
  isStandalonePage = false,
}: ServicesSectionProps) {
  return (
    <Suspense
      fallback={
        <div
          className={`${
            isStandalonePage ? "min-h-[calc(100vh-5rem)]" : "py-20"
          } bg-[#050e2d] flex items-center justify-center text-white`}
        >
          Loading portal...
        </div>
      }
    >
      <ServicesPortalContent isStandalonePage={isStandalonePage} />
    </Suspense>
  );
}
