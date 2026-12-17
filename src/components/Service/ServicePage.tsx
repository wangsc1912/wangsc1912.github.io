import serviceData from "../../data/service.json";
import { useLanguage } from "../../i18n";
import PageHeader from "../PageHeader";
import ServiceItem from "./ServiceItem";

const categories = [...new Set(serviceData.map(item => item.category))];
const categoryNames: Record<string, string> = {
    "Technical Program Committees": "会议技术程序委员会委员",
    "Journal Reviewing": "期刊审稿",
    "Session Chair": "分会主席",
};

export default function ServicePage() {
    const { zh, labels } = useLanguage();
    return (
        <>
            <PageHeader title={labels.service} />
            <div className="wrap page-content">
                {categories.map(category => (
                    <section key={category} className="record-section">
                        <h2>{zh ? categoryNames[category] ?? category : category}</h2>
                        <ul className="services" lang="en">
                            {serviceData.filter(item => item.category === category).map(item => (
                                <ServiceItem key={item.content + item.year} {...item} />
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
        </>
    );
}
