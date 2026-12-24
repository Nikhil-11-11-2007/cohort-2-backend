
import type { ReactNode } from "react";

import type { ResumeFormData } from "@/schemas/resume.schema";
import type {
    ResumeSectionKey,
} from "@/types/template.types";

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

export default function ResumeRenderer({
    data,
    templateId,
}: ResumeRendererProps) {
    const config = getTemplateConfig(templateId);

    // All reusable sections
    const sectionComponents: Record<
        ResumeSectionKey,
        ReactNode
    > = {
        summary: (
            <SummarySection
                summary={data.summary}
                config={config}
            />
        ),

        experience: (
            <ExperienceSection
                experiences={data.workExperience}
                config={config}
            />
        ),

        projects: (
            <ProjectsSection
                projects={data.projects}
                config={config}
            />
        ),

        education: (
            <EducationSection
                education={data.education}
                config={config}
            />
        ),

        skills: (
            <SkillsSection
                skills={data.skills}
                config={config}
            />
        ),

        certifications: (
            <CertificationsSection
                certifications={data.certifications}
                config={config}
            />
        ),
    };

    // Render sections in the requested order
    const renderSections = (
        sectionKeys: ResumeSectionKey[]
    ) => {
        return sectionKeys.map((key) => (
            <div key={key}>
                {sectionComponents[key]}
            </div>
        ));
    };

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
            {/* Header alignment comes from config */}
            <ResumeHeader
                data={data}
                config={config}
            />

            {/* Single Column */}
            {config.layout === "single-column" && (
                <SingleColumnLayout>
                    {renderSections(config.sectionOrder)}
                </SingleColumnLayout>
            )}

            {/* Two Column */}
            {config.layout === "two-column" && (
                <TwoColumnLayout
                    main={renderSections(
                        config.columns?.main ?? []
                    )}
                    sidebar={renderSections(
                        config.columns?.sidebar ?? []
                    )}
                />
            )}
        </article>
    );
}
