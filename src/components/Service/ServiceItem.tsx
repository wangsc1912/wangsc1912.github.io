interface ServiceItemProps {
    year: string;
    content: string;
}

export default function ServiceItem({ year, content }: ServiceItemProps) {
    return (
        <li>
            {year && <span>{year}</span>}
            {content}
        </li>
    );
}
