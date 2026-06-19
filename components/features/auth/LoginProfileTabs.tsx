import { Briefcase, Shield, UserRound } from "lucide-react";

import {
  LOGIN_PROFILE,
  LOGIN_PROFILE_CONFIG,
  type LoginProfile,
} from "@/lib/constants/auth";

const PROFILE_ICONS = {
  [LOGIN_PROFILE.FREELANCER]: UserRound,
  [LOGIN_PROFILE.GESTOR]: Briefcase,
  [LOGIN_PROFILE.ADMIN]: Shield,
} as const;

interface LoginProfileTabsProps {
  activeProfile: LoginProfile;
  onChange: (profile: LoginProfile) => void;
}

export function LoginProfileTabs({ activeProfile, onChange }: LoginProfileTabsProps) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {LOGIN_PROFILE_CONFIG.map((profile) => {
        const Icon = PROFILE_ICONS[profile.id];
        const isActive = activeProfile === profile.id;

        return (
          <button
            key={profile.id}
            type="button"
            onClick={() => onChange(profile.id)}
            className={`rounded-xl border p-3 text-left transition-colors ${
              isActive
                ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 shadow-sm"
                : "border-slate-200 dark:border-slate-700/50 bg-white dark:bg-[#0F172A] hover:border-slate-300 dark:hover:border-slate-600"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Icon
                size={16}
                className={isActive ? "text-orange-500" : "text-slate-400 dark:text-gray-500"}
              />
              <span
                className={`text-sm font-semibold ${
                  isActive
                    ? "text-orange-600 dark:text-orange-400"
                    : "text-slate-800 dark:text-gray-200"
                }`}
              >
                {profile.label}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-gray-400 leading-snug">
              {profile.description}
            </p>
          </button>
        );
      })}
    </div>
  );
}
