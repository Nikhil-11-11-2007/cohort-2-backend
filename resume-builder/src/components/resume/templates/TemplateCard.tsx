
"use client";

import type { TemplateConfig } from "@/types/template.types";
import { Check } from "lucide-react";

import type { ResumeSectionKey } from "@/types/template.types";

interface TemplateCardProps {
    template: TemplateConfig;
    selected: boolean;
    onSelect: () => void;
}

const sectionLabels: Record<ResumeSectionKey, string> = {
    summary: "SUMMARY",
    experience: "EXPERIENCE",
    projects: "PROJECTS",
    education: "EDUCATION",
    skills: "SKILLS",
    certifications: "CERTIFICATIONS",
};

export default function TemplateCard({
    template,
    selected,
    onSelect,
}: TemplateCardProps) {
    const { styles } = template;

    const isCentered = template.headerAlignment === "center";
    const isTwoColumn = template.layout === "two-column";

    return (
        <button
            type="button"
            onClick={onSelect}
            className={`group w-full rounded-2xl border-2 p-4 text-left transition-all ${selected
                    ? "border-blue-600 bg-blue-50/40 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
                }`}
        >
            {/* Mini Resume */}
            <div className="relative mb-4 flex h-64 justify-center overflow-hidden rounded-xl bg-gray-100 p-4">

                {selected && (
                    <div className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Check size={17} />
                    </div>
                )}

                <div
                    className="h-full w-[78%] overflow-hidden rounded-sm p-3 shadow-lg"
                    style={{
                        backgroundColor: styles.backgroundColor,
                        fontFamily: styles.fontFamily,
                        color: styles.textColor,
                    }}
                >
                    {/* Header */}
                    <div
                        className={`mb-3 border-b pb-2 ${isCentered ? "text-center" : "text-left"
                            }`}
                        style={{
                            borderColor: styles.secondaryColor,
                        }}
                    >
                        <div
                            className="font-bold"
                            style={{
                                color: styles.headingColor,
                                fontSize: "11px",
                            }}
                        >
                            YOUR NAME
                        </div>

                        <div className="mt-1 text-[5px] text-gray-500">
                            email@example.com
                        </div>

                        <div
                            className={`mt-1 flex gap-1 ${isCentered
                                    ? "justify-center"
                                    : "justify-start"
                                }`}
                        >
                            <span className="h-1 w-5 rounded bg-gray-300" />
                            <span className="h-1 w-5 rounded bg-gray-300" />
                            <span className="h-1 w-5 rounded bg-gray-300" />
                        </div>
                    </div>

                    {/* Dynamic Sections */}
                    {isTwoColumn ? (
                        <div className="grid grid-cols-[1.5fr_1fr] gap-2">

                            {/* Main Column */}
                            <div>
                                {(template.columns?.main ?? []).map(
                                    (section) => (
                                        <MiniSection
                                            key={section}
                                            section={section}
                                            template={template}
                                        />
                                    )
                                )}
                            </div>

                            {/* Sidebar */}
                            <div
                                className="border-l pl-2"
                                style={{
                                    borderColor: `${styles.secondaryColor}80`,
                                }}
                            >
                                {(template.columns?.sidebar ?? []).map(
                                    (section) => (
                                        <MiniSection
                                            key={section}
                                            section={section}
                                            template={template}
                                        />
                                    )
                                )}
                            </div>
                        </div>
                    ) : (
                        <div>
                            {template.sectionOrder.map((section) => (
                                <MiniSection
                                    key={section}
                                    section={section}
                                    template={template}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Template Information */}
            <div className="flex items-center justify-between gap-3">
                <div>
                    <h3 className="font-semibold text-gray-900">
                        {template.name}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                        {template.description}
                    </p>
                </div>

                {selected && (
                    <span className="shrink-0 text-xs font-semibold text-blue-600">
                        Selected
                    </span>
                )}
            </div>
        </button>
    );
}

function MiniSection({
    section,
    template,
}: {
    section: ResumeSectionKey;
    template: TemplateConfig;
}) {
    const { styles } = template;

    return (
        <div>
            <div
                className="mb-1 mt-2 text-[6px] font-bold tracking-wide"
                style={{
                    color: styles.primaryColor,
                }}
            >
                {sectionLabels[section]}
            </div>

            {section === "skills" ? (
                <div className="mt-1 flex flex-wrap gap-1">
                    {[1, 2, 3, 4].map((item) => (
                        <span
                            key={item}
                            className="h-2 w-5 rounded-sm"
                            style={{
                                backgroundColor: styles.secondaryColor,
                            }}
                        />
                    ))}
                </div>
            ) : (
                <div className="space-y-1">
                    <div className="h-1 w-full rounded bg-gray-200" />
                    <div className="h-1 w-[85%] rounded bg-gray-200" />
                    <div className="h-1 w-[65%] rounded bg-gray-200" />
                </div>
            )}
        </div>
    );
}
