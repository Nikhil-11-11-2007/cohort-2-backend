import axiosInstance from "@/lib/axios";
import { IResume } from "@/types/resume.types";

import type { ResumeTemplateId } from "@/constants/resumeTemplates";

export const createResumeApi = async (
    templateId: ResumeTemplateId
) => {
    const response = await axiosInstance.post(
        "/resume/create",
        { templateId, }
    );

    return response.data;
};

export const getResumeApi = async (
    resumeId: string
) => {
    const response = await axiosInstance.get(
        `/resume/${resumeId}`
    );

    return response.data;
};

export const updateResumeApi = async (
    resumeId: string,
    payload: Partial<IResume>
) => {
    const response = await axiosInstance.patch(
        `/resume/${resumeId}`,
        payload
    );

    return response.data;
};

export const getAllResumesApi = async () => {
    const response = await axiosInstance.get("/resume");
    return response.data;
};

export const deleteResumeApi = async (resumeId: string) => {
    const response = await axiosInstance.delete(`/resume/${resumeId}`);
    return response.data;
};