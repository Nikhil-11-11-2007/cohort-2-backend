
import type { TemplateConfig } from "@/types/template.types";

import {
    DEFAULT_RESUME_TEMPLATE,
    RESUME_TEMPLATE_IDS,
} from "@/constants/resumeTemplates";

import type { ResumeTemplateId } from "@/constants/resumeTemplates";

// Common styles are only defaults.
// Individual templates can override these.
const commonStyles = {
    primaryColor: "#1e3a8a",
    secondaryColor: "#dbeafe",
    textColor: "#374151",
    headingColor: "#111827",
    backgroundColor: "#ffffff",

    fontFamily: "Arial, sans-serif",

    fontSize: {
        name: "28px",
        heading: "16px",
        body: "13px",
    },

    spacing: {
        section: "24px",
        item: "14px",
    },
};

export const templateConfigs: Record<
    ResumeTemplateId,
    TemplateConfig
> = {
    // 1. Classic
    classic: {
        id: "classic",
        name: "Classic",
        description: "Traditional chronological resume.",

        layout: "single-column",
        headerAlignment: "left",

        sectionOrder: [
            "summary",
            "experience",
            "projects",
            "education",
            "skills",
            "certifications",
        ],

        styles: {
            ...commonStyles,
        },
    },

    // 2. Modern
    modern: {
        id: "modern",
        name: "Modern",
        description: "Skills-focused two-column resume.",

        layout: "two-column",
        headerAlignment: "center",

        sectionOrder: [],

        columns: {
            main: [
                "summary",
                "projects",
                "experience",
            ],

            sidebar: [
                "skills",
                "education",
                "certifications",
            ],
        },

        styles: {
            ...commonStyles,
            primaryColor: "#2563eb",
            secondaryColor: "#dbeafe",
        },
    },

    // 3. Minimal
    minimal: {
        id: "minimal",
        name: "Minimal",
        description: "Simple resume with project-first ordering.",

        layout: "single-column",
        headerAlignment: "center",

        sectionOrder: [
            "summary",
            "projects",
            "skills",
            "experience",
            "education",
            "certifications",
        ],

        styles: {
            ...commonStyles,
            primaryColor: "#374151",
            secondaryColor: "#e5e7eb",
        },
    },

    // 4. Professional
    professional: {
        id: "professional",
        name: "Professional",
        description: "Skills and experience focused resume.",

        layout: "single-column",
        headerAlignment: "left",

        sectionOrder: [
            "summary",
            "skills",
            "experience",
            "projects",
            "certifications",
            "education",
        ],

        styles: {
            ...commonStyles,
            primaryColor: "#0f766e",
            secondaryColor: "#ccfbf1",
        },
    },

    // 5. Creative
    creative: {
        id: "creative",
        name: "Creative",
        description: "Project-focused two-column resume.",

        layout: "two-column",
        headerAlignment: "center",

        sectionOrder: [],

        columns: {
            main: [
                "projects",
                "experience",
                "summary",
            ],

            sidebar: [
                "skills",
                "education",
                "certifications",
            ],
        },

        styles: {
            ...commonStyles,
            primaryColor: "#7c3aed",
            secondaryColor: "#ede9fe",
        },
    },

    // 6. Executive
    executive: {
        id: "executive",
        name: "Executive",
        description: "Experience-first executive resume.",

        layout: "two-column",
        headerAlignment: "left",

        sectionOrder: [],

        columns: {
            main: [
                "summary",
                "experience",
                "projects",
            ],

            sidebar: [
                "education",
                "certifications",
                "skills",
            ],
        },

        styles: {
            ...commonStyles,
            primaryColor: "#92400e",
            secondaryColor: "#fef3c7",
        },
    },
};
