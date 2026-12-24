
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    projects: ResumeFormData["projects"];
    config: TemplateConfig;
}

const normalizeUrl = (url: string) => {
    const trimmed = url.trim();

    if (!trimmed) return "";

    return /^https?:\/\//i.test(trimmed)
        ? trimmed
        : `https://${trimmed}`;
};

const formatDescription = (description: string) => {
    return description.replace(/\s*•\s*/g, "\n• ").trim();
};

export default function ProjectsSection({
    projects,
    config,
}: Props) {
    if (!projects?.length) return null;

    return (
        <ResumeSection
            title="Projects"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <div className="space-y-5">
                {projects.map((project, index) => (
                    <div key={index}>
                        <h3 className="font-semibold">
                            {project.title}
                        </h3>

                        {project.description && (
                            <p className="mt-2 whitespace-pre-line text-sm leading-6">
                                {formatDescription(project.description)}
                            </p>
                        )}

                        {project.techStack?.length > 0 && (
                            <p className="mt-2 text-sm">
                                <span className="font-semibold">
                                    Technologies:
                                </span>{" "}
                                {project.techStack.join(", ")}
                            </p>
                        )}

                        <div className="mt-2 flex flex-wrap gap-4 text-sm">
                            {project.githubUrl && (
                                <a
                                    href={normalizeUrl(project.githubUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium hover:underline"
                                    style={{
                                        color: config.styles.primaryColor,
                                    }}
                                >
                                    Source Code
                                </a>
                            )}

                            {project.liveUrl && (
                                <a
                                    href={normalizeUrl(project.liveUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium hover:underline"
                                    style={{
                                        color: config.styles.primaryColor,
                                    }}
                                >
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </ResumeSection>
    );
}
