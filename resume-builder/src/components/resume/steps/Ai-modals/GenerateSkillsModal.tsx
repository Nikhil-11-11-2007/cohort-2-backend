
"use client";

import { useState } from "react";
import { useFormContext } from "react-hook-form";
import { Plus, X, Sparkles, Loader2 } from "lucide-react";

import { ResumeFormData } from "@/schemas/resume.schema";
import useAI from "@/hooks/useAi";

interface GenerateSkillsModalProps {
  onClose: () => void;
}

export default function GenerateSkillsModal({
  onClose,
}: GenerateSkillsModalProps) {
  const { watch, setValue } = useFormContext<ResumeFormData>();

  const {
    generateSkills,
    skillsLoading,
    skillsError,
  } = useAI();

  const [experienceLevel, setExperienceLevel] = useState("");
  const [jobTitles, setJobTitles] = useState<string[]>([""]);

  const skills = watch("skills") ?? [];

  // Update job title
  const handleJobTitleChange = (index: number, value: string) => {
    setJobTitles((prev) =>
      prev.map((title, i) => (i === index ? value : title))
    );
  };

  // Add another job title
  const handleAddJobTitle = () => {
    setJobTitles((prev) => [...prev, ""]);
  };

  // Remove job title
  const handleRemoveJobTitle = (index: number) => {
    setJobTitles((prev) => prev.filter((_, i) => i !== index));
  };

  // Generate skills using AI
  const handleGenerateSkills = async () => {
    const validJobTitles = jobTitles
      .map((title) => title.trim())
      .filter(Boolean);

    if (!experienceLevel || validJobTitles.length === 0) {
      return;
    }

    const generatedSkills = await generateSkills({
      experienceLevel,
      jobTitle: validJobTitles,
    });

    if (generatedSkills === null) return;

    // Merge existing and generated skills
    // Avoid case-insensitive duplicates
    const uniqueSkills = new Map<string, string>();

    [...skills, ...generatedSkills].forEach((skill) => {
      const trimmedSkill = skill.trim();
      const key = trimmedSkill.toLowerCase();

      if (key && !uniqueSkills.has(key)) {
        uniqueSkills.set(key, trimmedSkill);
      }
    });

    setValue("skills", Array.from(uniqueSkills.values()), {
      shouldDirty: true,
      shouldValidate: true,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">

        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="text-blue-600" size={20} />

              <h2 className="text-xl font-bold text-gray-900">
                Generate Skills with AI
              </h2>
            </div>

            <p className="text-sm text-gray-500">
              Enter your experience level and job titles to generate
              relevant skills for your resume.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={skillsLoading}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Experience Level */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Experience Level
          </label>

          <select
            value={experienceLevel}
            onChange={(e) => setExperienceLevel(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Select experience level</option>
            <option value="Fresher">Fresher</option>
            <option value="Entry Level">Entry Level</option>
            <option value="Mid Level">Mid Level</option>
            <option value="Senior Level">Senior Level</option>
          </select>
        </div>

        {/* Job Titles */}
        <div className="mb-5">
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Job Titles
          </label>

          <div className="space-y-3">
            {jobTitles.map((title, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  type="text"
                  value={title}
                  onChange={(e) =>
                    handleJobTitleChange(index, e.target.value)
                  }
                  placeholder="e.g. Frontend Developer"
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {jobTitles.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveJobTitle(index)}
                    className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-500"
                    aria-label="Remove job title"
                  >
                    <X size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddJobTitle}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <Plus size={16} />
            Add another job title
          </button>
        </div>

        {/* API Error */}
        {skillsError && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {skillsError}
          </p>
        )}

        {/* Generate Button */}
        <button
          type="button"
          onClick={handleGenerateSkills}
          disabled={
            skillsLoading ||
            !experienceLevel ||
            !jobTitles.some((title) => title.trim())
          }
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {skillsLoading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Generating Skills...
            </>
          ) : (
            <>
              <Sparkles size={18} />
              Generate Skills
            </>
          )}
        </button>
      </div>
    </div>
  );
}
