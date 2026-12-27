import { EcosystemMap, MAP_RELATION_COUNT } from "@/components/EcosystemMap";
import { ArrowLink, PageHeader, StatusPill } from "@/components/Chrome";
import { MAP_NODES, MAP_ZONES } from "@/site/content";

const ROLE: Record<string, string> = {
  life: "家庭、自己、世界三个生活入口；各自独立。",
  service: "面向机构和专业工作者的服务与判断工具。",
  knowledge: "研究、书稿与真实问题材料；MKI 把知识整理成可查单元。",
  execution: "Agent Space 连接人、AI、工具与现实；ShengLuo 探索插件接入。",
  technology: "MingOS 公开站与 v0.1 方向，不是别的系统底座。",
};

export function EcosystemPage() {
  return (
    <>
      <PageHeader
        kicker="ECOSYSTEM · 整个体系"
        title={<>这些事，是连在一起的。</>}
        lede="一张图看清它们怎么连。实线是核对过的公开页面，虚线是设计中的关系；点开节点看细节。"
        meta={[`${MAP_NODES.length} 个节点`, `${MAP_ZONES.length} 个区域`, `${MAP_RELATION_COUNT} 条关系`, "状态逐项见表"]}
      />

      <section className="section section-map">
        <div className="shell">
          <EcosystemMap />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="zone-roles">
            {MAP_ZONES.map((zone) => (
              <article className="zone-role" key={zone.id}>
                <div className="zone-role-head">
                  <span className="zone-role-index">{zone.index}</span>
                  <div>
                    <h3>{zone.title}</h3>
                    <p>{zone.en}</p>
                  </div>
                </div>
                <p className="zone-role-text">{ROLE[zone.id]}</p>
                <ul>
                  {MAP_NODES.filter((node) => node.zone === zone.id).map((node) => (
                    <li key={node.id}>
                      <span>{node.name}</span>
                      <span className="zone-role-status">
                        {node.statuses.map((status) => <StatusPill key={status} status={status} compact />)}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="next-grid">
            <ArrowLink to="/spaces">看三个空间</ArrowLink>
            <ArrowLink to="/institution">看机构服务</ArrowLink>
            <ArrowLink to="/expert-and-research">思想、专业与研究</ArrowLink>
            <ArrowLink to="/agent-space">看 Agent Space</ArrowLink>
            <ArrowLink to="/evidence">看每个节点的证据</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
