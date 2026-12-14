import type { LinkItem } from "@/data/profile";
import { LinkCard } from "./LinkCard";

type LinkListProps = {
  links: LinkItem[];
};

export function LinkList({ links }: LinkListProps) {
  if (links.length === 0) {
    return (
      <p className="mt-10 text-center text-bark">아직 등록된 링크가 없습니다.</p>
    );
  }

  return (
    // before: 카드 사이로 보이는 나무 줄기, after: 줄기 끝의 뿌리 마디
    <ul className="relative mt-2 flex flex-col gap-5 pt-10 pb-12 before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-bark after:absolute after:bottom-0 after:left-1/2 after:size-2.5 after:-translate-x-1/2 after:rounded-full after:bg-bark">
      {links.map(function renderLink(link, index) {
        return (
          <li key={link.id}>
            <LinkCard link={link} side={index % 2 === 0 ? "left" : "right"} />
          </li>
        );
      })}
    </ul>
  );
}
