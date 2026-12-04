export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "student-portfolio",
    name: "Student Portfolio",
    description:
      "A personal site introducing my work, interests, and progress as a BSIT student.",
  },
  {
    slug: "bohol-travel-guide",
    name: "Bohol Travel Guide",
    description:
      "A simple guide to places to visit, local food to try, and travel tips for Bohol.",
  },
  {
    slug: "study-planner",
    name: "Study Planner",
    description:
      "A planner concept for organizing school tasks, deadlines, and study sessions.",
  },
];