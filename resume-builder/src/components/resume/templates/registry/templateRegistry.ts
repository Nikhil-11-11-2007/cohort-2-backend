import type { ResumeTemplateId } from "@/constants/resumeTemplates";
import type { TemplateConfig } from "@/types/template.types";

import { templateConfigs } from "../configs/templateConfigs";

export const templateRegistry: Record<ResumeTemplateId, TemplateConfig> = templateConfigs

export const getTemplateConfig = (
    templateId: ResumeTemplateId
): TemplateConfig => {
    return templateRegistry[templateId] ?? templateRegistry.classic;
};