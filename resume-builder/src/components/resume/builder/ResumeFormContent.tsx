
import { useFormContext } from "react-hook-form";
import type { ResumeFormData } from "@/schemas/resume.schema";

import PersonalInfoStep from "../steps/PersonalInfoStep";
import SummaryStep from "../steps/SummaryStep";
import EducationStep from "../steps/EducationStep";
import ExperienceStep from "../steps/ExperienceStep";
import ProjectsStep from "../steps/ProjectsStep";
import SkillsStep from "../steps/SkillsStep";
import CertificationsStep from "../steps/CertificationStep";

export default function ResumeFormContent() {
    const {
        register,
        formState: { errors },
    } = useFormContext<ResumeFormData>();

    return (
        <div className="space-y-6">

            {/* Resume Title */}
            <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-900">
                        Resume Details
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Give your resume a name for easy identification.
                    </p>
                </div>

                <label
                    htmlFor="title"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Resume Title
                </label>

                <input
                    id="title"
                    type="text"
                    placeholder="e.g. Frontend Developer Resume"
                    {...register("title")}
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {errors.title && (
                    <p className="mt-1 text-sm text-red-500">
                        {errors.title.message}
                    </p>
                )}
            </section>

            <PersonalInfoStep />

            <SummaryStep />

            <EducationStep />

            <ExperienceStep />

            <ProjectsStep />

            <SkillsStep />

            <CertificationsStep />

        </div>
    );
}
