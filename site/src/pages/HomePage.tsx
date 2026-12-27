import { useState } from "react";
import { Arrow } from "@/components/Chrome";
import { FilmPlayer } from "@/components/FilmPlayer";
import { Link } from "@/site/router";
import { CONTACT, FILMS } from "@/site/content";

const MAILTO = `mailto:${CONTACT.email}`;
const GROWTH_MAILTO = `${MAILTO}?subject=${encodeURIComponent("咨询青少年私人成长顾问")}`;

const PROJECTS = [
  {
    label: "画故事书",
    question: "「我想画一本书送给朋友。小狗到了月亮上，下一页画什么呢？」",
    tryTogether: "我会请她把画摆在桌上，挑一张最想让朋友看到的，先讲给我听。她也可以请 AI 当一次读者，问一个没读懂的地方。故事怎么往下走，由她决定。",
    notice: "她卡在画不出来，还是没想好怎么讲？下一次，她希望你陪她画，还是只做第一个读者？",
  },
  {
    label: "做小游戏",
    question: "「我想做个游戏，让我爸也玩得懂。」",
    tryTogether: "先用纸和笔玩一局。她定规则，我来试玩，遇到不懂的地方就停下来。规则能玩通了，再试着用 AI 做成一个能点开的小样，让爸爸试试。",
    notice: "爸爸第一次没玩懂时，她是怎么发现问题的？哪条规则是她听完反馈后自己改的？",
  },
  {
    label: "探索生活",
    question: "「同一条街上，为什么总是这家店排队？」",
    tryTogether: "我会问她，你觉得可能是什么原因？我们挑一个能亲自验证的猜想，和家人一起在不同时间去看看，记下排队人数，再对照最初的想法。",
    notice: "哪些发现让她改了主意？哪些问题还没有答案？下次出门，她想自己再去看看什么？",
  },
];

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

function GrowthSection() {
  const [selected, setSelected] = useState(0);
  const project = PROJECTS[selected];

  return (
    <section className="p-section p-growth" id="growth" aria-labelledby="growth-title">
      <div className="shell p-growth-grid">
        <div className="p-growth-intro">
          <p className="p-kicker">一对一家庭定制 · 兴趣探索与 AI 创作</p>
          <h2 id="growth-title">青少年私人成长顾问</h2>
          <p className="p-lede">
            孩子有件很想做的事，却不知道从哪儿开始。我会陪她从一个小项目试起，再和你一起看，哪些事她已经能独立做了。
          </p>
          <details className="p-dialog-details">
            <summary>第一次怎么开始？家长会收到什么？</summary>
            <div className="p-dialog-body">
              <p>先和你聊聊孩子最近主动投入的一件事，再听听她愿不愿意参加。我们一起商量目标、见面方式和频次，开始前说清费用。</p>
              <p>每个阶段，我会按事先和孩子约好的分享范围，给你一份简短记录，写清她自己做了什么、在哪儿需要帮助，以及家里可以试的一件事。</p>
              <p>孩子可以换方向，也可以停下来。这里不做学科补习、心理治疗或升学承诺。</p>
            </div>
          </details>
        </div>
        <div className="p-growth-sample">
          <p className="p-kicker">陪伴示例</p>
          <div className="p-project-choices" role="group" aria-label="选择陪伴示例">
            {PROJECTS.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="p-project-story" aria-live="polite" aria-atomic="true">
            <p className="p-project-quote">{project.question}</p>
            <p>{project.tryTogether}</p>
            <h3>和父母一起回看</h3>
            <p>{project.notice}</p>
          </div>
        </div>
        <div className="p-growth-contact">
          <div className="p-actions">
            <a className="btn p-btn-primary" href={GROWTH_MAILTO}>发邮件咨询成长顾问 <Arrow /></a>
            <CopyEmail email={CONTACT.email} />
          </div>
          <p className="p-note">写几句孩子最近着迷的事就好，无需提供姓名、学校或照片。</p>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="p-home">
      <section className="p-hero" id="story">
        <div className="shell p-hero-grid">
          <div className="p-hero-copy">
            <p className="p-kicker">西安 · 家庭教育指导老师</p>
            <h1 className="p-hero-title">你好，我是月明。</h1>
            <p className="p-lede p-hero-lede" id="origin">
              我也是一位爸爸。2016 年，我开始教孩子怎么学习。后来走进一个个家庭，陪父母和孩子一起想办法。
            </p>
            <p className="p-lede p-hero-questions">
              这些年，我常常想，孩子遇到难处时，我们什么时候该伸手，什么时候该等一等？
            </p>
            <div className="p-actions">
              <Link id="method" className="btn p-btn-primary" to="/expert-and-research">
                思想、专业与研究 <Arrow />
              </Link>
              <a className="btn p-btn-ghost" href="#growth">
                青少年成长顾问
              </a>
            </div>
          </div>
          <div className="p-hero-film">
            <FilmPlayer film={FILMS.career} variant="horizontal" eager />
          </div>
        </div>
      </section>

      <GrowthSection />

      <section className="p-section p-jiaming" id="jiaming">
        <div className="shell p-jiaming-grid">
          <div className="p-jiaming-intro">
            <p className="p-kicker">家明 · Family Space</p>
            <h2>孩子成长路上，家明一直帮你看清下一步。</h2>
          </div>
          <div className="p-jiaming-film">
            <FilmPlayer film={FILMS.family} variant="vertical" />
          </div>
          <div className="p-jiaming-copy">
            <p className="p-lede">
              如果你想先把家里的一件小事说清楚，可以跟家明聊聊。过几天有了新变化，也可以带回来，
              看看原来的理解还合不合适。
            </p>
            <div className="p-actions">
              <a
                className="btn p-btn-primary"
                href="https://ymai.love/"
                target="_blank"
                rel="noreferrer"
              >
                去和家明聊聊 <Arrow />
              </a>
              <a className="p-text-link" href="#contact">想和月明本人谈谈</a>
            </div>
          </div>
        </div>
      </section>

      <section className="p-section p-contact" id="contact">
        <div className="shell">
          <div className="p-contact-head">
            <p className="p-kicker">联系我</p>
            <h2>和我聊聊</h2>
          </div>
          <div className="p-contact-grid">
            <article className="p-contact-card">
              <p className="p-kicker">我是家长</p>
              <p>可以先说最近一次让你不知道怎么接话的场景。</p>
              <p className="p-note">第一次联络，不用孩子真名、学校、截图和病历。</p>
              <div className="p-actions">
                <a className="btn p-btn-primary" href={MAILTO}>
                  联系月明本人
                </a>
                <CopyEmail email={CONTACT.email} />
              </div>
            </article>
            <article className="p-contact-card">
              <p className="p-kicker">我想合作</p>
              <p>欢迎聊聊家庭教育、专业研究和 AI 产品。</p>
              <p className="p-note">可以从一件想一起做的事说起。</p>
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
