import { Link } from "react-router-dom";
import { useLanguage } from "../i18n";

export default function Brand() {
    const { zh } = useLanguage();
    return (
        <Link to="." className="brand" aria-label={zh ? "COSINE Lab 首页" : "COSINE Lab home"}>
            <img src="cosine.svg" alt="" width="43" height="38" />
            <span className="wordmark">COSINE <span>Lab</span></span>
        </Link>
    );
}
