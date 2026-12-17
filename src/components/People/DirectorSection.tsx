import { useLanguage } from "../../i18n";
import Icon from "../Icon";

export default function DirectorSection() {
    const { zh } = useLanguage();
    const name = zh ? "王少聪" : "Dr. Shaocong Wang";
    return (
        <section className="director">
            <img src="images/shaocong-profile.webp" width="600" height="840" alt={name} />
            <div className="director-details">
                <h2>{name}</h2>
                <div className="director-contact">
                    <p className="role">{zh ? "课题组负责人" : "Principal Investigator"}</p>
                    <a className="text-link" href="mailto:scwang@pku.edu.cn">
                        <Icon name="mail" size={17} /> scwang@pku.edu.cn
                    </a>
                </div>
            </div>
            <div className="prose">
                {zh ? (
                    <p>
                        王少聪，北京大学信息工程学院研究员、助理教授、博士生导师，国家高层次青年人才。回国前于美国圣母大学担任博士后研究员。
                        研究方向为存算一体系统的软硬件协同设计、电子设计自动化及加速器架构设计。
                        他以第一或共同第一作者身份在 Nature 系列期刊发表多篇论文，包括 Nature Machine Intelligence 封面文章（1 篇）、
                        Nature Electronics（2 篇）、Nature Computational Science（1 篇）、Nature Communications（2 篇），
                        并在 DAC、VLSI 等顶级会议发表多篇论文。三篇文章入选 ESI 高被引论文。曾入选国家自然科学基金委优秀青年基金（海外）项目，主持美国国家人工智能研究资源试点项目，参与香港研究资助局项目3项。
                        他还担任 Nature、Nature Communications 等期刊的审稿人，以及 DAC、ICCAD 等会议的程序委员会成员。
                    </p>
                ) : (
                    <p>
                        Shaocong Wang is an Assistant Professor in the School of Electronic and Computer
                        Engineering at Peking University Shenzhen Graduate School. He was a postdoctoral 
                        researcher at the University of Notre Dame. He earned his PhD at the University of Hong Kong, 
                        his master’s degree at the Chinese Academy of Sciences and his bachelor’s degree 
                        at Jilin University. His research focuses on hardware/software
                        co-design for computing-in-memory systems and AI accelerator
                        architectures. His work has been published in prestigious journals including Nature Machine Intelligence, Nature Electronics,
                        Nature Computational Science and Nature Communications, as well as at top conferences such as DAC and VLSI.
                        He reviews for Nature and Nature Communications and serves on the program committees
                        of DAC and ICCAD.
                    </p>
                )}
            </div>
        </section>
    );
}
