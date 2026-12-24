
import type { ResumeTemplateId } from "@/constants/resumeTemplates";

export type ResumeLayoutType =
    | "single-column"
    | "two-column";

export type HeaderAlignment =
    | "left"
    | "center";

export type ResumeSectionKey =
    | "summary"
    | "experience"
    | "projects"
    | "education"
    | "skills"
    | "certifications";

export interface TemplateConfig {
    id: ResumeTemplateId;
    name: string;
    description: string;

    layout: ResumeLayoutType;

    headerAlignment: HeaderAlignment;

    // Used by single-column templates
    sectionOrder: ResumeSectionKey[];

    // Used by two-column templates
    columns?: {
        main: ResumeSectionKey[];
        sidebar: ResumeSectionKey[];
    };

    styles: {
        primaryColor: string;
        secondaryColor: string;
        textColor: string;
        headingColor: string;
        backgroundColor: string;

        fontFamily: string;

        fontSize: {
            name: string;
            heading: string;
            body: string;
        };

        spacing: {
            section: string;
            item: string;
        };
    };
}
