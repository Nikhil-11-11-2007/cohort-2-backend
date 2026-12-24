
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    certifications: ResumeFormData["certifications"];
    config: TemplateConfig;
}

export default function CertificationsSection({
    certifications,
    config,
}: Props) {
    if (!certifications?.length) return null;

    return (
        <ResumeSection
            title="Certifications"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <ul className="list-inside list-disc space-y-1 text-sm">
                {certifications.map((certification, index) => (
                    <li key={index}>
                        {certification}
                    </li>
                ))}
            </ul>
        </ResumeSection>
    );
}
