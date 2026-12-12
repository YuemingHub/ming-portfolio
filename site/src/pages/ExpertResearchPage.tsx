import { ArrowLink, PageHeader, SectionHeading, StatusPill } from "@/components/Chrome";

const RESEARCH = [
  {
    label: "同行判断辅助",
    name: "Yueming Expert OS",
    status: "VALIDATION" as const,
    body: "把专业判断整理成能检查、能修改的辅助。它辅助同行，不替代专业责任；换案例是否稳定、同行能否独立上手，仍有未关闭问题。",
    to: "/evidence#project-expert-os",
    link: "看证据与未关闭问题",
  },
  {
    label: "理论研究",
    name: "LRDF",
    status: "RESEARCH" as const,
    body: "从真实家庭案例里提炼「接住 → 恢复 → 成熟」的家庭支持方法；是持续研究中的框架，不是已经证实的结论。",
    to: "/evidence#project-lrdf",
    link: "看研究状态",
  },
  {
    label: "书稿",
    name: "《先看清，再伸手》家长读本",
    status: "RESEARCH" as const,
    body: "把 LRDF 写成家长读得懂的一本书：四部十一章及结语。现在是作者审阅稿，未出版；作者终审与独立专业审查未完成。",
    to: "/evidence#project-book",
    link: "看书稿进度",
  },
  {
    label: "现实观察",
    name: "Family Reality Lab",
    status: "RESEARCH" as const,
    body: "真实家庭问题怎么变成可以研究的材料：家长原话、分类、后续反馈。原始家庭资料不公开，也不把观察当作效果证明。",
    to: "/evidence#project-reality-lab",
    link: "看观察记录",
  },
];

export function ExpertResearchPage() {
  return (
    <>
      <PageHeader
        kicker="EXPERTISE & RESEARCH · 研究与书"
        title={<>专业判断需要依据，<br />也需要允许修正。</>}
        lede="专家经验、研究中的框架、未出版的书，是三件不同的事；这里分开写，不把还在验证的东西说成已经成立。"
      />

      <section className="section">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="WHAT IS HERE"
            title={<>四件事，四种进度。</>}
          />
          <div className="research-grid">
            {RESEARCH.map((item) => (
              <article className="research-card" key={item.name}>
                <p className="research-label">{item.label}</p>
                <h2>{item.name}</h2>
                <StatusPill status={item.status} compact />
                <p>{item.body}</p>
                <ArrowLink to={item.to}>{item.link}</ArrowLink>
              </article>
            ))}
          </div>
          <p className="research-foot">
            这些是研究、审阅稿和验证中的方法，不是已证实结论，也不是已出版作品；详细日期和限制在证据页。
          </p>
        </div>
      </section>
    </>
  );
}