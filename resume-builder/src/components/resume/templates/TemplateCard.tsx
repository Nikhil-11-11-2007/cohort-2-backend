"use client";

import type { TemplateConfig } from "@/types/template.types";
import { Check } from "lucide-react";

interface TemplateCardProps {
    template: TemplateConfig;
    selected: boolean;
    onSelect: () => void;
}

export default function TemplateCard({
    template,
    selected,
    onSelect,
}: TemplateCardProps) {
    const { styles } = template;

    return (
        <button
            type="button"
            onClick={onSelect}
            className={`group w-full rounded-2xl border-2 p-4 text-left transition-all ${
                selected
                    ? "border-blue-600 bg-blue-50/40 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300 hover:shadow-md"
            }`}
        >
            {/* Preview */}
            <div className="relative mb-4 flex h-64 justify-center overflow-hidden rounded-xl bg-gray-100 p-4">

                {selected && (
                    <div className="absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white">
                        <Check size={17} />
                    </div>
                )}

                <div
                    className="h-full w-[75%] overflow-hidden rounded-sm bg-white p-4 shadow-lg"
                    style={{
                        fontFamily: styles.fontFamily,
                    }}
                >
                    {/* Name */}
                    <div
                        className="mb-3 border-b pb-3"
                        style={{
                            borderColor: styles.secondaryColor,
                        }}
                    >
                        <div
                            className="font-bold"
                            style={{
                                color: styles.headingColor,
                                fontSize: "14px",
                            }}
                        >
                            YOUR NAME
                        </div>

                        <div className="mt-1 text-[7px] text-gray-500">
                            email@example.com | Location
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="mb-3">
                        <div
                            className="mb-2 text-[9px] font-bold"
                            style={{
                                color: styles.primaryColor,
                            }}
                        >
                            SUMMARY
                        </div>

                        <div className="space-y-1">
                            <div className="h-1 w-full rounded bg-gray-200" />
                            <div className="h-1 w-[85%] rounded bg-gray-200" />
                            <div className="h-1 w-[70%] rounded bg-gray-200" />
                        </div>
                    </div>

                    {/* Experience */}
                    <div className="mb-3">
                        <div
                            className="mb-2 text-[9px] font-bold"
                            style={{
                                color: styles.primaryColor,
                            }}
                        >
                            EXPERIENCE
                        </div>

                        <div className="space-y-2">
                            {[1, 2].map((item) => (
                                <div key={item}>
                                    <div className="h-1 w-[60%] rounded bg-gray-400" />

                                    <div className="mt-2 space-y-1">
                                        <div className="h-1 w-full rounded bg-gray-200" />
                                        <div className="h-1 w-[85%] rounded bg-gray-200" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Skills */}
                    <div>
                        <div
                            className="mb-2 text-[9px] font-bold"
                            style={{
                                color: styles.primaryColor,
                            }}
                        >
                            SKILLS
                        </div>

                        <div className="flex flex-wrap gap-1">
                            {[1, 2, 3, 4, 5].map((item) => (
                                <div
                                    key={item}
                                    className="h-3 w-8 rounded"
                                    style={{
                                        backgroundColor: styles.secondaryColor,
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Details */}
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