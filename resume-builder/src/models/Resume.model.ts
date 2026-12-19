import { DEFAULT_RESUME_TEMPLATE, RESUME_TEMPLATE_IDS } from "@/constants/resumeTemplates";
import { IResume } from "@/types/resume.types";
import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema<IResume>({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        default: ''
    },
    templateId: {
        type: String,
        enum: [...RESUME_TEMPLATE_IDS],
        default: DEFAULT_RESUME_TEMPLATE,
    },
    summary: {
        type: String,
        default: ''
    },
    personalInfo: {
        type: {
            fullname: String,
            email: String,
            mobile: String,
            location: String,
            github: String,
            linkedIn: String,
            portfolio: String
        },
        default: {}
    },
    education: {
        type: [
            {
                institute: String,
                degree: String,
                startDate: String,
                endDate: String
            }
        ],
        default: []
    },
    workExperience: {
        type: [
            {
                company: String,
                position: String,
                startDate: String,
                endDate: String,
                description: String
            }
        ],
        default: []
    },
    projects: {
        type: [
            {
                title: String,
                description: String,
                techStack: [String],
                githubUrl: String,
                liveUrl: String
            }
        ],
        default: []
    },
    skills: {
        type: [String],
        default: []
    },
    certifications: {
        type: [String],
        default: []
    },

}, { timestamps: true })

const ResumeModel = mongoose.models.Resume || mongoose.model("Resume", resumeSchema);

export default ResumeModel;