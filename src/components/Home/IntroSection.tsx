import { Link } from "react-router-dom";
import Icon from "../Icon";
import ResearchIcon from "./ResearchIcon";

const themes = [
    {
        icon: "stack",
        title: "Memory-Centric AI Systems",
        description: "We design memory hierarchies and dataflows that reduce the cost of moving model weights and activations.",
    },
    {
        icon: "crossbar",
        title: "Computing-in-Memory",
        description: "We explore how memory devices and circuits can store data and perform computations in the same array.",
    },
    {
        icon: "network",
        title: "Efficient AI",
        description: "We design algorithms and hardware together to run AI models with less energy and lower latency.",
    },
] as const;

export default function IntroSection() {
    return (
        <>
            <section className="hero">
                <div className="wrap hero-inner">
                    <div className="hero-copy">
                        <p className="affiliation">
                            <Icon name="university" size={19} />
                            Peking University Shenzhen Graduate School
                        </p>
                        <h1 className="wordmark">MINT <span>Lab</span></h1>
                        <p className="lab-name"><em>M</em>emory as <em>INT</em>elligence Lab</p>
                        <p className="hero-description">
                            We build energy-efficient AI systems by bringing computation closer to where data is stored.
                        </p>
                        <div className="actions">
                            <Link className="button primary" to="/publications">
                                Publications <Icon name="arrow" />
                            </Link>
                            <Link className="button secondary" to="/#join">
                                <Icon name="people" size={19} /> Join us
                            </Link>
                        </div>
                    </div>
                    <img className="hero-art" src="images/mint-memory-ice.webp" width="1536" height="1024"
                        fetchPriority="high" alt="Exploded view of a stack of memory chips" />
                </div>
            </section>
            <section className="wrap research" aria-labelledby="areas">
                <div className="research-heading">
                    <h2 id="areas">Research Areas</h2>
                    <Link className="text-link" to="/people">Meet the team <Icon name="arrow" /></Link>
                </div>
                <div className="research-areas">
                    {themes.map(theme => (
                        <article key={theme.icon}>
                            <ResearchIcon type={theme.icon} />
                            <h3>{theme.title}</h3>
                            <p>{theme.description}</p>
                        </article>
                    ))}
                </div>
            </section>
            <section className="wrap split-section vision" aria-labelledby="vision">
                <div>
                    <p className="vision-label">Research Vision</p>
                    <h2 id="vision">Memory is Intelligence</h2>
                    <p lang="zh-Hans">存储即智能</p>
                </div>
                <div className="prose">
                    <p>
                        The biological neural system can be regarded as a memory system. Information to be
                        remembered is stored in the strengths of neural connections, which form the physical
                        basis of biological memory. External stimuli propagate through this memory network
                        and are processed by neurons to generate decisions and actions. The structure of
                        memory and the propagation of stimuli through the memory network form the basis of
                        biological intelligence. This paradigm enables sophisticated intelligence with
                        extremely low energy consumption.
                    </p>
                    <p>
                        Modern computers and AI systems work in a very different way. Memory and computing
                        units are physically separated. During inference, neural network parameters must be
                        repeatedly transferred from memory devices to computing units. This separation
                        departs from the way biological neural systems work and creates a major bottleneck
                        in AI systems. The continuous movement of data between memory and computing units
                        introduces substantial latency and energy overhead.
                    </p>
                    <p>
                        Our research is fundamentally motivated by this gap. We are dedicated to building
                        memory-centric AI systems in which memory plays a central role. Much as in the
                        brain, information is stored and processed within or near memory. Such systems
                        are more closely aligned with biological neural systems and hold great promise
                        for substantially improving energy efficiency and computational performance.
                    </p>
                </div>
            </section>
        </>
    );
}
