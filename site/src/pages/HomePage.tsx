import { useState } from "react";
import { Arrow } from "@/components/Chrome";
import { FilmPlayer } from "@/components/FilmPlayer";
import { Link } from "@/site/router";
import { CONTACT, FILMS } from "@/site/content";

const MAILTO = `mailto:${CONTACT.email}`;

function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <span className="p-copy-email">
      <a className="p-text-link" href={MAILTO}>{email}</a>
      <button type="button" className="btn p-btn-small" onClick={handleCopy}>
        复制邮箱
      </button>
      <span className="p-copy-status" aria-live="polite">
        {status === "copied" && "邮箱已复制"}
        {status === "failed" && "复制没成功，请长按上面的邮箱手动复制"}
      </span>
    </span>
  );
}

function DemoArrow() {
  return (
    <svg
      className="p-demo-arrow"
      viewBox="0 0 16 24"
      width="16"
      height="24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 1v19M3 15l5 6 5-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HomePage() {
  return (
    <div className="p-home">
      <section className="p-hero" id="story">
        <div className="shell p-hero-inner">
          <div className="p-hero-copy">
            <p className="p-hero-role">西安 · 家庭教育指导老师，也是一位父亲</p>
            <h1 className="p-hero-title">你好，我是月明。</h1>
            <p className="p-hero-mission">
              我在研究一件事：一个生命怎样在真实生活里，安全地长出力量。
            </p>
            <p className="p-hero-lede">
              这里放着我正在做的研究、家庭与青少年成长支持，以及我还在建的东西。
            </p>
            <div className="p-actions">
              <a className="btn p-btn-primary" href="#origin">
                认识我 <Arrow />
              </a>
              <a className="btn p-btn-ghost" href="#contact">
                联系我
              </a>
            </div>
          </div>
          <nav className="p-entries" aria-label="成长支持入口">
            <a className="p-entry" href="#support-family">
              <span className="p-entry-label">家庭成长支持</span>
              <span className="p-entry-sub">面向父母和家庭</span>
              <span className="p-entry-arrow" aria-hidden="true">→</span>
            </a>
            <a className="p-entry" href="#support-youth">
              <span className="p-entry-label">青少年成长支持</span>
              <span className="p-entry-sub">面向青少年本人 · 西安线下 / 线上</span>
              <span className="p-entry-arrow" aria-hidden="true">→</span>
            </a>
          </nav>
        </div>
      </section>

      <section className="p-section p-origin" id="origin">
        <div className="shell p-origin-grid">
          <div className="p-origin-head">
            <h2>先是在一线，后来才做家明。</h2>
            <p className="p-origin-lede">
              从教孩子怎么学习，到走进家庭，再到自己成为父亲，我看的是同一件事：一个孩子在家里怎样被理解。
            </p>
          </div>
          <div className="p-origin-copy">
            <p>
              2016 年，我开始教孩子怎么学习。2021 年，我进入家庭教育一线。做家访、陪家长处理一次次具体的难题，
              我越来越关心，课上学到的东西，回到家里的那个晚上，还用得上吗？
            </p>
            <div className="p-origin-jiaming">
              <p>
                <span className="p-tag p-ai-tag">家明 · AI 助手</span>
                这也是我后来做家明的原因。
              </p>
              <p>
                一次谈话总有结束的时候，但一个家庭的生活还在继续。上周，孩子兴致勃勃地给我们看她画的画，我们想着要不要给她报个画画班。过了几天才发现，她其实更享受想画的时候就画一会儿，画完又去做别的事情。
              </p>
              <p>
                如果我们急着把一次喜欢变成一项培养计划，反而可能错过孩子原本简单的快乐，把兴趣变成了任务。
              </p>
            </div>
            <div className="p-research">
              <p className="p-research-title">我把这些问题写进了《先看清，再伸手》。</p>
              <p className="p-note">书稿整理修订中 · LRDF 研究中</p>
              <div className="p-actions">
                <Link className="btn p-btn-ghost" to="/expert-and-research">
                  看研究与我写的书 <Arrow />
                </Link>
                <Link className="p-text-link" to="/evidence#project-book">
                  看书稿进度与限制
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="p-section p-growth" id="growth-view">
        <div className="shell">
          <div className="p-section-head">
            <h2>成长不是把孩子变听话。</h2>
            <p className="p-lede">先守住安全与尊重，再谈责任感、自主，还有一个人慢慢长大的样子。</p>
          </div>
          <ul className="p-values">
            <li>
              <h3>真实处境</h3>
              <p>先看家里真实发生了什么，不急着给孩子贴标签，也不急着替家长下结论。</p>
            </li>
            <li>
              <h3>安全与尊重</h3>
              <p>安全是底线，尊重是前提。不拿恐吓、羞辱或控制当教育。</p>
            </li>
            <li>
              <h3>责任与自主</h3>
              <p>从孩子做得到的小事开始，练习自己选、自己去做，做完再回头看看，慢慢学会自己做主。</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="p-section p-method" id="method">
        <div className="shell p-method-grid">
          <div className="p-method-head">
            <h2 className="p-method-title">孩子每天都在画画，要不要报班？</h2>
            <p className="p-method-lede">我怎么做：先听完，再一起决定。</p>
          </div>
          <div className="p-dialog">
            <p className="p-dialog-q">我想先问一句，她最近一次拿着画来找你，第一句话是什么？</p>
            <p className="p-dialog-quote">「妈妈，你猜这只小狗为什么坐在月亮上？」</p>
            <details className="p-dialog-details">
              <summary>我会怎么接这句话</summary>
              <div className="p-dialog-body">
                <p>我会先把报名的事放一放，问她，「它是怎么上去的呀？」</p>
                <p>她画了画，还想和我们说点什么。至于是想学画，还是想讲故事，光凭这一句话还看不出来。</p>
                <p>
                  后来如果她说「我总画不好小狗跑起来的样子」，我会再问，「想自己再试试，还是一起找个人教教你？」
                </p>
              </div>
            </details>
            <p className="p-dialog-close">
              同样是画画，孩子后来告诉我们的事，会改变我下一步怎么帮她。
            </p>
            <p className="p-dialog-side">
              听清楚，不等于不报班；报不报，等她把想说的说完，再一起决定。
            </p>
          </div>
        </div>
      </section>

      <section className="p-section p-work" id="work">
        <div className="shell">
          <div className="p-section-head">
            <h2>我正在做的几件事。</h2>
            <p className="p-lede">研究还在修订。下面写的是它们现在真实的进度，以及哪些还不能保证。</p>
          </div>
          <ol className="p-work-list">
            <li className="p-work-item">
              <span className="p-work-index" aria-hidden="true">01</span>
              <div className="p-work-main">
                <div className="p-work-head">
                  <h3>LRDF · 生命恢复与发展研究</h3>
                  <span className="p-tag">研究中</span>
                </div>
                <p className="p-work-body">
                  LRDF 是「生命恢复与发展研究」的简称。它目前还是研究中的内容，不是已经验证的结论，也不用于医疗诊断或治疗。
                </p>
                <Link className="p-text-link" to="/evidence#project-lrdf">
                  看研究进度与限制 <Arrow />
                </Link>
              </div>
            </li>
            <li className="p-work-item">
              <span className="p-work-index" aria-hidden="true">02</span>
              <div className="p-work-main">
                <div className="p-work-head">
                  <h3>SSS · 家庭教育服务标准</h3>
                  <span className="p-tag">行业实践标准</span>
                </div>
                <p className="p-work-body">
                  SSS 提出的家庭教育行业实践标准，分两个版本：给家长看的《怎样挑选家庭教育服务》，和给同行看的实践版。
                </p>
                <details className="p-inline-details">
                  <summary>看它写了什么</summary>
                  <div className="p-inline-body">
                    <p>
                      家长公开版讲三件事：付款前怎么问，服务中怎么看，想结束时怎么办。它提醒家长先问清服务范围、由谁负责、
                      费用与记录怎么处理，再决定要不要开始。
                    </p>
                    <p>
                      同行版写清了服务要求、专业边界和培训安排；里面的案例是去掉个人信息、综合几个案例写成的，不用来证明效果。
                    </p>
                    <p>
                      SSS 是行业实践标准，不是国家职业资格，也不能代替医疗、心理评估或治疗、学校评估、儿童保护这些专业职责。
                    </p>
                  </div>
                </details>
              </div>
            </li>
            <li className="p-work-item">
              <span className="p-work-index" aria-hidden="true">03</span>
              <div className="p-work-main">
                <div className="p-work-head">
                  <h3>《先看清，再伸手》</h3>
                  <span className="p-tag">书稿整理中</span>
                </div>
                <p className="p-work-body">
                  一本准备写给家长的读本，和上面这些问题有关；现在还在整理和修订。
                </p>
                <Link className="p-text-link" to="/evidence#project-book">
                  看书稿进度与限制 <Arrow />
                </Link>
              </div>
            </li>
            <li className="p-work-item">
              <span className="p-work-index" aria-hidden="true">04</span>
              <div className="p-work-main">
                <div className="p-work-head">
                  <h3>家庭任务观察 · 研究草案</h3>
                  <span className="p-tag">仅供试用</span>
                </div>
                <p className="p-work-body">
                  《孩子停下来的时候，他在做什么？》是一份给家长打印试用的观察草案：只记下一个片段，留给下次对照。
                </p>
                <p className="p-note p-work-note">
                  它是研究草案，不是测评工具，也不拿来给孩子下结论。
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="p-section p-support" id="support">
        <div className="shell">
          <div className="p-section-head">
            <h2>两类成长支持。</h2>
            <p className="p-lede">
              一类面向父母和家庭，一类直接面向青少年本人。目标不同，可以分开了解，也可以一起商量。
            </p>
          </div>
          <div className="p-support-grid">
            <article className="p-support-card" id="support-family">
              <div className="p-support-head">
                <h3 className="p-support-title">家庭成长支持</h3>
                <span className="p-tag">方向 · 可沟通</span>
              </div>
              <p className="p-support-lede">
                陪一个家，把难说的事说清楚。面向父母和家庭。
              </p>
              <p className="p-support-keywords">理解孩子 · 理清事实 · 先试一件小事 · 约好什么时候再看看</p>
              <p className="p-support-mode">先看眼前发生了什么，再一起决定下一步。</p>
              <details className="p-support-details">
                <summary>了解家庭成长支持</summary>
                <div className="p-support-body">
                  <p>
                    面向父母和家庭。不是替你管孩子，而是和你一起，理解孩子正在经历什么，把家里反复发生的事看清楚。
                  </p>
                  <ul className="p-support-list">
                    <li>把家里反复发生的一件具体事说清楚；</li>
                    <li>分清事实、家人的解释，还有仍然不知道的部分；</li>
                    <li>找到一件家里实际做得到的事；</li>
                    <li>过一段时间，再一起看看有什么变化、付出了什么、下一步怎么做。</li>
                  </ul>
                  <p>
                    怎么支持，可以跟着家里的情况调整；如果某个安排让家里太累，就换成一件做得到的事。
                  </p>
                  <p className="p-boundary">
                    家庭教育支持不替代医疗诊断、心理治疗、学校评估或儿童保护服务。
                  </p>
                </div>
              </details>
            </article>

            <article className="p-support-card" id="support-youth">
              <div className="p-support-head">
                <h3 className="p-support-title">青少年成长支持</h3>
                <span className="p-tag">方向 · 可沟通</span>
              </div>
              <p className="p-support-lede">
                借助 AI 和真实做事的机会，陪青少年找到兴趣、练出能力，慢慢学会自己做主。
              </p>
              <p className="p-support-keywords">兴趣探索 · AI 实践 · 作品创造 · 自主学习</p>
              <p className="p-support-mode">西安线下 / 线上</p>
              <details className="p-support-details">
                <summary>了解青少年成长支持</summary>
                <div className="p-support-body">
                  <p>
                    面对的是青少年本人，主要是真人在支持。AI 只是工具，不是给孩子单独开的 AI 账号，也不会自动替家长看管孩子。
                  </p>
                  <dl className="p-youth-paths">
                    <div>
                      <dt>兴趣探索</dt>
                      <dd>先看他对什么愿意长久花心思，再一起找真正能试一试的机会。</dd>
                    </div>
                    <div>
                      <dt>AI 实践</dt>
                      <dd>学怎么用 AI 做事：提问、判断、核对、修改，也自己承担结果。</dd>
                    </div>
                    <div>
                      <dt>作品创造</dt>
                      <dd>把想法做成一件具体的作品，在真实反馈里修改，也允许暂停和放下。</dd>
                    </div>
                    <div>
                      <dt>自主学习</dt>
                      <dd>
                        在真实的学习任务里，找到卡在哪里，把大任务拆成小步，把想法变成下一步能做的事，做完再回头看看，也学着为自己的选择负责。
                      </dd>
                    </div>
                  </dl>
                  <p>
                    方式：可以在西安见面，也可以线上。先了解青少年本人愿不愿意、准备得怎么样，以及家里的情况，再一起定目标。西安线下见面的场地、陪同和安全安排，会先和监护人、青少年本人确认。
                  </p>
                  <p className="p-boundary">
                    涉及未成年人，需要监护人知情，也需要青少年本人愿意。不替青少年或家长单方面定目标，
                    不替代医疗诊断、心理治疗或紧急救助。
                  </p>
                </div>
              </details>
            </article>
          </div>
          <aside className="p-support-safety" aria-label="边界与紧急情况">
            <p>
              <strong>边界：</strong>两类成长支持都不替代医疗诊断、心理治疗、学校评估或儿童保护服务。
            </p>
            <p>
              如果遇到暴力、有人可能伤害自己或别人、健康上出现明显变化，或者你担心孩子的安全，请先停下原来的教育计划，及时联系 110 / 120 或当地正规医院的心理、精神卫生服务。
            </p>
            <p>
              真实支持的核心是人；AI 是工具，不替人做判断、行动或承担责任。涉及未成年人，需要监护人知情，
              也需要青少年本人愿意。
            </p>
          </aside>
        </div>
      </section>

      <section className="p-section p-jiaming" id="jiaming">
        <div className="shell">
          <div className="p-family">
            <div className="p-family-copy">
              <div className="p-family-title-row">
                <h2>家明｜家庭空间</h2>
                <span className="p-tag p-ai-tag">家明 · AI</span>
              </div>
              <p className="p-lede">
                家明是家庭空间里的 AI 助手，不是真人顾问，也不是月明本人。它有单独的入口，不属于上面的真人服务。
              </p>
              <p>
                如果你想先把家里的一件小事说清楚，可以跟家明聊聊。它陪你把来路、当前路和未来路分开看——也就是事情怎么走到今天、现在怎么看、下一步有哪些可能；它也会记错，家长可以直接纠正，怎么做由家里人自己决定。
              </p>
              <p className="p-note">
                家明不做诊断，不替代医疗或紧急救助。遇到紧急情况，请先联系 110 / 120 或当地正规医院的心理或精神卫生服务。
              </p>
              <div className="p-actions">
                <a
                  className="btn p-btn-primary"
                  href="https://ymai.love/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  打开家明｜家庭空间 <Arrow external />
                </a>
                <Link className="p-text-link" to="/ecosystem">
                  看我在建的全貌
                </Link>
              </div>
            </div>

            <figure className="p-demo" aria-labelledby="family-demo-title">
              <div className="p-demo-head">
                <span className="p-tag p-tag-on-dark">功能示意 · 非真实家庭记录</span>
                <span className="p-tag p-tag-on-dark">家明 · AI</span>
              </div>
              <figcaption id="family-demo-title" className="p-demo-caption">
                家明怎样理解一个家：来路、当前路、未来路，最后由家人做主。
              </figcaption>
              <div className="p-demo-flow">
                <div className="p-demo-node">
                  <span className="p-demo-step">01 · 来路</span>
                  <div className="p-demo-node-copy">
                    <strong>发生过什么</strong>
                    <span>把事情从头到尾理清楚。</span>
                  </div>
                </div>
                <DemoArrow />
                <div className="p-demo-node">
                  <span className="p-demo-step">02 · 当前路</span>
                  <div className="p-demo-node-copy">
                    <strong>现在怎么看</strong>
                    <span>分清哪些已经知道、哪些还不知道、哪些只是推测。</span>
                  </div>
                </div>
                <DemoArrow />
                <div className="p-demo-node">
                  <span className="p-demo-step">03 · 未来路</span>
                  <div className="p-demo-node-copy">
                    <strong>下一步有哪些可能</strong>
                    <span>把可能的方向摆出来，不替家里做决定。</span>
                  </div>
                </div>
                <DemoArrow />
                <div className="p-demo-node p-demo-node-accent">
                  <span className="p-demo-step">04 · 由家人做主</span>
                  <div className="p-demo-node-copy">
                    <strong>家长可以纠正</strong>
                    <span>它说错了可以直接改；做不做、什么时候做，由家里人定。</span>
                  </div>
                </div>
              </div>
              <p className="p-demo-foot">
                这只是一张示意图，不是软件截图，也不是真实的家庭记录；图里没有可以点的对话框。
              </p>
            </figure>
          </div>

          <div className="p-building">
            <div className="p-section-head">
              <h2>我还在建的东西。</h2>
              <p className="p-lede">一个家庭空间，一个事业入口，还有我自己的空间。</p>
            </div>
            <div className="p-building-grid">
              <div className="p-building-film">
                <FilmPlayer film={FILMS.career} variant="horizontal" />
              </div>
              <ul className="p-building-links">
                <li>
                  <h3>MingOS</h3>
                  <p>用「我与自己 / 我与家庭 / 我与世界」三种关系，解释三个入口为什么存在。</p>
                  <a className="p-text-link" href="https://mingos.cn/" target="_blank" rel="noopener noreferrer">
                    为什么做 MingOS <Arrow external />
                  </a>
                </li>
                <li>
                  <h3>Self Space · 自我空间</h3>
                  <p>说出来、留下、回来：可以说话，关掉窗口不会丢，以后还能回来。</p>
                  <a className="p-text-link" href="https://ymai.me/gui/" target="_blank" rel="noopener noreferrer">
                    打开 ymai.me/gui <Arrow external />
                  </a>
                </li>
                <li>
                  <h3>用 AI 做件事 · ymai.fun</h3>
                  <p>按「你想做什么事」选入口，零基础也能上手；每个入口先用什么工具、第一步做什么、有什么限制，都写清楚。</p>
                  <a className="p-text-link" href="https://ymai.fun" target="_blank" rel="noopener noreferrer">
                    打开 ymai.fun <Arrow external />
                  </a>
                </li>
                <li>
                  <h3>三个空间</h3>
                  <p>各自独立，没有统一登录，也不共享数据或记忆。</p>
                  <Link className="p-text-link" to="/spaces">
                    看三个空间的边界 <Arrow />
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="p-section p-contact" id="contact">
        <div className="shell">
          <div className="p-contact-head">
            <h2>先说一句就好。</h2>
            <p className="p-lede">不用准备好所有答案，带上你现在最想解决的那件事。</p>
          </div>
          <div className="p-contact-grid">
            <article className="p-contact-card">
              <h3>家长与家庭</h3>
              <p>可以先说最近一次让你不知道怎么接话的场景。如果是青少年成长支持，也请让监护人一起了解。</p>
              <p className="p-note">第一次联络，不用孩子真名、学校、截图和病历。</p>
              <div className="p-actions">
                <a className="btn p-btn-primary" href={MAILTO}>
                  联系月明本人
                </a>
                <CopyEmail email={CONTACT.email} />
              </div>
            </article>
            <article className="p-contact-card">
              <h3>合作与交流</h3>
              <p>
                你可以带一段去掉个人信息的家长提问来，我们一起看哪些是事实、哪些是猜测，再试着写一版老师能直接用的回复。
              </p>
              <p className="p-note">也欢迎其他教育、家庭和技术方向的合作。</p>
              <div className="p-actions">
                <Link className="btn p-btn-ghost" to="/cooperation">
                  看合作方式 <Arrow />
                </Link>
              </div>
            </article>
          </div>
          <figure className="p-flower">
            <blockquote>
              我希望一个孩子长大以后，懂得一朵花的生长规律，也知道它的价值。走在路边，依然愿意停下来。
              仅仅因为，她觉得它好看。
            </blockquote>
          </figure>
        </div>
      </section>
    </div>
  );
}
