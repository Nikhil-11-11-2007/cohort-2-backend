
import type { ReactNode } from "react";

interface Props {
    main: ReactNode;
    sidebar: ReactNode;
}

export default function TwoColumnLayout({
    main,
    sidebar,
}: Props) {
    return (
        <div className="grid grid-cols-[1.6fr_1fr] gap-6">
            <div className="min-w-0">
                {main}
            </div>

            <aside className="min-w-0 border-l border-gray-200 pl-5">
                {sidebar}
            </aside>
        </div>
    );
}
