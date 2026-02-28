import { User, Mail, Lock } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="min-h-screen relative">
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[length:16px_16px] opacity-30 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 py-6 space-y-8">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-medium text-slate-900 tracking-tight">
            Profile Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            View your account details and update your password.
          </p>
        </div>

        <div className="space-y-8">
          {/* User Information Display */}
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              User Information
            </h3>

            <div className="space-y-4">
              {/* Username */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="w-full h-10 pl-9 pr-3 flex items-center border border-slate-200 rounded-lg bg-slate-50 text-sm text-slate-900">
                    peter_mac
                  </div>
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="w-full h-10 pl-9 pr-3 flex items-center border border-slate-200 rounded-lg bg-slate-50 text-sm text-slate-900">
                    peter@example.com
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Change Password Form */}
          <div className="bg-white/80 backdrop-blur-xl border border-slate-200/60 rounded-2xl shadow-xl shadow-slate-200/50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">
              Change Password
            </h3>

            <form className="space-y-4">
              {/* Current password */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Current Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full h-10 pl-9 pr-3 border border-slate-200 rounded-lg bg-white text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  />
                </div>
              </div>

              {/* New password */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="At least 6 characters"
                    className="w-full h-10 pl-9 pr-3 border border-slate-200 rounded-lg bg-white text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Confirm new password */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1.5">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-4 w-4 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="Repeat new password"
                    className="w-full h-10 pl-9 pr-3 border border-slate-200 rounded-lg bg-white text-sm text-slate-900 placeholder-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Action */}
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg bg-slate-900 text-white px-4 py-2 text-sm font-semibold hover:opacity-90 transition"
                >
                  Change Password
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}