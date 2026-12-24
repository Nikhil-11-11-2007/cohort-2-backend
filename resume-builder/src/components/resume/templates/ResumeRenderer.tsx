import type { ResumeFormData } from "@/schemas/resume.schema";
import type { ResumeSectionKey, TemplateConfig } from "@/types/template.types";
import type { ResumeTemplateId } from "@/constants/resumeTemplates";

import { getTemplateConfig } from "./registry/templateRegistry";

import ResumeHeader from "./sections/ResumeHeader";
import SummarySection from "./sections/SummarySection";
import EducationSection from "./sections/EducationSection";
import ExperienceSection from "./sections/ExperienceSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";
import CertificationsSection from "./sections/CertificationsSection";

import SingleColumnLayout from "./layouts/SingleColumnLayout";
import TwoColumnLayout from "./layouts/TwoColumnLayout";

interface ResumeRendererProps {
    data: ResumeFormData;
    templateId: ResumeTemplateId;
}

function renderSection(
    key: ResumeSectionKey,
    data: ResumeFormData,
    config: TemplateConfig
) {
    switch (key) {
        case "summary":
            return <SummarySection summary={data.summary} config={config} />;
        case "experience":
            return <ExperienceSection experiences={data.workExperience} config={config} />;
        case "projects":
            return <ProjectsSection projects={data.projects} config={config} />;
        case "education":
            return <EducationSection education={data.education} config={config} />;
        case "skills":
            return <SkillsSection skills={data.skills} config={config} />;
        case "certifications":
            return <CertificationsSection certifications={data.certifications} config={config} />;
        default:
            return null;
    }
}

export default function ResumeRenderer({
    data,
    templateId,
}: ResumeRendererProps) {
    const config = getTemplateConfig(templateId);

    const renderSections = (sectionKeys: ResumeSectionKey[]) =>
        sectionKeys.map((key) => (
            <div key={key}>
                {renderSection(key, data, config)}
            </div>
        ));

    return (
        <article
            className="min-h-[800px] w-full bg-white p-8 shadow-lg"
            style={{
                color: config.styles.textColor,
                fontFamily: config.styles.fontFamily,
                fontSize: config.styles.fontSize.body,
                backgroundColor: config.styles.backgroundColor,
            }}
        >
            <ResumeHeader data={data} config={config} />

            {config.layout === "single-column" ? (
                <SingleColumnLayout>
                    {renderSections(config.sectionOrder)}
                </SingleColumnLayout>
            ) : (
                <TwoColumnLayout
                    main={renderSections(config.columns?.main ?? [])}
                    sidebar={renderSections(config.columns?.sidebar ?? [])}
                />
            )}
        </article>
    );
}