import type { Evidence, EvidenceKind } from "@/content/schema";
import type { IconName } from "@/content/schema";
import { ExternalIcon, Icon, PlaybackIcon } from "@/lib/icons";
import { formatIsoDate } from "@/lib/dates";
import styles from "./EvidenceCard.module.css";

export type EvidenceLabels = {
  kindLabels: Record<EvidenceKind, string>;
  capturedLabel: string;
  verifyLabel: string;
};

type EvidenceCardProps = {
  item: Evidence;
  labels: EvidenceLabels;
  /** "deck": a compact face for the 3D deck, the title opening the source. "full": everything, for reading. */
  variant?: "full" | "deck";
  /**
   * A deck card on the same page as this item's full card picks the full card's image size, so the
   * browser downloads each screenshot once rather than a small copy as well.
   */
  sharesImages?: boolean;
};

const KIND_ICON: Record<EvidenceKind, IconName> = {
  screenshot: "monitor",
  video: "video",
  code: "code",
  response: "terminal",
  article: "file-text",
  record: "scroll",
};

/** How many lines of code the deck shows before fading out; the full card shows them all. */
const DECK_CODE_LINES = 14;

/** One piece of evidence: the real artefact, what it shows, when it was captured, and where to check it. */
export function EvidenceCard({ item, labels, variant = "full", sharesImages = false }: EvidenceCardProps) {
  const deck = variant === "deck";
  const titleId = `evidence-${item.id}${deck ? "-deck" : ""}`;
  return (
    <article
      className={`${styles.card} ${deck ? styles.deck : styles.full}`}
      data-kind={item.kind}
      aria-labelledby={titleId}
      id={deck ? undefined : item.id}
    >
      {/* In a full card the artefact tilts up into view; data-reveal covers browsers without scroll-driven animation. */}
      <div className={styles.face} data-reveal={deck ? undefined : true}>
        <Face item={item} deck={deck} sizes={deck && !sharesImages ? DECK_SIZES : FULL_SIZES} />
      </div>
      <div className={styles.meta}>
        <p className={styles.kind}>
          <Icon name={KIND_ICON[item.kind]} size={14} />
          {labels.kindLabels[item.kind]}
          {item.kind === "article" ? (
            <span className={styles.kindDetail}>
              {" · "}
              <time dateTime={item.article.published}>{formatIsoDate(item.article.published)}</time>
            </span>
          ) : null}
        </p>
        <h3 id={titleId} className={styles.title}>
          {deck ? (
            <a href={item.source.href} className={styles.stretched}>
              {item.title}
            </a>
          ) : (
            item.title
          )}
        </h3>
        {deck ? null : (
          <>
            <p className={styles.caption}>{item.caption}</p>
            <p className={styles.footer}>
              {item.capturedOn ? (
                <span>
                  {labels.capturedLabel}{" "}
                  <time dateTime={item.capturedOn}>{formatIsoDate(item.capturedOn)}</time>
                </span>
              ) : null}
              <a href={item.source.href} className={styles.verify}>
                {labels.verifyLabel}
                <span className={styles.source}>{item.source.label}</span>
                <ExternalIcon />
              </a>
            </p>
          </>
        )}
      </div>
    </article>
  );
}

const FULL_SIZES = "(min-width: 74rem) 70rem, 100vw";
const DECK_SIZES = "22rem";

function Face({ item, deck, sizes }: { item: Evidence; deck: boolean; sizes: string }) {
  switch (item.kind) {
    case "screenshot": {
      const { src, alt, width, height, url } = item.image;
      return (
        <figure className={styles.browser}>
          <div className={styles.chrome} aria-hidden>
            <span className={styles.dots}>
              <span />
              <span />
              <span />
            </span>
            <span className={styles.address}>{url}</span>
          </div>
          <picture>
            <source type="image/avif" srcSet={`${src}-720.avif 720w, ${src}-1440.avif 1440w`} sizes={sizes} />
            <source type="image/webp" srcSet={`${src}-720.webp 720w, ${src}-1440.webp 1440w`} sizes={sizes} />
            <img
              src={`${src}-1440.jpg`}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              decoding="async"
              className={styles.shot}
            />
          </picture>
        </figure>
      );
    }
    case "video": {
      const { src, poster, captions, width, height, transcript } = item.video;
      // In the deck the whole card is a link, so it shows the poster rather than a player with controls.
      if (deck) {
        return (
          <div className={styles.still}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export; the poster is already sized */}
            <img src={poster} alt="" width={width} height={height} loading="lazy" decoding="async" className={styles.shot} />
            <span className={styles.play}>
              <PlaybackIcon playing={false} size={22} />
            </span>
          </div>
        );
      }
      return (
        <div className={styles.player}>
          <video
            className={styles.movie}
            controls
            preload="none"
            playsInline
            poster={poster}
            width={width}
            height={height}
            aria-label={item.title}
          >
            <source src={src} type="video/mp4" />
            <track kind="captions" src={captions} srcLang="en" label="English" default />
          </video>
          <details className={styles.transcript}>
            <summary>Transcript</summary>
            <p>{transcript}</p>
          </details>
        </div>
      );
    }
    case "code": {
      const { language, path, firstLine, commit, text } = item.code;
      const lines = text.split("\n");
      const shown = deck ? lines.slice(0, DECK_CODE_LINES) : lines;
      return (
        <figure className={styles.console}>
          <figcaption className={styles.bar}>
            <span className={styles.path}>{path}</span>
            <span className={styles.commit}>
              {language} · commit {commit}
            </span>
          </figcaption>
          <pre
            className={styles.listing}
            // Wide code scrolls sideways; it needs to be reachable by keyboard to do so.
            tabIndex={deck ? undefined : 0}
            style={{ counterReset: `line ${firstLine - 1}` }}
          >
            <code>
              {shown.map((line, index) => (
                <span key={index} className={styles.line}>
                  {line || " "}
                  {"\n"}
                </span>
              ))}
            </code>
          </pre>
        </figure>
      );
    }
    case "response": {
      const { request, status, body } = item.response;
      return (
        <figure className={styles.console}>
          <figcaption className={styles.bar}>
            <span className={styles.path}>{request}</span>
            <span className={styles.ok}>{status}</span>
          </figcaption>
          <pre className={styles.listing} tabIndex={deck ? undefined : 0}>
            <code>{body}</code>
          </pre>
        </figure>
      );
    }
    case "article": {
      const { platform, minutes } = item.article;
      return (
        <div className={styles.paper}>
          <p className={styles.masthead}>
            <span>{platform}</span>
            <span>{minutes} min read</span>
          </p>
          <p className={styles.headline} aria-hidden>
            {item.title}
          </p>
          <span className={styles.rules} aria-hidden>
            <span />
            <span />
            <span />
          </span>
        </div>
      );
    }
    case "record": {
      const { register, reference, facts } = item.record;
      return (
        <div className={styles.register}>
          <p className={styles.registerName}>{register}</p>
          <p className={styles.reference}>
            <span className={styles.referenceLabel}>Company number</span>
            <span className={styles.referenceValue}>{reference}</span>
          </p>
          <dl className={styles.facts}>
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt>{fact.term}</dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
    }
  }
}
