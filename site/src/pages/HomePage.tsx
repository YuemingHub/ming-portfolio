import { Arrow, ArrowLink, SectionHeading } from "@/components/Chrome";
import { Link } from "@/site/router";
import { assetUrl } from "@/site/base";
import { CONTACT } from "@/site/content";

const ENTRANCES = [
  {
    id: "family",
    name: "家庭空间",
    en: "Family Space",
    line: "一家人每天真实发生的事，能记录、能回看；重要的事会被记住，说错了也能改。",
    url: "https://ymai.love",
  },
  {
    id: "self",
    name: "自我空间",
    en: "Self Space",
    line: "整理自己、理解经历；你说，它回应，最后怎么解释由你说了算。",
    url: "https://ymai.me/gui/",
  },
  {
    id: "world",
    name: "世界空间",
    en: "World Space",
    line: "不懂技术，也能选一件事，用 AI 迈出第一步；每个目标都有现成工具和第一步。",
    url: "https://ymai.fun",
  },
];

const STATUS_GROUPS = [
  {
    title: "能打开",
    items: ["家庭空间公开页（ymai.love）", "世界空间公开页（ymai.fun）", "这个作品集（ymai.me）"],
  },
  {
    title: "研究中",
    items: ["LRDF 理论框架", "《先看清，再伸手》：作者审阅稿，四部十一章，未出版", "作者终审与独立专业审查仍未完成"],
  },
  {
    title: "内部建设",
    items: ["MKI 知识加工", "Family Space 登录后的功能", "Agent Space 内部工作连接与治理", "机构服务系统：代码已验收，未上线"],
  },
];

export function HomePage() {
  return (
    <>
      <section className="hero hero-ink">
        <div className="shell hero-v3">
          <div className="hero-main">
            <p className="hero-kicker">
              <span>月明 · 35 岁 · 西安 · 家庭教育一线</span>
              <span>个人作品集 · 2026.12</span>
            </p>
            <h1 className="hero-name">
              <span className="hero-name-cn">月明</span>
              <span className="hero-name-role">｜家庭生命成长</span>
            </h1>
            <p className="hero-claim">
              从真实家庭出发，理解生命如何成长，<br className="wide-break" />并用 AI 把理解变成现实中的支持。
            </p>
            <p className="hero-subclaim">
              2016 年起在家庭教育一线，累计服务 2000+ 家庭、整理 33,488 条家长问题。做过学习力课程、入户家访、家长长期支持；现在把十年一线经验，做成研究、知识和产品。
            </p>
            <p className="hero-quote">「先看现场，再讲道理。」</p>
            <div className="hero-actions">
              <a href="#entrances" className="btn btn-primary">
                先看三个入口 <Arrow />
              </a>
              <Link to="/evidence" className="btn btn-ghost">
                看做到哪一步 <Arrow />
              </Link>
            </div>
            <p className="hero-coop">
              想合作？<Link to="/cooperation">看合作方式</Link>
            </p>
          </div>
          <div className="workbench" aria-label="我的工作台">
            <article className="bench-item">
              <p className="bench-label">书稿</p>
              <div className="bench-paper">
                <p className="bench-book-title">《先看清，再伸手》</p>
                <p className="bench-book-sub">四部十一章及结语</p>
                <p className="bench-book-status">作者审阅稿 · 未出版</p>
              </div>
              <p className="bench-caption">把十年一线经验，写成家长读得懂的书。</p>
            </article>
            <article className="bench-item">
              <p className="bench-label">研究</p>
              <div className="bench-diagram" role="img" aria-label="LRDF 三项任务：接住、恢复、成熟">
                <span>接住</span><i aria-hidden="true">→</i><span>恢复</span><i aria-hidden="true">→</i><span>成熟</span>
                <small>LRDF · 研究中</small>
              </div>
              <p className="bench-caption">从真实案例里，提炼家庭支持的方法。</p>
            </article>
            <article className="bench-item">
              <p className="bench-label">产品</p>
              <div className="bench-product">
                <img src={assetUrl("/media/ymai-love.png")} alt="Family Space 公开首页实拍：深色页面，标题为「这里，留给你们家。」" />
              </div>
              <p className="bench-caption">Family Space · 公开页能打开；登录后不在本站展示。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section chain-band" aria-label="我怎么做">
        <div className="shell">
          <p className="chain-kicker">我怎么做</p>
          <p className="chain-line">
            先看现场，再讲道理：把真实家庭里的问题，写成研究、知识和产品。
          </p>
          <p className="chain-link"><ArrowLink to="/ecosystem">看完整脉络</ArrowLink></p>
        </div>
      </section>

      <section className="section section-entrances" id="entrances">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="OPEN ENTRANCES"
            title={<>现在能打开的三个入口。</>}
            lede="公开页都能打开；登录后的内容和真实家庭数据不在本站展示。"
          />
          <div className="entrance-grid">
            {ENTRANCES.map((item) => (
              <a className="entrance-card" href={item.url} key={item.id}>
                <p className="entrance-en">{item.en}</p>
                <h3>{item.name}</h3>
                <p className="entrance-line">{item.line}</p>
                <span className="entrance-status">公开页能打开 <i aria-hidden="true">↗</i></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-status">
        <div className="shell">
          <SectionHeading
            index="02"
            kicker="WHERE THINGS STAND"
            title={<>做到哪一步，就写哪一步。</>}
            lede="公开页能打开，不等于登录后的功能都验证过；研究中的东西，不当作结论。"
          />
          <div className="status-groups">
            {STATUS_GROUPS.map((group) => (
              <div className="status-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="status-link">
            <ArrowLink to="/evidence">每一条的核对日期和限制</ArrowLink>
          </p>
        </div>
      </section>

      <section className="section section-cooperation">
        <div className="shell">
          <div className="cooperation-panel">
            <div>
              <p className="section-kicker"><span className="section-index">03</span>COOPERATION</p>
              <h2>如果你也在解决真实问题，<br />我们可以一起把事情做出来。</h2>
              <p>家庭教育机构、专业工作者、技术伙伴、研究伙伴、资源与投资伙伴。合作从具体问题和小范围试点开始，而不是先承诺宏大的结果。</p>
            </div>
            <div className="cooperation-actions">
              <Link to="/cooperation" className="btn btn-primary">联系与合作 <Arrow /></Link>
              <span>公开联系通道：抖音、公众号与<a href={`mailto:${CONTACT.email}`}>邮箱 {CONTACT.email}</a></span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}