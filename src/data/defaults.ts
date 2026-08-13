import type { StudentProfile } from "../types";

export const DEFAULT_PROFILE: StudentProfile = {
  name: "Priya Mehta",
  headline: "First-year engineering student building robots from spare parts",
  location: "Pune, India",
  school: "Independent learner · demo profile",
  year: "First year",
  bio: "I taught myself Python from public lectures and built a line-following robot with leftover Arduino boards. I do not have family in research or engineering, and I am looking for a mentor who can help me turn late-night projects into a real research pathway.",
  avatar: "/images/students/priya-mehta.jpg",
  interests: ["Robotics", "Computer Vision", "Open Source Hardware"],
  skills: ["Python", "Arduino", "CAD", "Linear Algebra"],
  subjects: ["Physics", "Computer Science", "Calculus"],
  careerGoals: [
    "Robotics research",
    "Human-robot interaction",
    "Independent builder-to-researcher path",
  ],
  guidanceNeeds: [
    "Research methods",
    "Portfolio review",
    "Finding competitions",
  ],
  projects: [
    {
      id: "line-follower",
      title: "Line-following rover",
      description:
        "A two-motor Arduino rover that follows high-contrast tape using IR reflectance sensors. I wrote a simple PID loop after the first version overshot every corner.",
      tags: ["Arduino", "Robotics", "Control Systems"],
      year: "2024",
    },
    {
      id: "desk-arm",
      title: "Desk-mounted vision tracker",
      description:
        "A Python script that tracks a colored marker with a webcam and maps its position to a 3-DOF cardboard arm. Rough, but it taught me how perception and actuation talk to each other.",
      tags: ["Python", "Computer Vision", "Robotics"],
      year: "2025",
    },
  ],
};

export const SUGGESTED_SKILLS = [
  "Python",
  "Arduino",
  "CAD",
  "ROS",
  "C++",
  "Machine Learning",
  "Circuit Design",
  "Linear Algebra",
  "JavaScript",
  "Statistics",
];

export const SUGGESTED_INTERESTS = [
  "Robotics",
  "Computer Vision",
  "Aerospace",
  "Climate Tech",
  "Human-computer interaction",
  "Open Source Hardware",
  "Biomedical devices",
  "Education access",
];

export const SUGGESTED_SUBJECTS = [
  "Physics",
  "Computer Science",
  "Calculus",
  "Biology",
  "Chemistry",
  "Design",
  "Economics",
];

export const SUGGESTED_GOALS = [
  "Robotics research",
  "Human-robot interaction",
  "Software engineering",
  "Scholarship pathway",
  "Competition circuit",
  "Hardware startup",
];

export const SUGGESTED_GUIDANCE = [
  "Research methods",
  "Portfolio review",
  "Finding competitions",
  "Scholarship applications",
  "Lab introductions",
  "Interview practice",
];
