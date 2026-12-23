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

export function HomePage() {
  return (
    <div className="p-home">
      <section className="p-hero" id="story">
        <div className="shell p-hero-grid">
          <div className="p-hero-copy">
            <p className="p-kicker">西安 · 家庭教育指导老师</p>
            <h1 className="p-hero-title">你好，我是月明。</h1>
            <p className="p-lede p-hero-lede">
              我也是一位爸爸。做家庭教育这些年，我常和家长一起，把家里刚刚发生的那几分钟重新走一遍。
            </p>
            <p className="p-lede p-hero-questions">
              孩子说了什么？我们听成了什么？接下来，能不能换一种回应？
            </p>
            <div className="p-actions">
              <a className="btn p-btn-primary" href="#method">
                看我怎么做 <Arrow />
              </a>
              <a className="btn p-btn-ghost" href="#contact">
                联系我
              </a>
            </div>
          </div>
          <div className="p-hero-film">
            <FilmPlayer film={FILMS.career} variant="horizontal" eager />
          </div>
        </div>
      </section>

      <section className="p-section p-method" id="method">
        <div className="shell p-method-grid">
          <div className="p-method-head">
            <p className="p-kicker">我怎么做 · 情境示例</p>
            <h2 className="p-method-title">孩子每天都在画画，要不要报班？</h2>
            <p className="p-note">
              情境示例 · 为说明工作方法而写。不是真实咨询，也不是家明的实测输出或产品运行界面。
            </p>
          </div>
          <div className="p-dialog">
            <p className="p-dialog-q">我想先问一句，他最近一次拿着画来找你，第一句话是什么？</p>
            <p className="p-dialog-quote">「妈妈，你猜这只小狗为什么坐在月亮上？」</p>
            <details className="p-dialog-details">
              <summary>我会怎么接这句话</summary>
              <div className="p-dialog-body">
                <p>我会先把报名的事放一放，问他，「它是怎么上去的呀？」</p>
                <p>
                  我们知道他画了画，还想和我们说点什么。他想学画，还是想讲故事，这一句话还看不出来。
                </p>
                <p>
                  后来如果他说「我总画不好小狗跑起来的样子」，我会再问，「想自己再试试，还是一起找个人教教你？」
                </p>
              </div>
            </details>
            <p className="p-dialog-close">
              同样是画画，孩子后来告诉我们的事，会改变我下一步怎么帮他。
            </p>
            <p className="p-dialog-side">
              听清楚，不等于不报班；报不报，等他把想说的说完，再一起决定。
            </p>
          </div>
        </div>
      </section>

      <section className="p-section p-origin" id="origin">
        <div className="shell p-origin-grid">
          <div className="p-origin-head">
            <p className="p-kicker">来路</p>
            <h2>先是在一线，后来才做家明。</h2>
          </div>
          <div className="p-origin-copy">
            <p className="p-lede">
              2016 年，我开始教孩子怎么学习。2021 年，我进入家庭教育一线。做家访、陪家长处理一次次具体的难题，
              我越来越关心，课上学到的东西，回到家里的那个晚上，还用得上吗？
            </p>
            <p className="p-lede p-origin-next">
              <span className="p-tag">接着上面的例子</span>
              后来我做家明，也因为一次谈话结束后，家里的日子还在继续。比如，上周我们在聊要不要报班，
              这周才知道，他在给好朋友画一本故事书。要是只留下第一次的判断，我们就可能错过后来的他。
            </p>
            <div className="p-research">
              <p>我把这些问题写进了《先看清，再伸手》。</p>
              <p className="p-note">书稿未出版 · LRDF 研究中</p>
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
            <h2>最后，怎么找到我。</h2>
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
              <p>
                带来一段去掉个人信息的家长提问，我们可以一起看，哪些是事实，哪些是猜测，
                再试写一版老师能用的回复。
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
              仅仅因为，他觉得它好看。
            </blockquote>
            <figcaption>月明讲过的花 · 改写稿</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
