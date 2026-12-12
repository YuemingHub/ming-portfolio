export const ROUTES = [
  {
    path: "/",
    title: "月明｜家庭生命成长 · YUE MING ECOSYSTEM",
    h1: "月明｜家庭生命成长",
    canonical: "https://ymai.me/",
    images: 1,
  },
  {
    path: "/ecosystem",
    title: "体系总览 · YUE MING ECOSYSTEM",
    h1: "这些事，是连在一起的。",
    canonical: "https://ymai.me/ecosystem",
    images: 0,
  },
  {
    path: "/lineage",
    title: "体系脉络 · YUE MING ECOSYSTEM",
    h1: "这些事，是一条线。",
    canonical: "https://ymai.me/lineage",
    images: 0,
  },
  {
    path: "/spaces",
    title: "三个空间 · YUE MING ECOSYSTEM",
    h1: "人的生活，不是一个单独的问题。",
    canonical: "https://ymai.me/spaces",
    images: 3,
  },
  {
    path: "/institution",
    title: "机构服务 · YUE MING ECOSYSTEM",
    h1: "让家庭教育机构拥有真正持续运行的服务体系。",
    canonical: "https://ymai.me/institution",
    images: 0,
  },
  {
    path: "/expert-and-research",
    title: "专业与研究 · YUE MING ECOSYSTEM",
    h1: "专业判断需要依据，也需要允许修正。",
    canonical: "https://ymai.me/expert-and-research",
    images: 0,
  },
  {
    path: "/agent-space",
    title: "Agent Space · YUE MING ECOSYSTEM",
    h1: "AI 现在能帮我做什么，不能做什么。",
    canonical: "https://ymai.me/agent-space",
    images: 0,
  },
  {
    path: "/evidence",
    title: "证据与进展 · YUE MING ECOSYSTEM",
    h1: "做到哪里，就写到哪里。",
    canonical: "https://ymai.me/evidence",
    images: 0,
  },
  {
    path: "/cooperation",
    title: "联系与合作 · YUE MING ECOSYSTEM",
    h1: "先看真实资产，再谈一起做什么。",
    canonical: "https://ymai.me/cooperation",
    images: 2,
  },
] as const;

export const URL_FOR = (route: string) => (route === "/" ? "/ming/" : `/ming${route}`);
