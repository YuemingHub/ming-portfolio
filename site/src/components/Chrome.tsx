import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "@/site/router";
import { NAV_ITEMS, PRIMARY_NAV } from "@/site/nav";
import { CONTACT, SITE, STATUS_META } from "@/site/content";
import { assetUrl } from "@/site/base";
import type { Status } from "@/site/types";

export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="13.2" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <path d="M16 2.8v26.4M2.8 16c7.4-2.4 19-2.4 26.4 0" fill="none" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="16" cy="16" r="3.4" fill="currentColor" />
    </svg>
  );
}

export function SiteHeader() {
  const { path, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [path, hash]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const drawer = drawerRef.current;
    const firstLink = drawer?.querySelector<HTMLElement>("a[href]");
    firstLink?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = [
        toggleRef.current,
        ...(drawer ? [...drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")] : []),
      ].filter((el): el is HTMLElement => Boolean(el));
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (event.shiftKey && (active === first || !active || !focusables.includes(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1181px)");
    const handleChange = () => {
      if (desktop.matches) setOpen(false);
    };
    handleChange();
    desktop.addEventListener("change", handleChange);
    return () => desktop.removeEventListener("change", handleChange);
  }, []);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link to="/" className="brand" aria-label="月明 · 家庭教育指导老师">
          <Mark />
          <span className="brand-type">
            <b>月明</b>
            <small>家庭教育指导老师</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="主导航">
          {PRIMARY_NAV.map((item) => {
            const current = `${path}${hash}` === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={current ? "nav-link is-active" : "nav-link"}
                aria-current={current ? "location" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            ref={toggleRef}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-label">{open ? "合上" : "目录"}</span>
            <span className={open ? "menu-glyph is-open" : "menu-glyph"} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id={menuId} ref={drawerRef} className={open ? "mobile-nav is-open" : "mobile-nav"} hidden={!open}>
        <nav aria-label="移动端主导航">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={path === item.path ? "mobile-nav-link is-active" : "mobile-nav-link"}
            >
              <span>{item.label}</span>
              <span className="mobile-nav-en">{item.en}</span>
            </Link>
          ))}
          <Link to="/cooperation" className="mobile-nav-link mobile-nav-cta">
            <span>联系与合作</span>
            <span className="mobile-nav-en">COOPERATION</span>
          </Link>
          <a href={SITE.selfSpace} className="mobile-nav-link">
            <span>自我空间</span>
            <span className="mobile-nav-en">SELF SPACE ↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Mark />
          <p className="footer-title">月明</p>
          <p className="footer-line">西安 · 家庭教育指导老师 · 从真实家庭出发。</p>
        </div>
        <nav className="footer-nav" aria-label="页脚导航">
          <Link to="/expert-and-research">我的研究与书稿</Link>
          <Link to="/evidence">项目与进展</Link>
          <Link to="/ecosystem">一张图看全</Link>
          <Link to="/cooperation">联系与合作</Link>
          <Link to="/#jiaming">家明</Link>
          <Link to="/#contact">联系我</Link>
        </nav>
        <div className="footer-meta">
          <p>
            这里是我的个人主页。三个空间各自独立，没有统一登录，也不共享数据或记忆。
          </p>
          <p>
            本站不放统计或追踪工具，也不用外部字体；你在页面上填写的内容只留在你自己的设备里，不会被收集或上传。
          </p>
          <p className="footer-links">
            <a href={SITE.canonical}>个人主页 ymai.me</a>
            <a href={SITE.selfSpace}>自我空间 ymai.me/gui</a>
            <a href="https://ymai.fun">用 AI 做件事 ymai.fun</a>
            <a href="https://mingos.cn/">为什么做 MingOS</a>
            <a href={SITE.legacy}>旧入口 ymai.fun/ming</a>
            <a href={`mailto:${CONTACT.email}`}>邮箱 {CONTACT.email}</a>
          </p>
          <p className="footer-icp">
            <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
              陕ICP备2026014869号-2
            </a>
          </p>
          <p className="footer-small">© 2026 月明 · 个人主页</p>
          <p className="footer-small">文字和图表为原创。欢迎注明出处后引用；用于商业或改编，请先和我联系并取得书面同意。</p>
        </div>
      </div>
    </footer>
  );
}

export function StatusPill({ status, compact = false }: { status: Status; compact?: boolean }) {
  const meta = STATUS_META[status];
  return (
    <span className={`status status-${meta.tone}${compact ? " is-compact" : ""}`} title={meta.description}>
      <i aria-hidden="true" />
      <span className="status-zh">{meta.zh}</span>
      <span className="sr-only status-en">{meta.label}</span>
    </span>
  );
}

export function Arrow({ external = false }: { external?: boolean }) {
  return <span className="arrow" aria-hidden="true">{external ? "↗" : "→"}</span>;
}

export function ArrowLink({
  to,
  children,
  external = false,
  className = "",
}: {
  to: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  if (external) {
    return (
      <a className={`text-link ${className}`} href={to} target="_blank" rel="noreferrer">
        {children}
        <Arrow external />
      </a>
    );
  }
  return (
    <Link to={to} className={`text-link ${className}`}>
      {children}
      <Arrow />
    </Link>
  );
}

export function PageHeader({
  kicker,
  title,
  lede,
  meta,
}: {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  meta?: string[];
}) {
  return (
    <header className="page-header shell">
      <p className="kicker">{kicker}</p>
      <h1 className="page-title">{title}</h1>
      {lede && <p className="page-lede">{lede}</p>}
      {meta && (
        <div className="page-meta">
          {meta.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      )}
    </header>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  lede,
  id,
}: {
  index?: string;
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
}) {
  return (
    <div className="section-heading" id={id}>
      {(index || kicker) && (
        <p className="section-kicker">
          {index && <span className="section-index">{index}</span>}
          {kicker}
        </p>
      )}
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  );
}

export function BrowserFrame({
  src,
  alt,
  url,
  caption,
}: {
  src: string;
  alt: string;
  url: string;
  caption?: string;
}) {
  return (
    <figure className="browser-frame">
      <div className="browser-chrome" aria-hidden="true">
        <span className="browser-dots"><i /><i /><i /></span>
        <span className="browser-url">{url}</span>
      </div>
      <div className="browser-viewport">
        <img src={assetUrl(src)} alt={alt} loading="lazy" decoding="async" />
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
