
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    experiences: ResumeFormData["workExperience"];
    config: TemplateConfig;
}

const formatDescription = (description: string) => {
    return description.replace(/\s*•\s*/g, "\n• ").trim();
};

export default function ExperienceSection({
    experiences,
    config,
}: Props) {
    if (!experiences?.length) return null;

    return (
        <ResumeSection
            title="Work Experience"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <div className="space-y-5">
                {experiences.map((item, index) => (
                    <div key={index}>
                        <div className="flex flex-wrap justify-between gap-2">
                            <h3 className="font-semibold">
                                {item.position}
                            </h3>

                            <span className="text-sm opacity-70">
                                {item.startDate} - {item.endDate}
                            </span>
                        </div>

                        <p className="text-sm font-medium opacity-80">
                            {item.company}
                        </p>

                        {item.description && (
                            <p className="mt-2 whitespace-pre-line text-sm leading-6">
                                {formatDescription(item.description)}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </ResumeSection>
    );
}
