export type OpportunityType =
  | "scholarship"
  | "research"
  | "competition"
  | "project"
  | "mentorship";

export type RequestStatus = "pending" | "sent";

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
}

export interface StudentProfile {
  name: string;
  headline: string;
  location: string;
  school: string;
  year: string;
  bio: string;
  avatar: string;
  interests: string[];
  skills: string[];
  subjects: string[];
  careerGoals: string[];
  guidanceNeeds: string[];
  projects: Project[];
}

export interface Mentor {
  id: string;
  name: string;
  title: string;
  focus: string;
  expertise: string[];
  interests: string[];
  helpsWith: string[];
  bio: string;
  image: string;
  availability: string;
  yearsExperience: number;
}

export interface Opportunity {
  id: string;
  title: string;
  type: OpportunityType;
  summary: string;
  description: string;
  tags: string[];
  deadline: string;
  effort: string;
  eligibility: string;
  host: string;
}

export interface MentorshipRequest {
  mentorId: string;
  note: string;
  date: string;
  status: RequestStatus;
}

export interface OpportunityAction {
  opportunityId: string;
  status: "applied" | "saved";
  note?: string;
  date: string;
}

export interface MentorInterest {
  name: string;
  email: string;
  focus: string;
  note: string;
  date: string;
}

export interface AppPersist {
  profile: StudentProfile;
  mentorshipRequests: MentorshipRequest[];
  opportunityActions: OpportunityAction[];
  mentorInterest: MentorInterest | null;
}

export interface MatchResult {
  mentor: Mentor;
  score: number;
  reasons: string[];
}

export interface OpportunityMatch {
  opportunity: Opportunity;
  score: number;
  reasons: string[];
}

export type GrowthStepId =
  | "profile"
  | "project"
  | "mentor"
  | "research"
  | "portfolio"
  | "apply";

export type StepState = "complete" | "current" | "upcoming";

export interface GrowthStep {
  id: GrowthStepId;
  label: string;
  detail: string;
  state: StepState;
}
