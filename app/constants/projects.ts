import { PROJECTS_CONTENT } from "@/app/content";
import type { Project } from "../types";

export const PROJECTS: Project[] = PROJECTS_CONTENT.map((project) => ({
  title: project.name,
  date: project.period ?? project.status ?? "",
  subtext: project.techStack?.length
    ? `${project.description}\n\n${project.techStack.join(" · ")}`
    : project.description,
  url: project.liveUrl ?? project.githubUrl,
  featured: project.featured,
}));
