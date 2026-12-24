
import type { ResumeFormData } from "@/schemas/resume.schema";
import type { TemplateConfig } from "@/types/template.types";

interface ResumeHeaderProps {
    data: ResumeFormData;
    config: TemplateConfig;
}

const normalizeUrl = (url: string) => {
    const trimmed = url.trim();

    if (!trimmed) return "";

    return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
};

export default function ResumeHeader({
    data,
    config,
}: ResumeHeaderProps) {
    const { title, personalInfo } = data;
    const { styles, headerAlignment } = config;

    const isCentered = headerAlignment === "center";

    const contactDetails = [
        personalInfo?.email,
        personalInfo?.mobile,
        personalInfo?.location,
    ].filter(Boolean);

    const links = [
        { label: "GitHub", url: personalInfo?.github },
        { label: "LinkedIn", url: personalInfo?.linkedIn },
        { label: "Portfolio", url: personalInfo?.portfolio },
    ].filter((item) => item.url);

    return (
        <header
            className={`mb-7 border-b pb-5 ${isCentered ? "text-center" : "text-left"
                }`}
            style={{
                borderColor: `${styles.secondaryColor}80`,
            }}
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

            <div
                className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm ${isCentered ? "justify-center" : "justify-start"
                    }`}
            >
                {contactDetails.map((detail, index) => (
                    <span key={`${detail}-${index}`}>
                        {detail}
                    </span>
                ))}
            </div>

            {links.length > 0 && (
                <div
                    className={`mt-2 flex flex-wrap gap-4 text-sm ${isCentered ? "justify-center" : "justify-start"
                        }`}
                >
                    {links.map((item) => (
                        <a
                            key={item.label}
                            href={normalizeUrl(item.url!)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-medium hover:underline"
                            style={{
                                color: styles.primaryColor,
                            }}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
}
