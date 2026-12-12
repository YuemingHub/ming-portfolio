import { ArrowLink, PageHeader, SectionHeading, StatusPill } from "@/components/Chrome";
import { AGENT_CASES, AGENT_CONNECTED_PROJECTS } from "@/site/content";

const POINTS = [
  { title: "把一件事拆成下一步", body: "先看清目标、限制和现状，再决定今天做什么；不先买工具、不先搭系统。" },
  { title: "先借用，再自建", body: "优先用世界上已经有的工具和知识；能借就借，能换就换，自己写之前先说清为什么不够。" },
  { title: "做完留下证据", body: "入口能打开、结果能复查、失败有记录，换一个人来也能接上；不把“生成了”当成“做成了”。" },
];

export function AgentSpacePage() {
  const example = AGENT_CASES[0];

  return (
    <>
      <PageHeader
        kicker="AGENT SPACE · AI 怎么帮我"
        title={<>AI 现在能帮我做什么，<br />不能做什么。</>}
        lede="让 AI 接手一部分真实工作；已经跑过的、只是接上还没验证的，分开写。它不是另一个聊天窗口，也不是独立产品。"
        meta={["内部工作方法 · 验证中", "不是独立产品"]}
      />

      <section className="section">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="WHAT IT DOES"
            title={<>三件事，已经跑过。</>}
          />
          <div className="premise-grid">
            {POINTS.map((item, index) => (
              <article className="premise" key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-connected">
        <div className="shell">
          <SectionHeading
            index="02"
            kicker="CONNECTED PROJECTS"
            id="connected-projects"
            title={<>先接入，再验证。</>}
            lede="MKI 与 ShengLuo 已经进入发现与调用约定，但「登记了」不等于「公众已经能用」。"
          />
          <div className="connected-grid">
            {AGENT_CONNECTED_PROJECTS.map((item, index) => (
              <article className="connected-card" key={item.title}>
                <div className="connected-card-head">
                  <span>{String(index + 1).padStart(2, "0")} / {item.code}</span>
                  <StatusPill status="VALIDATION" compact />
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                <p className="connected-note">{item.note}</p>
                <ArrowLink to={item.evidence}>查看证据与限制</ArrowLink>
              </article>
            ))}
          </div>
          <p className="connected-boundary">接入只说明找到了真源、调用方式和失败时的退路；不证明授权读取、真实采用或生产可用。</p>
        </div>
      </section>

      {example && (
        <section className="section section-cases">
          <div className="shell">
            <SectionHeading
              index="03"
              kicker="ONE REAL CASE"
              title={<>一个真实例子。</>}
              lede="从一次失败或断点开始，不把「参与了」写成「做成了」。"
            />
            <details className="case" open>
              <summary>
                <span className="case-index">{example.index}</span>
                <span className="case-title">{example.title}</span>
                <span className="case-toggle" aria-hidden="true">＋</span>
              </summary>
              <dl className="case-body">
                <div><dt>问题</dt><dd>{example.problem}</dd></div>
                <div><dt>借用</dt><dd>{example.borrowed}</dd></div>
                <div><dt>修正</dt><dd>{example.fixed}</dd></div>
                <div className="case-delivery"><dt>交付</dt><dd>{example.delivered}</dd></div>
              </dl>
            </details>
            <div className="next-grid">
              <ArrowLink to="/evidence">看 Agent Space 的状态与证据</ArrowLink>
              <ArrowLink to="/cooperation">讨论技术或项目合作</ArrowLink>
            </div>
          </div>
        </section>
      )}
    </>
  );
}