
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    education: ResumeFormData["education"];
    config: TemplateConfig;
}

export default function EducationSection({
    education,
    config,
}: Props) {
    if (!education?.length) return null;

    return (
        <ResumeSection
            title="Education"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <div className="space-y-4">
                {education.map((item, index) => (
                    <div key={index}>
                        <div className="flex flex-wrap justify-between gap-2">
                            <h3 className="font-semibold">
                                {item.degree}
                            </h3>

                            <span className="text-sm opacity-70">
                                {item.startDate} - {item.endDate}
                            </span>
                        </div>

                        <p className="text-sm">
                            {item.institute}
                        </p>
                    </div>
                ))}
            </div>
        </ResumeSection>
    );
}
