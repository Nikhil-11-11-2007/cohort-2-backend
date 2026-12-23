import type { ResumeFormData } from "@/schemas/resume.schema";
import type { ResumeTemplateId } from "@/constants/resumeTemplates";

import { getTemplateConfig } from "./registry/templateRegistry";

interface ResumeRendererProps {
    data: ResumeFormData;
    templateId: ResumeTemplateId;
}

const formatDescription = (description: string) => {
    return description.replace(/\s*•\s*/g, "\n• ").trim();
};

const normalizeUrl = (url: string) => {
    const trimmedUrl = url.trim();

    if (!trimmedUrl) return "";

    if (/^https?:\/\//i.test(trimmedUrl)) {
        return trimmedUrl;
    }

    return `https://${trimmedUrl}`;
};

interface SectionProps {
    title: string;
    color: string;
    children: React.ReactNode;
}

function ResumeSection({
    title,
    color,
    children,
}: SectionProps) {
    return (
        <section className="mb-6">
            <h2
                className="mb-3 border-b pb-2 text-sm font-bold uppercase tracking-wider"
                style={{ color, borderColor: `${color}55` }}
            >
                {title}
            </h2>

            {children}
        </section>
    );
}

export default function ResumeRenderer({
    data,
    templateId,
}: ResumeRendererProps) {
    const config = getTemplateConfig(templateId);
    const { styles } = config;

    const {
        title,
        summary,
        personalInfo,
        education,
        workExperience,
        projects,
        skills,
        certifications,
    } = data;

    const contactDetails = [
        personalInfo?.email,
        personalInfo?.mobile,
        personalInfo?.location,
    ].filter(Boolean);

    const links = [
        {
            label: "GitHub",
            url: personalInfo?.github,
        },
        {
            label: "LinkedIn",
            url: personalInfo?.linkedIn,
        },
        {
            label: "Portfolio",
            url: personalInfo?.portfolio,
        },
    ].filter((item) => item.url);

    const Header = (
        <header
            className="mb-7 border-b pb-5"
            style={{ borderColor: `${styles.secondaryColor}80` }}
        >
            {title && (
                <p
                    className="mb-2 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: styles.primaryColor }}
                >
                    {title}
                </p>
            )}

            <h1
                className="font-bold"
                style={{
                    color: styles.headingColor,
                    fontSize: styles.fontSize.name,
                }}
            >
                {personalInfo?.fullname || "Your Name"}
            </h1>

            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {contactDetails.map((detail, index) => (
                    <span key={`${detail}-${index}`}>
                        {detail}
                    </span>
                ))}
            </div>

            {links.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-4 text-sm">
                    {links.map((item) => (
                        <a
                            key={item.label}
                            href={normalizeUrl(item.url!)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium hover:underline"
                            style={{ color: styles.primaryColor }}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );

    const Summary = summary ? (
        <ResumeSection
            title="Professional Summary"
            color={styles.primaryColor}
        >
            <p className="whitespace-pre-line text-sm leading-6">
                {summary}
            </p>
        </ResumeSection>
    ) : null;

    const Education = education?.length ? (
        <ResumeSection
            title="Education"
            color={styles.primaryColor}
        >
            <div className="space-y-4">
                {education.map((item, index) => (
                    <div key={index}>
                        <div className="flex flex-wrap justify-between gap-2">
                            <h3 className="font-semibold">
                                {item.degree}
                            </h3>

                            <span className="text-sm opacity-70">
                                {item.startDate} - {item.endDate}
                            </span>
                        </div>

                        <p className="text-sm">
                            {item.institute}
                        </p>
                    </div>
                ))}
            </div>
        </ResumeSection>
    ) : null;

    const Experience = workExperience?.length ? (
        <ResumeSection
            title="Work Experience"
            color={styles.primaryColor}
        >
            <div className="space-y-5">
                {workExperience.map((item, index) => (
                    <div key={index}>
                        <div className="flex flex-wrap justify-between gap-2">
                            <h3 className="font-semibold">
                                {item.position}
                            </h3>

                            <span className="text-sm opacity-70">
                                {item.startDate} - {item.endDate}
                            </span>
                        </div>

                        <p className="text-sm font-medium opacity-80">
                            {item.company}
                        </p>

                        {item.description && (
                            <p className="mt-2 whitespace-pre-line text-sm leading-6">
                                {formatDescription(item.description)}
                            </p>
                        )}
                    </div>
                ))}
            </div>
        </ResumeSection>
    ) : null;

    const Projects = projects?.length ? (
        <ResumeSection
            title="Projects"
            color={styles.primaryColor}
        >
            <div className="space-y-5">
                {projects.map((project, index) => (
                    <div key={index}>
                        <h3 className="font-semibold">
                            {project.title}
                        </h3>

                        {project.description && (
                            <p className="mt-2 whitespace-pre-line text-sm leading-6">
                                {formatDescription(project.description)}
                            </p>
                        )}

                        {project.techStack?.length > 0 && (
                            <p className="mt-2 text-sm">
                                <span className="font-semibold">
                                    Technologies:
                                </span>{" "}
                                {project.techStack.join(", ")}
                            </p>
                        )}

                        <div className="mt-2 flex flex-wrap gap-4 text-sm">
                            {project.githubUrl && (
                                <a
                                    href={normalizeUrl(project.githubUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium hover:underline"
                                    style={{ color: styles.primaryColor }}
                                >
                                    Source Code
                                </a>
                            )}

                            {project.liveUrl && (
                                <a
                                    href={normalizeUrl(project.liveUrl)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-medium hover:underline"
                                    style={{ color: styles.primaryColor }}
                                >
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </ResumeSection>
    ) : null;

    const Skills = skills?.length ? (
        <ResumeSection
            title="Skills"
            color={styles.primaryColor}
        >
            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                    <span
                        key={`${skill}-${index}`}
                        className="rounded-md px-2 py-1 text-sm"
                        style={{
                            color: styles.textColor,
                            backgroundColor: `${styles.secondaryColor}35`,
                        }}
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </ResumeSection>
    ) : null;

    const Certifications = certifications?.length ? (
        <ResumeSection
            title="Certifications"
            color={styles.primaryColor}
        >
            <ul className="list-inside list-disc space-y-1 text-sm">
                {certifications.map((certification, index) => (
                    <li key={index}>
                        {certification}
                    </li>
                ))}
            </ul>
        </ResumeSection>
    ) : null;

    return (
        <article
            className="min-h-[800px] w-full bg-white p-8 shadow-lg"
            style={{
                color: styles.textColor,
                fontFamily: styles.fontFamily,
                fontSize: styles.fontSize.body,
                backgroundColor: styles.backgroundColor,
            }}
        >
            {Header}

            {config.layout === "single-column" ? (
                <>
                    {Summary}
                    {Experience}
                    {Projects}
                    {Education}
                    {Skills}
                    {Certifications}
                </>
            ) : (
                <div className="grid grid-cols-[1.6fr_1fr] gap-6">
                    <div className="min-w-0">
                        {Summary}
                        {Experience}
                        {Projects}
                    </div>

                    <aside className="min-w-0 border-l pl-5"
                        style={{ borderColor: `${styles.secondaryColor}80` }}
                    >
                        {Education}
                        {Skills}
                        {Certifications}
                    </aside>
                </div>
            )}
        </article>
    );
}