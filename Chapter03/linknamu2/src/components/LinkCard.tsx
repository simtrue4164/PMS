type LinkCardProps = {
  title: string;
  url: string;
};

export function LinkCard({ title, url }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-2xl border-2 border-foreground px-6 py-4 text-center text-lg font-medium transition-colors hover:bg-foreground hover:text-background focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-foreground/50"
    >
      {title}
    </a>
  );
}
