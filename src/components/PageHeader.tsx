import type { ReactNode } from "react";

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
    return (
        <div className="page-heading">
            <div className="wrap">
                <h1>{title}</h1>
                {children}
            </div>
        </div>
    );
}
