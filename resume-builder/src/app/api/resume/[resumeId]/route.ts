import { isValidResumeTemplate } from "@/constants/resumeTemplates";
import { getCurrentUser } from "@/lib/getCurrentUser";
import connectDB from "@/lib/mongodb";
import ResumeModel from "@/models/Resume.model";
import { ApiResponse } from "@/types/api.types";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {
    try {
        await connectDB();

        const userId = await getCurrentUser();

        if (!userId) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Unauthorized",
                },
                {
                    status: 401,
                }
            );
        }

        const { resumeId } = await params;

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid resume ID",
                },
                { status: 400 }
            );
        }


        const resume = await ResumeModel.findOne({
            _id: resumeId,
            user_id: userId,
        });

        if (!resume) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Resume not found",
                },
                {
                    status: 404,
                }
            );
        }

        return NextResponse.json<ApiResponse>(
            {
                success: true,
                message: "Resume fetched successfully",
                data: resume,
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.log("error in get resume api", error);

        return NextResponse.json<ApiResponse>(
            {
                success: false,
                message: "Something went wrong",
            },
            {
                status: 500,
            }
        );
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {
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

        const { resumeId } = await params;

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid resume ID",
                },
                { status: 400 }
            );
        }

        const body = await req.json()

        if (!body || typeof body !== "object" || Array.isArray(body)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid request body",
                },
                { status: 400 }
            );
        }

        if (body.templateId !== undefined && !isValidResumeTemplate(body.templateId)) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Invalid resume template",
                },
                { status: 400 }
            );
        }

        const allowedFields = [
            "title",
            "summary",
            "personalInfo",
            "education",
            "workExperience",
            "projects",
            "skills",
            "certifications",
            "templateId",
        ] as const;

        const updateData: Record<string, unknown> = {};

        for (const field of allowedFields) {
            if (body[field] !== undefined) {
                updateData[field] = body[field];
            }
        }

        if (Object.keys(updateData).length === 0) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "No valid fields provided",
                },
                { status: 400 }
            );
        }

        const updatedResume = await ResumeModel.findOneAndUpdate(
            {
                _id: resumeId,
                user_id: userId,
            },
            {
                $set: updateData,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!updatedResume) {
            return NextResponse.json<ApiResponse>({
                success: false, message: "Resume not Found"
            }, { status: 404 })
        }

        return NextResponse.json<ApiResponse>({
            success: true, message: "Resume updated successfully", data: updatedResume
        }, { status: 200 })

    } catch (error) {
        console.log("error in updating resume api", error)
        return NextResponse.json<ApiResponse>({
            success: false, message: "Something went wrong"
        }, { status: 500 })
    }
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ resumeId: string }> }) {

    try {

        await connectDB()
        const userId = await getCurrentUser();
        if (!userId) {
            return NextResponse.json<ApiResponse>(
                {
                    success: false,
                    message: "Unauthorized",
                },
                { status: 401 }
            )
        }
        const { resumeId } = await params;

        if (!mongoose.Types.ObjectId.isValid(resumeId)) {
            return NextResponse.json<ApiResponse>(
                { success: false, message: "Invalid resume ID" },
                { status: 400 }
            );
        }

        const deleteResume = await ResumeModel.findOneAndDelete({
            _id: resumeId,
            user_id: userId
        })

        if (!deleteResume) {
            return NextResponse.json<ApiResponse>(
                { success: false, message: "Resume not found" },
                { status: 404 }
            )
        }

        return NextResponse.json<ApiResponse>(
            {
                success: true,
                message: "Resume Deleted successfully",
                data: deleteResume
            },
            { status: 200 }
        )

    } catch (error) {
        console.log(error, "error in deleting resume api")
        return NextResponse.json<ApiResponse>(
            {
                success: false,
                message: "something Went wrong"
            },
            { status: 500 }
        )
    }
}