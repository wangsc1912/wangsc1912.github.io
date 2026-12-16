import serviceData from "../../data/service.json";
import PageHeader from "../PageHeader";
import ServiceItem from "./ServiceItem";

const categories = [...new Set(serviceData.map(item => item.category))];

export default function ServicePage() {
    return (
        <>
            <PageHeader title="Service" />
            <div className="wrap page-content">
                {categories.map(category => (
                    <section key={category} className="record-section">
                        <h2>{category}</h2>
                        <ul className="services">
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
