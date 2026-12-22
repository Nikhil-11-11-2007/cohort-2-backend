import type { ResumeTemplateId } from "@/constants/resumeTemplates";

export type ResumeLayoutType = "single-column" | "two-column";

export interface TemplateConfig {
    id: ResumeTemplateId;
    name: string;
    description: string;

    layout: ResumeLayoutType;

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