
import {
    templateConfigs,
} from "../configs/templateConfigs";

import {
    DEFAULT_RESUME_TEMPLATE,
} from "@/constants/resumeTemplates";

import type { ResumeTemplateId } from "@/constants/resumeTemplates";

export const templateRegistry = templateConfigs;

export const getTemplateConfig = (
    templateId: ResumeTemplateId
) => {
    return templateRegistry[templateId]
        ?? templateRegistry[DEFAULT_RESUME_TEMPLATE];
};
