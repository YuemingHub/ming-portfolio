import { Atlas } from "@/components/Atlas";
import { Arrow, ArrowLink, BrowserFrame, SectionHeading, StatusPill } from "@/components/Chrome";
import { Link } from "@/site/router";
import { CONTACT, PROJECT_COUNT, PROJECTS, STATUS_COUNTS, STATUS_ORDER } from "@/site/content";
import type { Status } from "@/site/types";

const SPACES = [
  {
    id: "family",
    index: "01",
    name: "Family Space",
    cn: "家庭空间",
    en: "YMAI.LOVE",
    title: "家庭不只是被管理的对象，而是一个需要被理解、支持、共同成长的真实生活空间。",
    body: "一家人每天真的发生的事，开心的、普通的、难一点的，都可以放进来。重要的事会被记住，理解错了也可以随时纠正。",
    tags: ["今天", "我家", "回望", "我的"],
    url: "https://ymai.love",
    status: "LIVE_VERIFIED" as const,
    visual: (
      <BrowserFrame
        src="/media/ymai-love.png"
        alt="Family Space 公开首页实拍：深色暖调页面，标题为「这里，留给你们家。」"
        url="ymai.love"
        caption="公开首页实拍 · 2026-11-02 · 登录后页面不在本站展示"
      />
    ),
  },
  {
    id: "self",
    index: "02",
    name: "Self Space",
    cn: "自我空间",
    en: "YMAI.ME / GUI",
    title: "每个人都需要一个能够整理自己、理解经历、保存经验、持续认识自己的空间。",
    body: "不是一个什么都能答的 AI，也不是心理咨询网站。你说，它回应；它把你说的话放回你面前，最后怎么解释，还是你说了算。",
    tags: ["说出来", "留下", "回来"],
    url: "https://ymai.me/gui/",
    status: "LIVE_VERIFIED" as const,
    visual: (
      <BrowserFrame
        src="/media/ymai-self.png"
        alt="Self Space 公开首页实拍：深色页面，标题为「这里，留给你自己。」"
        url="ymai.me/gui"
        caption="公开首页实拍 · 2026-11-03 · 登录后页面不在本站展示"
      />
    ),
  },
  {
    id: "world",
    index: "03",
    name: "World Space",
    cn: "世界空间",
    en: "YMAI.FUN",
    title: "让普通人和孩子有机会理解 AI，学习使用 AI，连接外部知识、工具与真实世界。",
    body: "不要求从零创造工具。选一件你真想做的事，马上开始；每件事都替你选好了工具和第一步，照着做就行。",
    tags: ["7 个目标", "三步上手", "现实结果"],
    url: "https://ymai.fun",
    status: "LIVE_VERIFIED" as const,
    visual: (
      <BrowserFrame
        src="/media/ymai-fun.png"
        alt="World Space 公开首页实拍：深色首屏，标题为「不懂技术，也能从 0 开始连接 AI 与世界」。"
        url="ymai.fun"
        caption="公开首页首屏实拍 · 2026-11-02 · 第三方工具可用性不由本站保证"
      />
    ),
  },
];

const CHAIN_STEPS = [
  { no: "01", title: "真实问题", evidence: "家庭现场 · 家长原话" },
  { no: "02", title: "专业研究", evidence: "LRDF · 书稿" },
  { no: "03", title: "知识加工", evidence: "MKI" },
  { no: "04", title: "技术与产品", evidence: "Family Space · Agent Space" },
  { no: "05", title: "现实使用", evidence: "ymai.love · ymai.me/gui · ymai.fun" },
  { no: "06", title: "按反馈改进", evidence: "证据页 · 每条记录注日期" },
];

const SYSTEM_TILES: { no: string; name: string; line: string; status: Status; to: string }[] = [
  { no: "R", name: "LRDF 理论", line: "三大任务、9 个工作概念、19 条命题；是正在发展的框架，不是已证实的结论。", status: "RESEARCH", to: "/expert-and-research" },
  { no: "B", name: "书稿《先看清，再伸手》", line: "四部十一章及结语；完整的作者审阅稿，未出版，终审与独立专业审查未完成。", status: "RESEARCH", to: "/expert-and-research" },
  { no: "M", name: "MKI 知识加工", line: "把资料消化成可检查、可追溯的知识；获授权的真实读取与公众可用性还没验证。", status: "VALIDATION", to: "/expert-and-research" },
  { no: "F", name: "Family Service OS", line: "咨询、课程、导师协作与复盘串成一条服务；模拟数据跑通，未上线。", status: "CODE_ACCEPTED", to: "/institution" },
  { no: "E", name: "Yueming Expert OS", line: "把专业判断做成可检查、可修正的辅助；同行能否独立上手仍在验证。", status: "VALIDATION", to: "/expert-and-research" },
];

const STATUS_NOTES: Record<Status, string> = {
  LIVE_VERIFIED: "公开入口可访问",
  CODE_ACCEPTED: "代码已验收，未上线",
  PROTOTYPE: "可运行原型",
  VALIDATION: "正在验证",
  RESEARCH: "研究与写作中",
  HOLD: "暂不发布",
  PLANNED: "尚未实现",
};

export function HomePage() {
  const counts = STATUS_COUNTS;
  const inBuild = counts.CODE_ACCEPTED + counts.PROTOTYPE + counts.VALIDATION + counts.PLANNED;

  return (
    <>
      <section className="hero hero-ink">
        <div className="shell hero-person">
          <div className="hero-main">
            <p className="hero-kicker">
              <span>YUE MING · 家庭生命成长</span>
              <span>个人体系作品集 · 2026.11</span>
            </p>
            <h1 className="hero-name">
              <span className="hero-name-cn">月明</span>
              <span className="hero-name-role">｜家庭生命成长</span>
            </h1>
            <p className="hero-claim">从家庭现场出发：做研究、做知识、做产品。</p>
            <p className="hero-quote">
              我是月明（Ming），在家庭教育一线做了很多年，也是一个没学过计算机、却在做 AI 产品的人。我不从技术开始，我从一个人、一个家庭、一件确实要做完的事开始。
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                看真实工作 <Arrow />
              </a>
              <Link to="/evidence" className="btn btn-ghost">
                项目状态与证据 <Arrow />
              </Link>
            </div>
            <p className="hero-coop">
              想合作？<Link to="/cooperation">看合作方式</Link>
            </p>
          </div>
          <div className="hero-atlas">
            <Atlas />
          </div>
        </div>
        <div className="shell hero-facts">
          <span><b>{PROJECT_COUNT}</b> 条项目记录</span>
          <span><b>{counts.LIVE_VERIFIED}</b> 个公开入口已确认能打开</span>
          <span><b>{inBuild}</b> 项在建设、验证或规划</span>
          <span><b>{counts.RESEARCH}</b> 项研究资产</span>
          <span className="hero-facts-note">项目状态逐条核对，日期见表</span>
        </div>
      </section>

      <section className="section chain-band" aria-label="工作路径">
        <div className="shell">
          <div className="chain-head">
            <p className="chain-kicker">这几个项目不是六个产品，是一条路径</p>
            <h2 className="chain-title">真实问题 → 专业研究 → 知识加工 → 技术与产品 → 现实使用 → 按反馈改进</h2>
          </div>
          <div className="chain-track">
            {CHAIN_STEPS.map((step) => (
              <article className="chain-step" key={step.no}>
                <span className="chain-no">{step.no}</span>
                <b>{step.title}</b>
                <small>{step.evidence}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="REAL WORK"
            title={<>已经在真实生活里运行的事。</>}
            lede="三个空间各自独立，没有统一登录、共享数据或共享记忆；每一张都是公开首页实拍。"
          />
          <div className="work-list">
            {SPACES.map((space) => (
              <article className="work-row" key={space.id}>
                <div className="work-media">{space.visual}</div>
                <div className="work-copy">
                  <p className="work-index">
                    <span>{space.index}</span>
                    {space.en} · {space.cn}
                  </p>
                  <h3>{space.name}</h3>
                  <p className="work-title">{space.title}</p>
                  <p className="work-body">{space.body}</p>
                  <ul className="tag-list" aria-label={`${space.name} 关键入口`}>
                    {space.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="work-links">
                    <StatusPill status={space.status} compact />
                    <ArrowLink to={`/spaces#${space.id}`}>看它如何工作</ArrowLink>
                    <ArrowLink to={space.url} external>打开实时页面</ArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="work-subhead">
            <SectionHeading
              index="02"
              kicker="RESEARCH & SYSTEMS"
              title={<>研究还在走，系统还在验证。</>}
              lede="没有公开界面的，不假装有；状态与限制写在每条记录里。"
            />
          </div>
          <nav className="tile-grid" aria-label="研究与系统">
            {SYSTEM_TILES.map((tile) => (
              <Link key={tile.name} to={tile.to} className="tile">
                <span className="tile-no">{tile.no}</span>
                <h3>{tile.name}</h3>
                <p>{tile.line}</p>
                <span className="tile-status">{tile.status}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="section section-progress">
        <div className="shell">
          <SectionHeading
            index="03"
            kicker="REAL PROGRESS"
            title={<>已经做出的，和仍在验证的。</>}
            lede="每一项都对应证据页里的一条记录：面向谁、已经完成什么、现在处于哪一步、哪天核对、还有什么限制。"
          />
          <div className="progress-grid">
            {STATUS_ORDER.map((status) => (
              <div className="progress-stat" key={status}>
                <span className={`stat-dot dot-${status.toLowerCase()}`} aria-hidden="true" />
                <b>{counts[status]}</b>
                <span>{status}</span>
                <small>{STATUS_NOTES[status]}</small>
              </div>
            ))}
          </div>
          <p className="progress-total">
            合计 {PROJECT_COUNT} 条项目记录；每条只算一个状态，不重复相加。
          </p>
          <div className="highlight-list">
            {["family-space", "self-space", "world-space", "family-service-os", "expert-os"].map((id) => {
              const project = PROJECTS.find((item) => item.id === id);
              if (!project) return null;
              return (
                <article className="highlight-row" key={project.id}>
                  <div>
                    <p className="highlight-name">{project.name}</p>
                    <p className="highlight-en">{project.en}</p>
                  </div>
                  <p className="highlight-capability">{project.capability}</p>
                  <StatusPill status={project.status} compact />
                  <ArrowLink to="/evidence">证据</ArrowLink>
                </article>
              );
            })}
          </div>
          <div className="section-foot">
            <ArrowLink to="/evidence">查看完整项目状态表与证据清单</ArrowLink>
            <span>公开页能打开，不代表登录后的功能也都验证过。</span>
          </div>
        </div>
      </section>

      <section className="section section-cooperation">
        <div className="shell">
          <div className="cooperation-panel">
            <div>
              <p className="section-kicker"><span className="section-index">04</span>COOPERATION</p>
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
