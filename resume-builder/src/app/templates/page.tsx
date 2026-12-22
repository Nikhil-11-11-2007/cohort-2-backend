"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";

import Navbar from "@/components/shared/Navbar";
import Protected from "@/components/Protected";

import TemplateCard from "@/components/resume/templates/TemplateCard";

import { templateRegistry } from "@/components/resume/templates/registry/templateRegistry";

import {
    DEFAULT_RESUME_TEMPLATE,
    RESUME_TEMPLATE_IDS,
} from "@/constants/resumeTemplates";

import { createResumeApi } from "@/apis/resume.api";

import type { ResumeTemplateId } from "@/constants/resumeTemplates";

export default function TemplatesPage() {
    const router = useRouter();

    const [selectedTemplate, setSelectedTemplate] =
        useState<ResumeTemplateId>(DEFAULT_RESUME_TEMPLATE);

    const [isCreating, setIsCreating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleCreateResume = async () => {
        try {
            setIsCreating(true);
            setError(null);

            const response = await createResumeApi(selectedTemplate);

            if (!response.success || !response.data?._id) {
                throw new Error(
                    response.message || "Unable to create resume"
                );
            }

            router.push(`/resume/${response.data._id}`);

        } catch (error: unknown) {
            const message =
                error instanceof Error
                    ? error.message
                    : "Something went wrong";

            setError(message);
        } finally {
            setIsCreating(false);
        }
    };

    return (
        <Protected>
            <Navbar />

            <main className="min-h-screen bg-gray-50 px-5 py-10 sm:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Header */}
                    <div className="mb-8">
                        <button
                            onClick={() => router.back()}
                            className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-blue-600"
                        >
                            <ArrowLeft size={17} />
                            Back
                        </button>

                        <p className="text-sm font-semibold text-blue-600">
                            RESUME TEMPLATES
                        </p>

                        <h1 className="mt-2 text-3xl font-bold text-gray-900 sm:text-4xl">
                            Choose your resume template
                        </h1>

                        <p className="mt-3 max-w-2xl text-gray-600">
                            Select a professional template that matches
                            your career goals. You can change it later.
                        </p>
                    </div>

                    {/* Template Grid */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        {RESUME_TEMPLATE_IDS.map((templateId) => {
                            const template = templateRegistry[templateId];

                            return (
                                <TemplateCard
                                    key={templateId}
                                    template={template}
                                    selected={
                                        selectedTemplate === templateId
                                    }
                                    onSelect={() =>
                                        setSelectedTemplate(templateId)
                                    }
                                />
                            );
                        })}

                    </div>

                    {/* Error */}
                    {error && (
                        <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Footer */}
                    <div className="mt-10 flex flex-col justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center">

                        <div>
                            <p className="text-sm text-gray-500">
                                Selected template
                            </p>

                            <p className="mt-1 font-semibold text-gray-900">
                                {templateRegistry[selectedTemplate].name}
                            </p>
                        </div>

                        <button
                            onClick={handleCreateResume}
                            disabled={isCreating}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isCreating ? (
                                <>
                                    <Loader2
                                        size={18}
                                        className="animate-spin"
                                    />
                                    Creating...
                                </>
                            ) : (
                                "Create Resume"
                            )}
                        </button>
                    </div>

                </div>
            </main>
        </Protected>
    );
}