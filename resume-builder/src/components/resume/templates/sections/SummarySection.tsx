
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

import ResumeSection from "./ResumeSection";

interface Props {
    summary: ResumeFormData["summary"];
    config: TemplateConfig;
}

export default function SummarySection({
    summary,
    config,
}: Props) {
    if (!summary) return null;

    return (
        <ResumeSection
            title="Professional Summary"
            color={config.styles.primaryColor}
            spacing={config.styles.spacing.section}
        >
            <p className="whitespace-pre-line text-sm leading-6">
                {summary}
            </p>
        </ResumeSection>
    );
}
