export const RESUME_TEMPLATE_IDS = [
    "classic",
    "modern",
    "minimal",
    "professional",
    "creative",
    "executive",
] as const;

export type ResumeTemplateId =
    (typeof RESUME_TEMPLATE_IDS)[number];

export const DEFAULT_RESUME_TEMPLATE: ResumeTemplateId = "classic";

export const isValidResumeTemplate = (
    templateId: unknown
): templateId is ResumeTemplateId => {
    return (
        typeof templateId === "string" &&
        RESUME_TEMPLATE_IDS.includes(templateId as ResumeTemplateId)
    );
};