import { DEFAULT_PROFILE } from "../data/defaults";
import type { AppPersist } from "../types";

const KEY = "gurusphere.v1";

export function emptyState(): AppPersist {
  return {
    profile: structuredClone(DEFAULT_PROFILE),
    mentorshipRequests: [],
    opportunityActions: [],
    mentorInterest: null,
  };
}

export function loadState(): AppPersist {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<AppPersist>;
    const base = emptyState();
    return {
      profile: {
        ...base.profile,
        ...parsed.profile,
        avatar: (parsed.profile?.avatar ?? base.profile.avatar).replace(
          /\.png$/,
          ".jpg",
        ),
      },
      mentorshipRequests: parsed.mentorshipRequests ?? [],
      opportunityActions: parsed.opportunityActions ?? [],
      mentorInterest: parsed.mentorInterest ?? null,
    };
  } catch {
    return emptyState();
  }
}

export function saveState(state: AppPersist): void {
  localStorage.setItem(KEY, JSON.stringify(state));
}
