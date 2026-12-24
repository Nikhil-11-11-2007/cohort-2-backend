
"use client";

import { useEffect, useState } from "react";

import {
  useForm,
  FormProvider,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { useRouter } from "next/navigation";

import {
  resumeSchema,
  ResumeFormData,
} from "@/schemas/resume.schema";

import {
  DEFAULT_RESUME_TEMPLATE,
} from "@/constants/resumeTemplates";

import type { ResumeTemplateId } from "@/constants/resumeTemplates";

import { getResumeApi, updateResumeApi } from "@/apis/resume.api";

import { useAppDispatch } from "@/hooks/useAppDispatch";

import {
  setResume,
  setResumeError,
  setResumeLoading,
} from "@/redux/slices/resumeSlice";

import ResumeBuilderHeader from "./builder/ResumeBuilderHeader";
import ResumeFormContent from "./builder/ResumeFormContent";
import ResumeBuilderActions from "./builder/ResumeBuilderActions";

import ResumePreview from "./ResumePreview";

interface ResumeBuilderProps {
  resumeId: string;
}

export default function ResumeBuilder({
  resumeId,
}: ResumeBuilderProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const [isSaving, setIsSaving] = useState(false);

  const [saveError, setSaveError] = useState<string | null>(null);

  const [templateId, setTemplateId] =
    useState<ResumeTemplateId>(DEFAULT_RESUME_TEMPLATE);

  const methods = useForm<ResumeFormData>({
    resolver: zodResolver(resumeSchema),

    defaultValues: {
      title: "",
      summary: "",

      personalInfo: {
        fullname: "",
        email: "",
        mobile: "",
        location: "",
        github: "",
        linkedIn: "",
        portfolio: "",
      },

      education: [],
      workExperience: [],
      projects: [],
      skills: [],
      certifications: [],
    },
  });

  // Fetch Resume
  useEffect(() => {
    const fetchResume = async () => {
      try {
        dispatch(setResumeError(null));
        dispatch(setResumeLoading(true));

        const response = await getResumeApi(resumeId);

        if (!response.success) {
          throw new Error(
            response.message || "Cannot fetch resume"
          );
        }

        dispatch(setResume(response.data));

        methods.reset(response.data);

        setTemplateId(
          response.data.templateId ?? DEFAULT_RESUME_TEMPLATE
        );

      } catch (error: any) {
        dispatch(
          setResumeError(
            error?.response?.data?.message ||
            error?.message ||
            "Cannot fetch resume"
          )
        );

      } finally {
        dispatch(setResumeLoading(false));
      }
    };

    fetchResume();

  }, [resumeId, dispatch, methods.reset]);

  // Save Resume
  const onSubmit = async (data: ResumeFormData) => {
    try {
      setIsSaving(true);
      setSaveError(null);

      const response = await updateResumeApi(
        resumeId,
        {
          ...data,
          templateId,
        }
      );

      if (!response.success) {
        throw new Error(
          response.message || "Error in updating resume"
        );
      }

      dispatch(setResume(response.data));

      methods.reset(response.data);

      setTemplateId(
        response.data.templateId ?? templateId
      );

      router.push("/dashboard");

    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Error in updating resume";

      setSaveError(message);

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <FormProvider {...methods}>
      <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 lg:px-10">

        <ResumeBuilderHeader
          templateId={templateId}
          onTemplateChange={setTemplateId}
        />

        <form
          onSubmit={methods.handleSubmit(onSubmit)}
          className="mx-auto max-w-[1600px]"
        >
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(400px,0.8fr)]">

            {/* Form */}
            <div>
              <ResumeFormContent />

              <ResumeBuilderActions
                isSaving={isSaving}
                saveError={saveError}
              />
            </div>

            {/* Desktop Preview */}
            <aside className="hidden xl:block">
              <ResumePreview
                templateId={templateId}
              />
            </aside>

          </div>

          {/* Mobile Preview */}
          <div className="mt-8 xl:hidden">
            <h2 className="mb-4 text-xl font-bold text-gray-900">
              Resume Preview
            </h2>

            <ResumePreview
              templateId={templateId}
            />
          </div>

        </form>
      </main>
    </FormProvider>
  );
}
