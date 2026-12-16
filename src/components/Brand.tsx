import { Link } from "react-router-dom";

export default function Brand() {
    return (
        <Link to="/" className="brand" aria-label="MINT Lab home">
            <img src="mint.svg" alt="" width="43" height="38" />
            <span className="wordmark">MINT <span>Lab</span></span>
        </Link>
    );
}
