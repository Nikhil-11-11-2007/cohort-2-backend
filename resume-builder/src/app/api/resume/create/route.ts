import { DEFAULT_RESUME_TEMPLATE, isValidResumeTemplate } from "@/constants/resumeTemplates";
import { getCurrentUser } from "@/lib/getCurrentUser";
import connectDB from "@/lib/mongodb";
import ResumeModel from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {

        await connectDB()

        const userId = await getCurrentUser()

        if (!userId) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Unauthorized",
                },
                { status: 401 }
            )
        }

        const body = await req.json();
        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid request body",
                },
                { status: 400 }
            );
        }
        const templateId = body?.templateId ?? DEFAULT_RESUME_TEMPLATE;

        if (!isValidResumeTemplate(templateId)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid resume template",
                },
                { status: 400 }
            );
        }

        const newResume = await ResumeModel.create({
            user_id: userId,
            title: "",
            templateId,
            summary: "",
            personalInfo: {},
            workExperience: [],
            projects: [],
            education: [],
            certifications: [],
            skills: []
        })

        return NextResponse.json<ApiResponse>({
            success: true, message: "Resume created successfully", data: newResume
        }, { status: 201 })

    } catch (error) {
        console.log("error in create resume api", error)
        return NextResponse.json<ApiResponse>({
            success: false, message: "Something went wrong"
        }, { status: 500 })

    }
}