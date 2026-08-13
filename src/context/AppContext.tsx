import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { loadState, saveState, emptyState } from "../lib/storage";
import type {
  AppPersist,
  MentorInterest,
  Project,
  StudentProfile,
} from "../types";

interface Toast {
  id: number;
  message: string;
}

interface AppContextValue {
  state: AppPersist;
  toast: Toast | null;
  showToast: (message: string) => void;
  updateProfile: (patch: Partial<StudentProfile>) => void;
  setProfile: (profile: StudentProfile) => void;
  addProject: (project: Project) => void;
  updateProject: (project: Project) => void;
  removeProject: (id: string) => void;
  requestMentorship: (mentorId: string, note: string) => void;
  hasRequested: (mentorId: string) => boolean;
  applyToOpportunity: (opportunityId: string, note?: string) => void;
  toggleSaveOpportunity: (opportunityId: string) => void;
  actionFor: (opportunityId: string) => AppPersist["opportunityActions"][number] | undefined;
  submitMentorInterest: (interest: Omit<MentorInterest, "date">) => void;
  resetDemo: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppPersist>(() => loadState());
  const [toast, setToast] = useState<Toast | null>(null);

  const persist = useCallback((next: AppPersist) => {
    setState(next);
    saveState(next);
  }, []);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 2800);
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<StudentProfile>) => {
      persist({ ...state, profile: { ...state.profile, ...patch } });
    },
    [persist, state],
  );

  const setProfile = useCallback(
    (profile: StudentProfile) => {
      persist({ ...state, profile });
    },
    [persist, state],
  );

  const addProject = useCallback(
    (project: Project) => {
      persist({
        ...state,
        profile: {
          ...state.profile,
          projects: [project, ...state.profile.projects],
        },
      });
    },
    [persist, state],
  );

  const updateProject = useCallback(
    (project: Project) => {
      persist({
        ...state,
        profile: {
          ...state.profile,
          projects: state.profile.projects.map((item) =>
            item.id === project.id ? project : item,
          ),
        },
      });
    },
    [persist, state],
  );

  const removeProject = useCallback(
    (id: string) => {
      persist({
        ...state,
        profile: {
          ...state.profile,
          projects: state.profile.projects.filter((item) => item.id !== id),
        },
      });
    },
    [persist, state],
  );

  const requestMentorship = useCallback(
    (mentorId: string, note: string) => {
      if (state.mentorshipRequests.some((item) => item.mentorId === mentorId)) {
        return;
      }
      persist({
        ...state,
        mentorshipRequests: [
          ...state.mentorshipRequests,
          {
            mentorId,
            note,
            date: new Date().toISOString(),
            status: "sent",
          },
        ],
      });
    },
    [persist, state],
  );

  const hasRequested = useCallback(
    (mentorId: string) =>
      state.mentorshipRequests.some((item) => item.mentorId === mentorId),
    [state.mentorshipRequests],
  );

  const applyToOpportunity = useCallback(
    (opportunityId: string, note?: string) => {
      const rest = state.opportunityActions.filter(
        (item) => item.opportunityId !== opportunityId,
      );
      persist({
        ...state,
        opportunityActions: [
          ...rest,
          {
            opportunityId,
            status: "applied",
            note,
            date: new Date().toISOString(),
          },
        ],
      });
    },
    [persist, state],
  );

  const toggleSaveOpportunity = useCallback(
    (opportunityId: string) => {
      const existing = state.opportunityActions.find(
        (item) => item.opportunityId === opportunityId,
      );
      if (existing?.status === "applied") return;
      if (existing?.status === "saved") {
        persist({
          ...state,
          opportunityActions: state.opportunityActions.filter(
            (item) => item.opportunityId !== opportunityId,
          ),
        });
        return;
      }
      persist({
        ...state,
        opportunityActions: [
          ...state.opportunityActions,
          {
            opportunityId,
            status: "saved",
            date: new Date().toISOString(),
          },
        ],
      });
    },
    [persist, state],
  );

  const actionFor = useCallback(
    (opportunityId: string) =>
      state.opportunityActions.find((item) => item.opportunityId === opportunityId),
    [state.opportunityActions],
  );

  const submitMentorInterest = useCallback(
    (interest: Omit<MentorInterest, "date">) => {
      persist({
        ...state,
        mentorInterest: { ...interest, date: new Date().toISOString() },
      });
    },
    [persist, state],
  );

  const resetDemo = useCallback(() => {
    persist(emptyState());
  }, [persist]);

  const value = useMemo(
    () => ({
      state,
      toast,
      showToast,
      updateProfile,
      setProfile,
      addProject,
      updateProject,
      removeProject,
      requestMentorship,
      hasRequested,
      applyToOpportunity,
      toggleSaveOpportunity,
      actionFor,
      submitMentorInterest,
      resetDemo,
    }),
    [
      state,
      toast,
      showToast,
      updateProfile,
      setProfile,
      addProject,
      updateProject,
      removeProject,
      requestMentorship,
      hasRequested,
      applyToOpportunity,
      toggleSaveOpportunity,
      actionFor,
      submitMentorInterest,
      resetDemo,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
