type LinkCardProps = {
  title: string;
  url: string;
  count: number;
  onClick: () => void;
};

export function LinkCard({ title, url, count, onClick }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative block rounded-3xl border border-white/70 bg-white/40 px-16 py-5 text-center text-[1.0625rem] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_10px_30px_-14px_rgba(122,72,48,0.35)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/60 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      {title}
      <span className="absolute top-1/2 right-5 -translate-y-1/2 text-xs font-medium text-ink-soft tabular-nums">
        <span className="sr-only">클릭 수 </span>
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
