
"use client";

import { useFormContext } from "react-hook-form";

import type { ResumeFormData } from "@/schemas/resume.schema";
import type { ResumeTemplateId } from "@/constants/resumeTemplates";

import ResumeRenderer from "./templates/ResumeRenderer";

interface ResumePreviewProps {
    templateId: ResumeTemplateId;
}

export default function ResumePreview({
    templateId,
}: ResumePreviewProps) {
    const { watch } = useFormContext<ResumeFormData>();

    const data = watch();

    return (
        <div className="sticky top-6 max-h-[calc(100vh-48px)] overflow-y-auto rounded-2xl">
            <ResumeRenderer
                data={data}
                templateId={templateId}
            />
        </div>
    );
}
