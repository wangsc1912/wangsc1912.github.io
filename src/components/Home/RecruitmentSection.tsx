import { useLanguage } from "../../i18n";
import Icon from "../Icon";

export default function RecruitmentSection() {
    const { zh, labels } = useLanguage();
    return (
        <section id="join" className="recruitment" aria-labelledby="openings">
            <div className="wrap split-section">
                <div>
                    <h2 id="openings">{labels.join}</h2>
                    <a className="text-link" href="mailto:scwang@pku.edu.cn">
                        <Icon name="mail" /> scwang@pku.edu.cn
                    </a>
                </div>
                <div className="prose">
                    <h3>{zh ? "博士生、硕士生与研究助理" : "PhD · Master’s students · Research assistants"}</h3>
                    <p>
                        {zh ? "欢迎对我们研究感兴趣的同学加入。我们致力于建设一个交叉的研究团队，不管你的背景是集成电路设计、微电子学、人工智能、电子工程、计算机科学、应用数学、材料科学,还是其他领域,只要你有强烈的研究兴趣，并认为自己适合我们的团队，都欢迎与我们联系。"
                            : "We are looking for highly-motivated students interested in our research. We are dedicated to build an inter-disciplinary team that brings together people from IC design, microelectronics, AI, electrical engineering, computer science, applied mathematics, materials science, and related fields."}
                    </p>
                    <h3>{zh ? "博士后" : "Postdoctoral researchers"}</h3>
                    <p>
                        {zh ? (
                            <>博士后年薪为<strong>人民币 30 万元</strong>。优秀申请人可申请北京大学博雅博士后项目，综合年薪不低于<strong>人民币 50 万元</strong>。</>
                        ) : (
                            <>We offer an annual salary of <strong>RMB 300,000</strong>. Outstanding candidates
                            may apply for the Boya Postdoctoral Fellowship, which offers a total annual
                            package of at least <strong>RMB 500,000</strong>.</>
                        )}
                    </p>
                    <h3>{zh ? "申请方式" : "How to apply"}</h3>
                    <p>
                        {zh ? "请将个人简历、成绩单及已发表的论文（如有）发送至 " : "Please email your CV, transcripts and any publications to "}
                        <a href="mailto:scwang@pku.edu.cn">scwang@pku.edu.cn</a>
                        {zh ? "。感谢你的关注，来信可能无法逐一回复，敬请谅解。" : ". We appreciate your interest and may not be able to reply to every email."}
                    </p>
                </div>
            </div>
        </section>
    );
}
