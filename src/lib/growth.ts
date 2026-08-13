import type {
  AppPersist,
  GrowthStep,
  GrowthStepId,
  StepState,
} from "../types";

const ORDER: GrowthStepId[] = [
  "profile",
  "project",
  "mentor",
  "research",
  "portfolio",
  "apply",
];

export function isProfileReady(state: AppPersist): boolean {
  const p = state.profile;
  return (
    p.name.trim().length > 1 &&
    p.skills.length >= 2 &&
    p.interests.length >= 1 &&
    p.bio.trim().length > 20
  );
}

export function completedMap(state: AppPersist): Record<GrowthStepId, boolean> {
  const researchApplied = state.opportunityActions.some((action) => {
    if (action.status !== "applied") return false;
    return [
      "horizon-studio",
      "signal-sight",
      "first-gen-circle",
    ].includes(action.opportunityId);
  });

  const anyApplied = state.opportunityActions.some(
    (action) => action.status === "applied",
  );

  return {
    profile: isProfileReady(state),
    project: state.profile.projects.length >= 1,
    mentor: state.mentorshipRequests.length >= 1,
    research: researchApplied,
    portfolio: state.profile.projects.length >= 3,
    apply: anyApplied,
  };
}

export function buildGrowth(state: AppPersist): {
  steps: GrowthStep[];
  percent: number;
  completedCount: number;
} {
  const done = completedMap(state);
  const completedCount = ORDER.filter((id) => done[id]).length;
  const firstOpen = ORDER.find((id) => !done[id]);

  const copy: Record<GrowthStepId, { label: string; detail: string }> = {
    profile: {
      label: "Create profile",
      detail: "Add skills, interests, and what you want help with.",
    },
    project: {
      label: "Build first project",
      detail: "Document one thing you have already made.",
    },
    mentor: {
      label: "Find a mentor",
      detail: "Request guidance from a matched demo mentor.",
    },
    research: {
      label: "Join research project",
      detail: "Apply to a research or mentorship offering.",
    },
    portfolio: {
      label: "Build portfolio",
      detail: "Document three projects so the work reads as a body, not a one-off.",
    },
    apply: {
      label: "Apply for opportunity",
      detail: "Send a demo application to any listing.",
    },
  };

  const steps: GrowthStep[] = ORDER.map((id) => {
    let stateFlag: StepState = "upcoming";
    if (done[id]) stateFlag = "complete";
    else if (id === firstOpen) stateFlag = "current";
    return { id, state: stateFlag, ...copy[id] };
  });

  const percent = Math.round((completedCount / ORDER.length) * 100);
  return { steps, percent, completedCount };
}
