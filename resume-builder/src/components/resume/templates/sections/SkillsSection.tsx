
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    skills: ResumeFormData["skills"];
    config: TemplateConfig;
}

export default function SkillsSection({
    skills,
    config,
}: Props) {
    if (!skills?.length) return null;

    return (
        <ResumeSection
            title="Skills"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span
                        key={`${skill}-${index}`}
                        className="rounded-md px-2 py-1 text-sm"
                        style={{
                            color: config.styles.textColor,
                            backgroundColor: `${config.styles.secondaryColor}35`,
                        }}
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </ResumeSection>
    );
}
