
import type { ResumeTemplateId } from "@/constants/resumeTemplates";
import { RESUME_TEMPLATE_IDS } from "@/constants/resumeTemplates";

import { templateRegistry } from "../templates/registry/templateRegistry";

interface Props {
    templateId: ResumeTemplateId;
    onTemplateChange: (templateId: ResumeTemplateId) => void;
}

export default function ResumeBuilderHeader({
    templateId,
    onTemplateChange,
}: Props) {
    return (
        <div className="mx-auto mb-8 max-w-[1600px]">
            <h1 className="text-3xl font-bold text-gray-900">
                Resume Builder
            </h1>

            <p className="mt-2 text-gray-500">
                Build and preview your ATS-friendly resume.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
                <label
                    htmlFor="templateId"
                    className="text-sm font-medium text-gray-700"
                >
                    Resume Template
                </label>

                <select
                    id="templateId"
                    value={templateId}
                    onChange={(event) =>
                        onTemplateChange(
                            event.target.value as ResumeTemplateId
                        )
                    }
                    className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    {RESUME_TEMPLATE_IDS.map((id) => (
                        <option key={id} value={id}>
                            {templateRegistry[id].name}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
