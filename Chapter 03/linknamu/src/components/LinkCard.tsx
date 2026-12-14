import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
  // 줄기 양쪽으로 번갈아 난 잎처럼 보이도록 카드 모양을 좌우로 뒤집는다.
  side: "left" | "right";
};

function getHostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}

export function LinkCard({ link, side }: LinkCardProps) {
  const leafShape =
    side === "left"
      ? "rounded-tl-[2rem] rounded-br-[2rem] rounded-tr-md rounded-bl-md"
      : "rounded-tr-[2rem] rounded-bl-[2rem] rounded-tl-md rounded-br-md";

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative block border-2 border-leaf bg-paper px-6 py-4 text-center transition-colors hover:bg-leaf focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-bud ${leafShape}`}
    >
      <span className="block text-lg font-medium group-hover:text-paper">
        {link.title}
      </span>
      <span className="mt-0.5 block text-sm text-bark group-hover:text-paper/80">
        {getHostname(link.url)}
      </span>
    </a>
  );
}
