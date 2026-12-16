import Icon from "../Icon";

export default function RecruitmentSection() {
    return (
        <section id="join" className="recruitment" aria-labelledby="openings">
            <div className="wrap split-section">
                <div>
                    <h2 id="openings">Join MINT Lab</h2>
                    <a className="text-link" href="mailto:scwang@pku.edu.cn">
                        <Icon name="mail" /> scwang@pku.edu.cn
                    </a>
                </div>
                <div className="prose">
                    <h3>PhD and master’s students · Research assistants</h3>
                    <p>
                        We welcome applicants interested in memory-centric AI systems, computing in memory,
                        hardware/software co-design and efficient AI hardware. Our team brings together
                        people from computer science, IC design, microelectronics, electrical engineering,
                        neuroscience and related fields.
                    </p>
                    <h3>Postdoctoral researchers</h3>
                    <p>
                        We offer an annual salary of <strong>RMB 300,000</strong>. Outstanding candidates
                        may apply for the Boya Postdoctoral Fellowship, which offers a total annual
                        package of at least <strong>RMB 500,000</strong>.
                    </p>
                    <h3>How to apply</h3>
                    <p>
                        Please email your CV, transcripts and any publications to{" "}
                        <a href="mailto:scwang@pku.edu.cn">scwang@pku.edu.cn</a>.
                        We appreciate your interest and may not be able to reply to every email.
                    </p>
                </div>
            </div>
        </section>
    );
}
