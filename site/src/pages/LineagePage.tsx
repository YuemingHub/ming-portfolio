import { ArrowLink, PageHeader } from "@/components/Chrome";

const STAGES = [
  {
    no: "01",
    title: "真实家庭教育实践",
    body: "2016 年起在家庭教育一线：做过学习力课程、入户家访、家长长期支持。见过学习困难、厌学休学、长期居家、情绪困扰、亲子冲突的家庭，也陪一些家庭走过很长一段时间。",
    status: "持续",
    to: "/spaces",
    link: "看三个空间",
  },
  {
    no: "02",
    title: "LRDF 理论研究",
    body: "从真实案例里提炼「接住 → 恢复 → 成熟」的家庭支持方法。它是持续研究中的框架，不是已经证实的结论，也没有把研究写成产品。",
    status: "研究中",
    to: "/expert-and-research",
    link: "看研究与书",
  },
  {
    no: "03",
    title: "MKI 知识加工",
    body: "把咨询记录、研究资料和课程内容，整理成可查、可追溯、能说明适用边界的知识。先服务我自己的工作和产品，不是对外产品。",
    status: "内部建设",
    to: "/evidence",
    link: "看它的状态",
  },
  {
    no: "04",
    title: "AI 与产品建设",
    body: "Family Space 做家庭对话、长期记忆与安全边界；World Space 给普通人 AI 目标入口；Agent Space 是内部让 AI 接手工作的连接与治理；机构服务系统代码已验收、未上线。",
    status: "建设 / 验证",
    to: "/spaces",
    link: "看公开入口",
  },
  {
    no: "05",
    title: "现实应用与持续修正",
    body: "用真实反馈改内容、改产品、改方法。公开页能打开，不等于登录后的功能都验证过；不把没做到的写成已完成。",
    status: "持续",
    to: "/evidence",
    link: "看做到哪一步",
  },
];

export function LineagePage() {
  return (
    <>
      <PageHeader
        kicker="SYSTEM · 体系脉络"
        title={<>这些事，是一条线。</>}
        lede="不是五个互不相关的产品，也不是一套已经完成的系统。它们是一条从真实家庭出发、经过研究、知识和产品，再回到现实修正的线。"
        meta={["真实实践", "LRDF", "MKI", "AI 与产品", "现实修正"]}
      />

      <section className="section">
        <div className="shell">
          <p className="lineage-chain" aria-label="体系主线">
            真实家庭教育实践 <i aria-hidden="true">→</i> LRDF 理论研究 <i aria-hidden="true">→</i> MKI 知识加工 <i aria-hidden="true">→</i> AI 与产品建设 <i aria-hidden="true">→</i> 现实应用与持续修正
          </p>

          <div className="lineage-list">
            {STAGES.map((stage) => (
              <article className="lineage-row" key={stage.no}>
                <span className="lineage-no">{stage.no}</span>
                <div>
                  <h2>{stage.title}</h2>
                  <p>{stage.body}</p>
                  <ArrowLink to={stage.to}>{stage.link}</ArrowLink>
                </div>
                <span className="lineage-status">{stage.status}</span>
              </article>
            ))}
          </div>

          <p className="lineage-foot">
            这一页只讲关系，不替项目报进度；每个节点现在做到哪，去 <ArrowLink to="/evidence">做到哪一步</ArrowLink> 看日期和限制。
          </p>
        </div>
      </section>
    </>
  );
}