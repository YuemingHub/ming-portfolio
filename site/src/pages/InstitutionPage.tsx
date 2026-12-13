import { ArrowLink, PageHeader, SectionHeading, StatusPill } from "@/components/Chrome";
import { FSO_SCENARIOS } from "@/site/content";

const SURFACES = [
  { no: "01", title: "咨询师", body: "服务前准备、个案理解、服务后复盘，以及长期连续性。" },
  { no: "02", title: "主管", body: "今天谁需要介入：让风险和专业判断的时刻被看见。" },
  { no: "03", title: "经营者", body: "服务过程哪里断了、哪里有风险、什么经验可以再用。" },
];

export function InstitutionPage() {
  return (
    <>
      <PageHeader
        kicker="INSTITUTION · 机构服务"
        title={<>让家庭教育机构拥有<br />真正持续运行的服务体系。</>}
        lede="机构不缺课程、导师和经验；难的是把它们串成一条连续、能回头看、也能不断改的服务。"
        meta={["机构服务系统", "代码已验收，未上线", "未接真实机构数据"]}
      />

      <section className="section">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="THE REAL PROBLEM"
            title={<>服务不是没有发生，<br />而是很难连起来。</>}
          />
          <div className="scenario-grid">
            {FSO_SCENARIOS.map((scenario) => (
              <article className="scenario" key={scenario.index}>
                <span className="scenario-index">{scenario.index}</span>
                <h3>{scenario.title}</h3>
                <p>{scenario.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-product">
        <div className="shell">
          <div className="product-head">
            <div>
              <p className="kicker"><span>02 / FAMILY SERVICE OS</span><StatusPill status="CODE_ACCEPTED" /></p>
              <h2>机构端的三个工作面。</h2>
              <p>不做一个大而全的系统；先把咨询师、主管、经营者各自真正需要看见的东西，放回同一个能用的工作面。</p>
            </div>
            <div className="product-status-box">
              <p><span>代码验收</span><b>已通过</b></p>
              <p><span>主分支合并</span><b>未合并</b></p>
              <p><span>部署</span><b>未部署</b></p>
              <p><span>真实机构数据</span><b>未接入</b></p>
            </div>
          </div>

          <div className="surface-grid">
            {SURFACES.map((item) => (
              <article key={item.no}>
                <span>{item.no}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <p className="status-asof">代码验收用的是模拟数据；验收通过，不等于在机构现场已经成立。</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="cooperation-panel">
            <div>
              <p className="section-kicker"><span className="section-index">03</span>COOPERATION</p>
              <h2>从一次具体的服务断点开始。</h2>
              <p>先看一个真实问题，再用小范围试点验证，而不是先承诺一套宏大的系统。</p>
            </div>
            <div className="cooperation-actions">
              <ArrowLink to="/cooperation">讨论机构合作</ArrowLink>
              <ArrowLink to="/evidence">看 Family Service OS 的证据</ArrowLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}