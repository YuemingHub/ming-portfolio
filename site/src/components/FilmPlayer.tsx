import { useState, type SyntheticEvent } from "react";
import { assetUrl } from "@/site/base";
import { CONTACT, type Film } from "@/site/content";

const CONTACT_MAILTO = `mailto:${CONTACT.email}`;

type PlayerState = "cover" | "ready" | "error";

function pauseOtherFilms(current: HTMLVideoElement) {
  document.querySelectorAll<HTMLVideoElement>("video").forEach((video) => {
    if (video !== current && !video.paused) video.pause();
  });
}

function FilmNotes({ film }: { film: Film }) {
  return (
    <details className="p-film-summary">
      <summary>片子讲什么</summary>
      <p>{film.summary}</p>
      <p className="p-note">字幕：{film.captions} 时长约 {film.durationLabel}。</p>
    </details>
  );
}

export function FilmPlayer({
  film,
  variant,
  eager = false,
}: {
  film: Film;
  variant: "horizontal" | "vertical";
  eager?: boolean;
}) {
  const [state, setState] = useState<PlayerState>("cover");

  function handleError(event: SyntheticEvent<HTMLVideoElement, Event>) {
    event.currentTarget.pause();
    setState("error");
  }

  return (
    <div className={`p-film-wrap p-film-${variant}`}>
      {state === "cover" && (
        <button
          type="button"
          className="p-film-cover"
          aria-label={`播放《${film.title}》，${film.durationLabel}`}
          onClick={() => setState("ready")}
        >
          <img
            src={assetUrl(film.poster)}
            alt={film.posterAlt}
            width={film.width}
            height={film.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
          <span className="p-film-play" aria-hidden="true">▶</span>
          <span className="p-film-meta">
            《{film.title}》
            <span className="p-film-duration">{film.role} · {film.durationLabel}</span>
          </span>
        </button>
      )}

      {state === "ready" && (
        <video
          className="p-video"
          controls
          autoPlay
          playsInline
          preload="metadata"
          poster={assetUrl(film.poster)}
          width={film.width}
          height={film.height}
          onPlay={(event) => pauseOtherFilms(event.currentTarget)}
          onError={handleError}
        >
          <source src={assetUrl(film.src)} type="video/mp4" />
          你的浏览器不支持视频播放。可以先看下面的文字摘要，或
          <a href={CONTACT_MAILTO}>联系月明</a>。
        </video>
      )}

      {state === "error" && (
        <div className="p-film-error" role="status">
          <p>片子这次没有加载出来。</p>
          <p className="p-note">可以先看下面的文字摘要，或者直接联系月明本人。</p>
          <div className="p-actions">
            <a className="btn p-btn-ghost" href={CONTACT_MAILTO}>联系月明本人</a>
            <a className="p-text-link" href="#contact">留下你的场景</a>
          </div>
        </div>
      )}

      <FilmNotes film={film} />
    </div>
  );
}
