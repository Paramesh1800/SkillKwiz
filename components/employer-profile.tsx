import { Edit } from "lucide-react";

export default function EmployerProfile() {
  return (
    <div className="text-white">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-white/10 rounded-xl p-6 border border-white/10">
        {/* Clean initials avatar (replaced missing /images/profile-pic.png) */}
        <div className="w-32 h-32 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-[#48caed] via-[#2a8bea] to-[#00418d] flex items-center justify-center text-white text-4xl font-bold shadow-xl border-4 border-white/30 flex-shrink-0">
          RJ
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex justify-center md:justify-between items-start gap-4">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">Robert Jane</h1>
            <button
              type="button"
              aria-label="Edit profile"
              className="text-white/80 hover:text-white transition-colors"
            >
              <Edit className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl text-[#f6c648] font-medium mb-4">Amazon</h2>

          <div className="space-y-2 text-blue-50">
            <p className="text-base sm:text-lg">
              <span className="font-semibold text-white">Department: </span>
              Human Resources
            </p>
            <p className="text-base sm:text-lg">
              <span className="font-semibold text-white">Contact No: </span>
              +91 6380101407
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
