"use client";
import Image from "next/image";
import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { Video } from "@/lib/content";

const TAB_KEYS = ["cut", "vlog"] as const;
type TabKey = (typeof TAB_KEYS)[number];

// WAI-ARIA tabs pattern: roving tabindex, Left/Right (wrapping) + Home/End,
// automatic activation on focus. Every panel is rendered (inactive ones `hidden`)
// so all video titles are in the server HTML for search and AI crawlers.
export default function VideoTabs({ videos, cutsLabel, vlogsLabel }: {
  videos: readonly Video[]; cutsLabel: string; vlogsLabel: string;
}) {
  const TABS = [{ key: TAB_KEYS[0], label: cutsLabel }, { key: TAB_KEYS[1], label: vlogsLabel }];
  const [tab, setTab] = useState<TabKey>("cut");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const tabId = (k: TabKey) => `${uid}-tab-${k}`;
  const panelId = (k: TabKey) => `${uid}-panel-${k}`;

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.findIndex((t) => t.key === tab);
    const last = TABS.length - 1;
    const next =
      e.key === "ArrowRight" ? (i === last ? 0 : i + 1)
      : e.key === "ArrowLeft" ? (i === 0 ? last : i - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setTab(TABS[next].key);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Video type" className="tabs" onKeyDown={onKeyDown}
        // --i / --n drive the sliding pill behind the selected tab (.tabs::before).
        style={{ "--i": TABS.findIndex((t) => t.key === tab), "--n": TABS.length } as CSSProperties}>
        {TABS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { tabRefs.current[i] = el; }}
            id={tabId(t.key)}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            aria-controls={panelId(t.key)}
            tabIndex={tab === t.key ? 0 : -1}
            className="tab"
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      {TABS.map((t) => {
        const list = videos.filter((v) => v.category === t.key);
        return (
          <div key={t.key} role="tabpanel" id={panelId(t.key)} aria-labelledby={tabId(t.key)}
            className="videos" hidden={tab !== t.key}
            // Focusable only when empty, so keyboard users still reach the panel.
            tabIndex={list.length ? undefined : 0}>
            {list.map((v) => (
              <a key={v.id} className="video" href={`https://youtu.be/${v.id}`} target="_blank" rel="noopener noreferrer">
                <span className="video__thumb">
                  <Image src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" fill
                    sizes="(max-width: 40rem) 100vw, (max-width: 72rem) 50vw, 24rem" />
                </span>
                <span className="video__title">{v.title}<span className="sr-only"> (opens in a new tab)</span></span>
              </a>
            ))}
          </div>
        );
      })}
    </div>
  );
}
