import Icon from "../Icon";

export default function DirectorSection() {
    return (
        <section className="director">
            <img src="images/shaocong-profile.webp" width="600" height="840" alt="Shaocong Wang" />
            <div className="director-details">
                <p className="role">Lab Director</p>
                <h2>Dr. Shaocong Wang</h2>
                <a className="text-link" href="mailto:scwang@pku.edu.cn">
                    <Icon name="mail" size={17} /> scwang@pku.edu.cn
                </a>
            </div>
            <div className="prose">
                <p>
                    Shaocong Wang is an Assistant Professor in the School of Electronic and Computer
                    Engineering at Peking University Shenzhen Graduate School. He was a postdoctoral
                    researcher at the University of Notre Dame. He earned his PhD at the University
                    of Hong Kong, his master’s degree at the Chinese Academy of Sciences and his
                    bachelor’s degree at Jilin University.
                </p>
                <p lang="zh-Hans">
                    王少聪，北京大学信息工程学院研究员、助理教授、博士生导师，国家高层次青年人才。他于香港大学获得博士学位，回国前于美国圣母大学担任博士后研究员。
                    研究方向为存算一体系统的软硬件协同设计、电子设计自动化及加速器架构设计。
                    他以第一或共同第一作者身份在 Nature 系列期刊发表多篇论文，包括 Nature Machine Intelligence 封面文章（1 篇）、
                    Nature Electronics（2 篇）、Nature Computational Science（1 篇）、Nature Communications（2 篇），
                    并在 DAC、VLSI 等顶级会议发表多篇论文。三篇文章入选 ESI 高被引论文。
                    他还担任 Nature、Nature Communications 等期刊的审稿人，以及 DAC、ICCAD 等会议的程序委员会成员。
                </p>
            </div>
        </section>
    );
}
