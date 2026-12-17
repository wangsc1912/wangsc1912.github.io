import { useMatch } from "react-router-dom";

export type Language = "en" | "zh";
export type LocalizedText = Record<Language, string>;

const labels = {
    en: {
        home: "Home",
        people: "People",
        publications: "Publications",
        teaching: "Teaching",
        service: "Service",
        join: "Join COSINE Lab",
        school: "Peking University Shenzhen Graduate School",
        description: "COSINE Lab (Computing and Storage for Intelligence) at Peking University Shenzhen Graduate School, led by Shaocong Wang. Research in memory-centric AI systems, computing in memory and efficient AI.",
    },
    zh: {
        home: "首页",
        people: "团队成员",
        publications: "学术论文",
        teaching: "课程教学",
        service: "学术服务",
        join: "加入 COSINE Lab",
        school: "北京大学深圳研究生院",
        description: "北京大学深圳研究生院 COSINE Lab 由王少聪老师负责，研究方向包括以存储为中心的人工智能系统、存算一体与高效人工智能。",
    },
};

export function useLanguage() {
    const zh = useMatch("/zh/*") !== null;
    const lang: Language = zh ? "zh" : "en";
    return { lang, zh, labels: labels[lang] };
}
