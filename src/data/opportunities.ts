import type { Opportunity } from "../types";

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "horizon-studio",
    title: "Horizon Robotics Summer Studio",
    type: "research",
    summary:
      "An eight-week demo studio for students building perception experiments with limited lab access.",
    description:
      "Demo research program. Fellows draft a one-question study, collect data with a webcam or phone, and write a short paper with a fictional faculty reviewer. Designed for students who have never been invited into a lab.",
    tags: ["Robotics", "Computer Vision", "Python", "Research methods"],
    deadline: "April 18, 2026",
    effort: "8 weeks · 10 hrs / week",
    eligibility: "Any student with one shipped hardware or vision project",
    host: "Horizon Studio · demo host",
  },
  {
    id: "northstar-grant",
    title: "Northstar Independent Scholarship",
    type: "scholarship",
    summary:
      "A demo stipend for first-generation builders covering parts, travel, and a used laptop.",
    description:
      "Demo scholarship. Awards a one-time materials stipend and a writing coach. No GPA floor. Selection is based on a project notebook and a short essay about a problem you cannot stop thinking about.",
    tags: ["Scholarship pathway", "Education access", "Open Source Hardware"],
    deadline: "March 2, 2026",
    effort: "Application only",
    eligibility: "First-generation or independent learners",
    host: "Northstar Circle · demo host",
  },
  {
    id: "atlas-challenge",
    title: "Atlas Youth Robotics Challenge",
    type: "competition",
    summary:
      "A demo contest for small teams and solo builders. The field is a warehouse aisle, not an arena.",
    description:
      "Demo competition. Robots must identify a marked crate and ferry it two meters. Cardboard chassis are welcome. Judging weights documentation as heavily as speed.",
    tags: ["Robotics", "Arduino", "Competitions", "CAD"],
    deadline: "May 9, 2026",
    effort: "Weekend event + 6 weeks prep",
    eligibility: "Ages 16–22, teams of 1–4",
    host: "Atlas Circuit · demo host",
  },
  {
    id: "open-chassis",
    title: "Open Chassis Collaborative",
    type: "project",
    summary:
      "A demo open-hardware build where students publish a robot frame others can fork.",
    description:
      "Demo project. Contributors design one module — a wheel well, a sensor mast, a cheap gripper — and document it so a stranger can reproduce it. Mentors leave comments on pull requests, not in private threads.",
    tags: ["Open Source Hardware", "CAD", "Robotics", "Arduino"],
    deadline: "Rolling",
    effort: "Flexible · 4–6 weeks",
    eligibility: "Anyone who can share files publicly",
    host: "Open Chassis · demo host",
  },
  {
    id: "first-gen-circle",
    title: "First-Gen Research Mentorship Circle",
    type: "mentorship",
    summary:
      "A demo six-person circle for students who have never asked a researcher a question out loud.",
    description:
      "Demo mentorship offering. Weekly office hours cover how to write a cold email, how to read a paper without drowning, and how to describe a messy project as a research question.",
    tags: [
      "Research methods",
      "First-generation scholars",
      "Portfolio review",
    ],
    deadline: "February 20, 2026",
    effort: "12 weeks · 2 hrs / week",
    eligibility: "First-generation or no family in research",
    host: "Circle North · demo host",
  },
  {
    id: "signal-sight",
    title: "Signal & Sight Fellowship",
    type: "research",
    summary:
      "A demo fellowship pairing computer-vision projects with a reading group on perception.",
    description:
      "Demo research program. Fellows keep a public lab log, present one failed experiment, and leave with a two-page research brief a mentor can annotate.",
    tags: ["Computer Vision", "Python", "Machine Learning", "Research methods"],
    deadline: "June 1, 2026",
    effort: "10 weeks · 8 hrs / week",
    eligibility: "One vision or ML notebook to share",
    host: "Signal & Sight · demo host",
  },
  {
    id: "bridge-grant",
    title: "Bridge Grant for Independent Builders",
    type: "scholarship",
    summary:
      "A demo micro-grant that pays for sensors, filament, and a bus ticket to a showcase.",
    description:
      "Demo scholarship. Applications are a photo of your bench and a 200-word note about what the money would unlock. Reviewers are fictional advisors, not a foundation board.",
    tags: ["Open Source Hardware", "Robotics", "Scholarship pathway"],
    deadline: "April 4, 2026",
    effort: "Short form",
    eligibility: "Self-funded projects welcome",
    host: "Bridge Desk · demo host",
  },
  {
    id: "night-lab",
    title: "Night Lab Hardware Sprint",
    type: "competition",
    summary:
      "A demo 48-hour remote sprint. Build something that moves and write down what broke.",
    description:
      "Demo competition. Teams submit a 90-second film and a failure log. Mentors score curiosity and recovery, not polish. Solo entries are encouraged.",
    tags: ["Arduino", "Robotics", "Competitions", "Circuit Design"],
    deadline: "March 28, 2026",
    effort: "48 hours",
    eligibility: "Open to any student builder",
    host: "Night Lab · demo host",
  },
];

export const OPPORTUNITY_LABELS: Record<Opportunity["type"], string> = {
  scholarship: "Scholarship",
  research: "Research program",
  competition: "Competition",
  project: "Collaborative project",
  mentorship: "Mentorship offering",
};
