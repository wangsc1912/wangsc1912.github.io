import { Link } from "react-router-dom";
import { useLanguage } from "../../i18n";
import Icon from "../Icon";
import ResearchIcon from "./ResearchIcon";

const themes = [
    {
        icon: "stack",
        en: {
            title: "Memory-Centric AI Systems",
            description: "We design memory hierarchies and dataflows that reduce the cost of moving model weights and activations.",
        },
        zh: {
            title: "以存储为中心的 AI 系统",
            description: "优化存储层次结构和数据流，降低搬运模型权重与激活值的开销。",
        },
    },
    {
        icon: "crossbar",
        en: {
            title: "Computing-in-Memory",
            description: "We explore how memory devices and circuits can store data and perform computations in the same array.",
        },
        zh: {
            title: "存算一体",
            description: "研究新型存储器件与电路，让同一存储阵列既能存储数据，也能执行计算。",
        },
    },
    {
        icon: "network",
        en: {
            title: "Efficient AI",
            description: "We design algorithms and hardware together to run AI models with less energy and lower latency.",
        },
        zh: {
            title: "高效人工智能",
            description: "协同设计算法与硬件，降低 AI 模型推理的能耗与延迟。",
        },
    },
] as const;

const vision = {
    en: [
        "The biological neural system can be regarded as a memory system. Information to be remembered is stored in the strengths of neural connections, which form the physical basis of biological memory. External stimuli propagate through this memory network and are processed by neurons to generate decisions and actions. The structure of memory and the propagation of stimuli through the memory network form the basis of biological intelligence. This paradigm enables sophisticated intelligence with extremely low energy consumption.",
        "Modern computers and AI systems work in a very different way. Memory and computing units are physically separated. During inference, neural network parameters must be repeatedly transferred from memory devices to computing units. This separation departs from the way biological neural systems work and creates a major bottleneck in AI systems. The continuous movement of data between memory and computing units introduces substantial latency and energy overhead.",
        "Our research is fundamentally motivated by this gap. We are dedicated to building memory-centric AI systems in which memory plays a central role. Much as in the brain, information is stored and processed within or near memory. Such systems are more closely aligned with biological neural systems and hold great promise for substantially improving energy efficiency and computational performance.",
    ],
    zh: [
        "我们可以把生物神经系统看作一个记忆系统。神经元之间的连接强度记录着信息，构成了生物记忆的物理基础。外界刺激沿着这些连接传播，神经元对信号进行处理，进而产生决策和行为。记忆网络的结构与信号在其中的传播方式，共同支撑着生物体以极低的能耗完成复杂的智能活动。",
        "在现代计算机和 AI 系统中，存储器和计算单元在物理上彼此分离。神经网络在推理时，需要反复把模型参数从存储器传输到计算单元。频繁的数据搬运带来了显著的延迟和能耗，成为制约系统性能的主要瓶颈之一。",
        "受生物神经系统启发，我们研究以存储为中心的 AI 系统，让计算在存储器内部或附近完成。通过缩短数据在存储与计算单元之间的传输距离，我们希望同时提高系统的能效和计算性能。",
    ],
};

export default function IntroSection() {
    const { lang, zh, labels } = useLanguage();
    return (
        <>
            <section className="hero">
                <div className="wrap hero-inner">
                    <div className="hero-copy">
                        <p className="affiliation">
                            <Icon name="university" size={19} />
                            {labels.school}
                        </p>
                        <h1 className="wordmark">COSINE <span>Lab</span></h1>
                        <p className="lab-name" lang="en"><em>Co</em>mputing and <em>S</em>torage for <em>In</em>t<em>e</em>lligence</p>
                        <p className="hero-description">
                            {zh ? "致力于计算与存储的融合，打破瓶颈，构建高能效的人工智能系统。"
                                : "We build energy-efficient AI systems by bringing computation closer to where data is stored."}
                        </p>
                        <div className="actions">
                            <Link className="button primary" to="publications">
                                {labels.publications} <Icon name="arrow" />
                            </Link>
                            <Link className="button secondary" to="#join">
                                <Icon name="people" size={19} /> {zh ? "加入我们" : "Join us"}
                            </Link>
                        </div>
                    </div>
                    <img className="hero-art" src="images/mint-memory-ice.webp" width="1536" height="1024"
                        fetchPriority="high" alt={zh ? "多层存储芯片分解图" : "Exploded view of a stack of memory chips"} />
                </div>
            </section>
            <section className="wrap research" aria-labelledby="areas">
                <div className="research-heading">
                    <h2 id="areas">{zh ? "研究方向" : "Research Areas"}</h2>
                    <Link className="text-link" to="people">{zh ? "研究团队" : "Meet the team"} <Icon name="arrow" /></Link>
                </div>
                <div className="research-areas">
                    {themes.map(theme => (
                        <article key={theme.icon}>
                            <ResearchIcon type={theme.icon} />
                            <h3>{theme[lang].title}</h3>
                            <p>{theme[lang].description}</p>
                        </article>
                    ))}
                </div>
            </section>
            <section className="wrap split-section vision" aria-labelledby="vision">
                <div>
                    <p className="vision-label">{zh ? "研究愿景" : "Research Vision"}</p>
                    <h2 id="vision">{zh ? "存储即智能" : "Memory is Intelligence"}</h2>
                    {zh ? <p lang="en">Memory is Intelligence</p> : <p lang="zh-Hans">存储即智能</p>}
                </div>
                <div className="prose">
                    {vision[lang].map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
            </section>
        </>
    );
}
