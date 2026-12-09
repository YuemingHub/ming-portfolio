import { Atlas } from "@/components/Atlas";
import { Arrow, ArrowLink, BrowserFrame, SectionHeading } from "@/components/Chrome";
import { Link } from "@/site/router";
import { CONTACT, STATUS_COUNTS } from "@/site/content";

const SPACES = [
  {
    id: "family",
    index: "01",
    name: "家庭空间",
    en: "Family Space · ymai.love",
    title: "一个家，能记录、能回看的地方。",
    body: "一家人每天真的发生的事，开心的、普通的、难一点的，都可以放进来。重要的事会被记住，理解错了也可以随时纠正。",
    tags: ["今天", "我家", "回望", "我的"],
    url: "https://ymai.love",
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
    name: "自我空间",
    en: "Self Space · ymai.me/gui",
    title: "一个能整理自己、理解经历的地方。",
    body: "不是一个什么都能答的 AI，也不是心理咨询网站。你说，它回应；它把你说的话放回你面前，最后怎么解释，还是你说了算。",
    tags: ["说出来", "留下", "回来"],
    url: "https://ymai.me/gui/",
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
    name: "世界空间",
    en: "World Space · ymai.fun",
    title: "不懂技术，也能用 AI 把想做的事做成。",
    body: "不要求从零创造工具。选一件你真想做的事，马上开始；每件事都替你选好了工具和第一步，照着做就行。",
    tags: ["7 个目标", "三步上手", "现实结果"],
    url: "https://ymai.fun",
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

const THREE_THINGS = [
  { no: "1", text: "给一个家一个能记录、能回看的地方。", name: "Family Space" },
  { no: "2", text: "给不懂技术的人一套用 AI 把事做成的方法。", name: "World Space" },
  { no: "3", text: "把多年一线经验，写成能检查、能修改的研究和书。", name: "LRDF / 书稿" },
];

const OTHER_THINGS = [
  { name: "机构服务系统（Family Service OS）", text: "给家庭教育机构用：把咨询、课程、导师协作和复盘串成一条服务。用模拟数据跑通过，还没上线。" },
  { name: "同行判断辅助（Expert OS）", text: "给同行咨询师用：把专业判断整理成能检查、能修改的辅助。别人能不能独立上手，还在验证。" },
  { name: "知识加工系统（MKI）", text: "把我们积累的资料变成能查、能追溯的知识。真实读取权限和公众可用性还没验证。" },
];

export function HomePage() {
  const counts = STATUS_COUNTS;
  const inBuild = counts.CODE_ACCEPTED + counts.PROTOTYPE + counts.VALIDATION + counts.PLANNED;

  return (
    <>
      <section className="hero hero-ink">
        <div className="shell hero-v3">
          <div className="hero-main">
            <p className="hero-kicker">
              <span>月明 · 家庭教育一线</span>
              <span>个人作品集 · 2026.11</span>
            </p>
            <h1 className="hero-name">
              <span className="hero-name-cn">月明</span>
              <span className="hero-name-role">｜家庭生命成长</span>
            </h1>
            <p className="hero-claim">我在做三件普通人用得上的事。</p>
            <p className="hero-subclaim">下面三件，你都可以直接打开用；做不到的，我会写清楚。</p>
            <p className="hero-quote">
              我是月明（Ming），在家庭教育一线做了很多年，也是一个没学过计算机、却在做 AI 产品的人。我不从技术开始，我从一个人、一个家庭、一件确实要做完的事开始。
            </p>
            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                先看三件真实的东西 <Arrow />
              </a>
              <Link to="/evidence" className="btn btn-ghost">
                看每一项做到哪一步 <Arrow />
              </Link>
            </div>
            <p className="hero-coop">
              想合作？<Link to="/cooperation">看合作方式</Link>
            </p>
          </div>
          <ol className="hero-things" aria-label="我在做的三件事">
            {THREE_THINGS.map((thing) => (
              <li key={thing.no}>
                <span className="thing-no">{thing.no}</span>
                <div>
                  <p>{thing.text}</p>
                  <small>{thing.name}</small>
                </div>
              </li>
            ))}
            <li className="thing-note">
              <span className="thing-no">＋</span>
              <div>
                <p>这些事背后，是一套让 AI 真正接手工作的环境。</p>
                <small>Agent Space · 还在验证，不把没做到的写成已上线</small>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="section chain-band" aria-label="我的做法">
        <div className="shell">
          <p className="chain-kicker">不是六个产品，是一条路</p>
          <p className="chain-line">
            从家庭里的真实问题出发 → 做研究 → 把资料变成能用的知识 → 做成产品 → 放到真实生活里用 → 按反馈再改。
          </p>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="REAL WORK"
            title={<>三件已经在真实生活里运行的东西。</>}
            lede="每一个都能打开；登录后的内容不在本站展示。"
          />
          <div className="work-list">
            {SPACES.map((space) => (
              <article className="work-row" key={space.id}>
                <div className="work-media">{space.visual}</div>
                <div className="work-copy">
                  <p className="work-index">
                    <span>{space.index}</span>
                    {space.en}
                  </p>
                  <h3>{space.title}</h3>
                  <p className="work-body">{space.body}</p>
                  <ul className="tag-list" aria-label={`${space.name} 关键词`}>
                    {space.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="work-links">
                    <span className="work-state">现在能打开</span>
                    <ArrowLink to={`/spaces#${space.id}`}>看它怎么工作</ArrowLink>
                    <ArrowLink to={space.url} external>打开看看</ArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="other-things">
            <h3>另外几件还在路上的事</h3>
            <ul>
              {OTHER_THINGS.map((item) => (
                <li key={item.name}>
                  <b>{item.name}</b>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
            <ArrowLink to="/expert-and-research">这些研究与系统的细节</ArrowLink>
          </div>
        </div>
      </section>

      <section className="section section-progress">
        <div className="shell">
          <SectionHeading
            index="02"
            kicker="WHERE THINGS STAND"
            title={<>做到哪一步，就写哪一步。</>}
            lede="不把“能打开”说成“已验证”，也不把“在建设”藏起来。"
          />
          <div className="status-plain">
            <p><b>{counts.LIVE_VERIFIED} 个入口已经能打开。</b>家庭、自己、世界三个空间，加上这个作品集。</p>
            <p><b>{inBuild} 项还在建设、验证或规划。</b>包括机构服务、判断辅助、知识加工和 AI 工作环境。</p>
            <p><b>{counts.RESEARCH} 项研究资产。</b>研究框架、书稿和家庭现实观察，都还在继续。</p>
            <p className="status-note">每一条的核对日期和限制都在证据页；测试通过不等于你用过之后觉得好。</p>
          </div>
          <p className="status-link">
            <ArrowLink to="/evidence">看完整的状态与证据</ArrowLink>
          </p>

          <div className="atlas-block">
            <h3>想把它们放在一张图里看</h3>
            <p>这张体系图是给想深入了解的人：5 个区域、12 个项目节点，点开可以交互。第一次来可以跳过。</p>
            <Atlas />
          </div>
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
