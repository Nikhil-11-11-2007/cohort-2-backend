
import type { ResumeTemplateId } from "@/constants/resumeTemplates";
import { Types } from "mongoose";

export interface IPersonalInfo {
    fullname: string;
    email: string;
    mobile: string;
    location: string;
    github: string;
    linkedIn: string;
    portfolio: string;
}

export interface IWorkExperience {
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
}

export interface IProjects {
    title: string;
    description: string;
    githubUrl: string;
    liveUrl: string;
    techStack: string[];
}

export interface IEducation {
    institute: string;
    degree: string;
    startDate: string;
    endDate: string;
}

export type ResumeSectionKey =
    | "summary"
    | "experience"
    | "projects"
    | "education"
    | "skills"
    | "certifications";

export type ResumeLayoutType =
    | "single-column"
    | "two-column";

export interface IResumeCustomization {
    colors: {
        primaryColor: string;
        secondaryColor: string;
        textColor: string;
        headingColor: string;
        backgroundColor: string;
    };

    typography: {
        fontFamily: string;
        nameSize: string;
        headingSize: string;
        bodySize: string;
    };

    layout: ResumeLayoutType;

    sectionOrder: ResumeSectionKey[];

    columns: {
        main: ResumeSectionKey[];
        sidebar: ResumeSectionKey[];
    };
}

export interface IResume {
    _id?: string;
    user_id: string | Types.ObjectId;
    title: string;
    templateId: ResumeTemplateId;
    customization?: IResumeCustomization;
    summary: string;
    personalInfo: IPersonalInfo;
    workExperience: IWorkExperience[];
    projects: IProjects[];
    skills: string[];
    education: IEducation[];
    certifications?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}
