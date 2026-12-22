import type { ResumeTemplateId } from "@/constants/resumeTemplates";
import type { TemplateConfig } from "@/types/template.types";

export const templateConfigs: Record<
    ResumeTemplateId,
    TemplateConfig
> = {
    classic: {
        id: "classic",
        name: "Classic",
        description: "A clean and traditional professional resume.",

        layout: "single-column",

        styles: {
            primaryColor: "#1E293B",
            secondaryColor: "#64748B",
            textColor: "#334155",
            headingColor: "#0F172A",
            backgroundColor: "#FFFFFF",

            fontFamily: "Arial, sans-serif",

            fontSize: {
                name: "28px",
                heading: "16px",
                body: "13px",
            },

            spacing: {
                section: "20px",
                item: "12px",
            },
        },
    },

    modern: {
        id: "modern",
        name: "Modern",
        description: "A modern resume with a fresh visual appearance.",

        layout: "two-column",

        styles: {
            primaryColor: "#2563EB",
            secondaryColor: "#93C5FD",
            textColor: "#334155",
            headingColor: "#1E3A8A",
            backgroundColor: "#FFFFFF",

            fontFamily: "Arial, sans-serif",

            fontSize: {
                name: "28px",
                heading: "16px",
                body: "13px",
            },

            spacing: {
                section: "18px",
                item: "10px",
            },
        },
    },

    minimal: {
        id: "minimal",
        name: "Minimal",
        description: "A simple resume with minimal styling.",

        layout: "single-column",

        styles: {
            primaryColor: "#475569",
            secondaryColor: "#94A3B8",
            textColor: "#475569",
            headingColor: "#0F172A",
            backgroundColor: "#FFFFFF",

            fontFamily: "Georgia, serif",

            fontSize: {
                name: "27px",
                heading: "15px",
                body: "13px",
            },

            spacing: {
                section: "24px",
                item: "14px",
            },
        },
    },

    professional: {
        id: "professional",
        name: "Professional",
        description: "A polished resume for professional roles.",

        layout: "single-column",

        styles: {
            primaryColor: "#0F766E",
            secondaryColor: "#5EEAD4",
            textColor: "#334155",
            headingColor: "#134E4A",
            backgroundColor: "#FFFFFF",

            fontFamily: "Arial, sans-serif",

            fontSize: {
                name: "28px",
                heading: "16px",
                body: "13px",
            },

            spacing: {
                section: "20px",
                item: "12px",
            },
        },
    },

    creative: {
        id: "creative",
        name: "Creative",
        description: "A visually expressive resume design.",

        layout: "two-column",

        styles: {
            primaryColor: "#7C3AED",
            secondaryColor: "#C4B5FD",
            textColor: "#374151",
            headingColor: "#5B21B6",
            backgroundColor: "#FFFFFF",

            fontFamily: "Arial, sans-serif",

            fontSize: {
                name: "30px",
                heading: "16px",
                body: "13px",
            },

            spacing: {
                section: "18px",
                item: "12px",
            },
        },
    },

    executive: {
        id: "executive",
        name: "Executive",
        description: "An elegant resume for leadership positions.",

        layout: "single-column",

        styles: {
            primaryColor: "#78350F",
            secondaryColor: "#D6B88A",
            textColor: "#44403C",
            headingColor: "#292524",
            backgroundColor: "#FFFFFF",

            fontFamily: "Georgia, serif",

            fontSize: {
                name: "30px",
                heading: "16px",
                body: "13px",
            },

            spacing: {
                section: "22px",
                item: "14px",
            },
        },
    },
};