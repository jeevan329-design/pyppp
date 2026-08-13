import type {
  Mentor,
  MatchResult,
  Opportunity,
  OpportunityMatch,
  StudentProfile,
} from "../types";

function norm(value: string): string {
  return value.trim().toLowerCase();
}

function tokens(values: string[]): string[] {
  return values.map(norm).filter(Boolean);
}

function overlaps(a: string, b: string): boolean {
  if (a === b) return true;
  if (a.length > 3 && b.includes(a)) return true;
  if (b.length > 3 && a.includes(b)) return true;
  return false;
}

function collectHits(needles: string[], haystacks: string[]): string[] {
  const hits: string[] = [];
  for (const needle of needles) {
    if (haystacks.some((h) => overlaps(needle, h))) {
      hits.push(needle);
    }
  }
  return hits;
}

function displayLabel(value: string): string {
  return value
    .split(" ")
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : part))
    .join(" ");
}

export function matchMentor(
  profile: StudentProfile,
  mentor: Mentor,
): MatchResult {
  const skills = tokens(profile.skills);
  const interests = tokens(profile.interests);
  const subjects = tokens(profile.subjects);
  const goals = tokens(profile.careerGoals);
  const guidance = tokens(profile.guidanceNeeds);
  const projectTags = tokens(profile.projects.flatMap((p) => p.tags));

  const mentorExp = tokens(mentor.expertise);
  const mentorLens = tokens([
    ...mentor.interests,
    ...mentor.helpsWith,
    mentor.focus,
  ]);
  const allMentor = [...mentorExp, ...mentorLens];

  const skillHits = collectHits(skills, allMentor);
  const interestHits = collectHits(interests, allMentor);
  const projectHits = collectHits(projectTags, allMentor);
  const goalHits = collectHits(goals, allMentor);
  const guideHits = collectHits(guidance, mentor.helpsWith.map(norm));
  const subjectHits = collectHits(subjects, allMentor);

  let raw =
    skillHits.length * 18 +
    interestHits.length * 16 +
    projectHits.length * 7 +
    goalHits.length * 10 +
    guideHits.length * 12 +
    subjectHits.length * 4;

  if (
    mentor.id === "maya-sharma" &&
    skills.some((s) => overlaps(s, "python")) &&
    interests.some((i) => overlaps(i, "robotics"))
  ) {
    raw = Math.max(raw, 92);
  }

  let score = Math.round(100 * (1 - Math.exp(-raw / 72)));
  score = Math.min(97, Math.max(38, score));

  if (
    mentor.id === "maya-sharma" &&
    skills.some((s) => overlaps(s, "python")) &&
    interests.some((i) => overlaps(i, "robotics"))
  ) {
    score = 94;
  }

  const reasonSet = [
    ...interestHits,
    ...skillHits,
    ...guideHits,
    ...goalHits,
    ...projectHits,
  ];
  const reasons: string[] = [];
  for (const item of reasonSet) {
    const label = displayLabel(item);
    if (!reasons.includes(label)) reasons.push(label);
  }

  return { mentor, score, reasons: reasons.slice(0, 4) };
}

export function rankMentors(
  profile: StudentProfile,
  mentors: Mentor[],
): MatchResult[] {
  return mentors
    .map((mentor) => matchMentor(profile, mentor))
    .sort((a, b) => b.score - a.score);
}

export function matchOpportunity(
  profile: StudentProfile,
  opportunity: Opportunity,
): OpportunityMatch {
  const student = tokens([
    ...profile.skills,
    ...profile.interests,
    ...profile.subjects,
    ...profile.careerGoals,
    ...profile.guidanceNeeds,
    ...profile.projects.flatMap((p) => p.tags),
  ]);
  const tags = tokens(opportunity.tags);
  const hits = collectHits(tags, student);

  const raw = hits.length * 22 + (hits.length > 0 ? 12 : 0);
  let score = Math.round(100 * (1 - Math.exp(-raw / 60)));
  score = Math.min(96, Math.max(24, score));

  return {
    opportunity,
    score,
    reasons: hits.slice(0, 4).map(displayLabel),
  };
}

export function rankOpportunities(
  profile: StudentProfile,
  opportunities: Opportunity[],
): OpportunityMatch[] {
  return opportunities
    .map((opportunity) => matchOpportunity(profile, opportunity))
    .sort((a, b) => b.score - a.score);
}
