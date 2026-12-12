import { Atlas } from "@/components/Atlas";
import { Arrow, ArrowLink, BrowserFrame, SectionHeading } from "@/components/Chrome";
import { Link } from "@/site/router";
import { assetUrl } from "@/site/base";
import { CONTACT } from "@/site/content";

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
    tags: ["选一件事", "现成工具", "第一步"],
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

const JOURNEY = [
  { no: "01", title: "真实家庭教育实践", text: "2016 年起一线：学习力课程、入户家访、家长长期支持；服务过学习困难、厌学休学、长期居家、情绪困扰、亲子冲突的家庭；这些经验现在继续用在研究、内容和产品里。", status: "持续" },
  { no: "02", title: "LRDF 理论研究（家庭如何承接、恢复、成长）", text: "从真实案例里提炼家庭支持方法；是持续研究中的框架，不是已经证实的结论。", status: "研究中" },
  { no: "03", title: "MKI 知识加工（把资料整理成可查知识）", text: "把咨询记录、研究资料和课程内容，整理成可查、可追溯、能说明适用边界的知识；先服务我自己的工作和产品。", status: "内部建设" },
  { no: "04", title: "AI 与产品建设", text: "Family Space 做家庭对话、长期记忆与安全边界；World Space 帮普通人选一个 AI 目标、迈出第一步；Agent Space 是内部让 AI 接手工作的连接与治理。都在建设或验证。", status: "建设 / 验证" },
  { no: "05", title: "现实应用与持续修正", text: "用真实反馈改内容、改产品、改方法；不把没做到的写成已上线。", status: "持续" },
];

const PRINCIPLES = [
  "先看现场，再讲道理。",
  "真实高于好看。",
  "要边界，不要口号。",
];

const STATUS_GROUPS = [
  {
    title: "现在能打开",
    items: ["家庭空间公开页（ymai.love）", "世界空间公开页（ymai.fun）", "这个作品集（ymai.me）"],
  },
  {
    title: "研究中",
    items: ["LRDF 理论框架", "《先看清，再伸手》：作者审阅稿，四部十一章，未出版", "作者终审与独立专业审查仍未完成"],
  },
  {
    title: "内部建设 / 验证",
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
              <span>月明 · 家庭教育一线</span>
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
              2016 年起在家庭教育一线。做过学习力课程、入户家访、家长长期支持；现在把十年一线经验，做成研究、知识和产品。
            </p>
            <p className="hero-quote">「先看现场，再讲道理。」</p>
            <div className="hero-actions">
              <a href="#journey" className="btn btn-primary">
                看这条线怎么走 <Arrow />
              </a>
              <Link to="/evidence" className="btn btn-ghost">
                看现在做到哪一步 <Arrow />
              </Link>
            </div>
            <p className="hero-coop">
              想合作？<Link to="/cooperation">看合作方式</Link>
            </p>
          </div>
          <div className="workbench" aria-label="我的工作台">
            <article className="bench-item">
              <p className="bench-label">在写</p>
              <div className="bench-paper">
                <p className="bench-book-title">《先看清，再伸手》</p>
                <p className="bench-book-sub">四部十一章及结语</p>
                <p className="bench-book-status">作者审阅稿 · 未出版</p>
              </div>
              <p className="bench-caption">把十年一线经验，写成家长读得懂的书。</p>
            </article>
            <article className="bench-item">
              <p className="bench-label">在研究</p>
              <div className="bench-diagram" role="img" aria-label="LRDF 三项任务：接住、恢复、成熟">
                <span>接住</span><i aria-hidden="true">→</i><span>恢复</span><i aria-hidden="true">→</i><span>成熟</span>
                <small>LRDF · 研究中</small>
              </div>
              <p className="bench-caption">从真实案例里，提炼家庭支持的方法。</p>
            </article>
            <article className="bench-item">
              <p className="bench-label">在做</p>
              <div className="bench-product">
                <img src={assetUrl("/media/ymai-love.png")} alt="Family Space 公开首页实拍：深色页面，标题为「这里，留给你们家。」" />
              </div>
              <p className="bench-caption">Family Space · 公开页能打开；登录后不在本站展示。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section chain-band" aria-label="一条主线">
        <div className="shell">
          <p className="chain-kicker">不是几件并列的产品，是一条线</p>
          <p className="chain-line">
            真实家庭教育实践 → LRDF 理论研究（家庭如何承接、恢复、成长） → MKI 知识加工（把资料整理成可查知识） → AI 与产品建设 → 现实应用与持续修正。
          </p>
        </div>
      </section>

      <section className="section section-practice">
        <div className="shell">
          <SectionHeading
            index="01"
            kicker="FROM THE FIELD"
            title={<>我不是从理论开始的。</>}
            lede="2016 年起，我先做学习力课程老师，后来做入户家访，再做家长导师。"
          />
          <div className="practice-copy">
            <p>
              见过学习困难、厌学休学、长期居家、情绪困扰、亲子冲突的家庭；也陪一些家庭走过很长一段时间。这些现场让我确定一件事：
              家庭缺的往往不是道理，而是有人帮他把事情看清楚，并且持续支持。
            </p>
            <p>
              所以我的顺序一直是：先看现场，再讲道理；先把真实发生的事弄清楚，再谈方法和产品。
            </p>
            <p>
              我的专业底子是心理学：应用心理学本科在读，心理咨询专科，心理教育教师资格证。
            </p>
          </div>
          <ul className="practice-principles" aria-label="我的三条原则">
            {PRINCIPLES.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-journey" id="journey">
        <div className="shell">
          <SectionHeading
            index="02"
            kicker="ONE LINE"
            title={<>一条线，五步。</>}
            lede="实践、研究、知识、产品、修正，不是五个互不相关的东西。"
          />
          <div className="journey-list">
            {JOURNEY.map((step) => (
              <article className="journey-row" key={step.no}>
                <span className="journey-no">{step.no}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
                <span className="journey-status">{step.status}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="shell">
          <SectionHeading
            index="03"
            kicker="OPEN ENTRANCES"
            title={<>现在能打开的公开入口。</>}
            lede="三个空间都能打开公开页；登录后的功能和真实家庭内容不在本站展示。"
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
                    <span className="work-state">公开页能打开</span>
                    <ArrowLink to={`/spaces#${space.id}`}>看它怎么工作</ArrowLink>
                    <ArrowLink to={space.url} external>打开看看</ArrowLink>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-status">
        <div className="shell">
          <SectionHeading
            index="04"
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

          <details className="atlas-block">
            <summary>给想深入看的人：一张体系图（点开）</summary>
            <p>这张图把研究、产品、知识和连接放在一起看；第一次来可以跳过。</p>
            <Atlas />
          </details>
        </div>
      </section>

      <section className="section section-cooperation">
        <div className="shell">
          <div className="cooperation-panel">
            <div>
              <p className="section-kicker"><span className="section-index">05</span>COOPERATION</p>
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
