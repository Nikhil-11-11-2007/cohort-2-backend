import type { ReactNode } from "react";

interface ResumeSectionProps {
    title: string;
    color: string;
    spacing: string;
    children: ReactNode;
}

export default function ResumeSection({
    title,
    color,
    spacing,
    children,
}: ResumeSectionProps) {
    return (
        <section style={{ marginBottom: spacing }}>
            <h2
                className="mb-3 border-b pb-2 text-sm font-bold uppercase tracking-wider"
                style={{
                    color,
                    borderColor: `${color}55`,
                }}
            >
                {title}
            </h2>

            {children}
        </section>
    );
}
