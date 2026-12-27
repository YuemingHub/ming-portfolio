import { ArrowLink } from "@/components/Chrome";
import { useLocation } from "@/site/router";

const RESEARCH = [
  { id: "lrdf", name: "LRDF 生命恢复与发展体系", note: "研究中", project: "lrdf" },
  { id: "book", name: "《先看清，再伸手》家长读本", note: "书稿未出版", project: "book" },
  { id: "lab", name: "Family Reality Lab", note: "家庭观察", project: "reality-lab" },
  { id: "expert-os", name: "Yueming Expert OS", note: "同行辅助工具验证中", project: "expert-os" },
];

export function ExpertResearchPage() {
  const { hash } = useLocation();
  const showResearch = RESEARCH.some((item) => hash === `#${item.id}`);

  return (
    <div className="shell perspective">
      <header className="perspective-intro">
        <p className="perspective-byline">月明 · 家庭教育指导老师</p>
        <h1>思想、专业与研究</h1>
        <p className="perspective-quote">
          我们希望每一个生命都有机会以自己的方式度过属于自己的一生。
        </p>
      </header>

      <div className="perspective-topics" key={hash}>
        <details name="perspective">
          <summary>
            <span>我的思想</span>爱与规则，怎样放在一起？
          </summary>
          <div className="perspective-answer">
            <p>想象一个晚上，孩子还想玩一会儿，爸爸已经累了，明早一家人又都得早起。</p>
            <p>如果是我，我想先听听她为什么舍不得停，也告诉她我累了。我们可以一起商量几点收尾、没玩完的怎么办，明天再看这个约定合不合适。</p>
            <p>在我看来，爱让我们愿意听见彼此。规则让我们想一起过的日子，有了具体的样子。</p>
          </div>
        </details>
        <details name="perspective">
          <summary>
            <span>我的专业</span>我怎样陪一个家庭做决定？
          </summary>
          <div className="perspective-answer">
            <p>2016 年，我开始教孩子怎么学习。2021 年，我走进家庭教育一线。家访和长期陪伴让我养成一个习惯，先请家长讲讲当时发生的那几分钟。</p>
            <p>比如，孩子每天画画，要不要报班？我会先问，她最近一次拿着画来找你，说了什么？</p>
            <blockquote>「妈妈，你猜这只小狗为什么坐在月亮上？」</blockquote>
            <p>我会先听她讲完。也许她在给朋友编故事，也许她正为画不好小狗跑起来的样子发愁。听清她想做什么，再一起决定要不要请人教她。</p>
            <ArrowLink to="/#growth">看看一对一陪伴</ArrowLink>
          </div>
        </details>
        <details name="perspective" open={showResearch}>
          <summary>
            <span>我的研究</span>哪些问题还值得追下去？
          </summary>
          <div className="perspective-answer">
            <p>同样是孩子自己动笔，有时候她只是在配合大人，有时候她心里已经有了一个想完成的故事。我们怎么分辨？换个情境，原来的判断还站得住吗？</p>
            <p>我把这些问题带回家庭实践，也写进研究和书稿。下面可以分别查看进展和局限。</p>
            <ul className="reading-list">
              {RESEARCH.map((item) => (
                <li key={item.id} id={item.id}>
                  <ArrowLink to={`/evidence#project-${item.project}`}>
                    <span>{item.name}<small>{item.note}</small></span>
                  </ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </div>
  );
}
