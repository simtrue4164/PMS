"use client";

import { useEffect, useState } from "react";
import { LinkCard } from "@/components/LinkCard";
import type { LinkItem } from "@/data/links";

type LinkListProps = {
  links: LinkItem[];
};

type ClickCounts = Record<string, number>;

type ClickCountsResponse = {
  counts: ClickCounts;
};

async function fetchClickCounts(signal: AbortSignal): Promise<ClickCounts> {
  const response = await fetch("/api/clicks", { signal, cache: "no-store" });
  if (!response.ok) {
    return {};
  }
  const body: ClickCountsResponse = await response.json();
  return body.counts;
}

function sendClick(id: string): void {
  // 새 탭이 열려도 요청이 끊기지 않도록 keepalive로 보낸다.
  fetch(`/api/clicks/${encodeURIComponent(id)}`, {
    method: "POST",
    keepalive: true,
  }).catch(function ignoreFailure() {
    // 집계에 실패해도 링크 이동은 막지 않는다.
  });
}

export function LinkList({ links }: LinkListProps) {
  // 서버에서 받아 온 값과, 받아 오기 전후로 이 화면에서 누른 횟수를 따로 센다.
  const [loadedCounts, setLoadedCounts] = useState<ClickCounts>({});
  const [localClicks, setLocalClicks] = useState<ClickCounts>({});

  useEffect(function loadClickCounts() {
    const controller = new AbortController();
    fetchClickCounts(controller.signal)
      .then(setLoadedCounts)
      .catch(function ignoreFailure() {
        // 불러오지 못하면 0회 표시를 그대로 둔다.
      });
    return function cancelLoad() {
      controller.abort();
    };
  }, []);

  function handleClick(id: string): void {
    setLocalClicks(function addOne(current) {
      return { ...current, [id]: (current[id] ?? 0) + 1 };
    });
    sendClick(id);
  }

  return (
    <ul className="mt-12 flex flex-col gap-6">
      {links.map(function renderLink(link) {
        const count = (loadedCounts[link.id] ?? 0) + (localClicks[link.id] ?? 0);
        return (
          <li key={link.id}>
            <LinkCard
              title={link.title}
              url={link.url}
              count={count}
              onClick={function onCardClick() {
                handleClick(link.id);
              }}
            />
          </li>
        );
      })}
    </ul>
  );
}
