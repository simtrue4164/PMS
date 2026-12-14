import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  photo: string;
};

export function ProfileHeader({ name, bio, photo }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리와 두 겹 그림자로 사진이 배경에서 살짝 떠 보이게 한다. */}
      <div className="rounded-full bg-white/70 p-1.5 shadow-[0_2px_4px_rgba(122,72,48,0.10),0_18px_40px_-12px_rgba(122,72,48,0.35)] ring-1 ring-white/80">
        <Image
          src={photo}
          alt={`${name} 프로필 사진`}
          width={144}
          height={144}
          priority
          className="size-32 rounded-full object-cover shadow-[inset_0_0_0_1px_rgba(58,42,37,0.06)] sm:size-36"
        />
      </div>
      <h1 className="mt-7 text-[1.75rem] leading-tight font-bold tracking-tight">
        {name}
      </h1>
      <p className="mt-2 text-base text-ink-soft">{bio}</p>
    </header>
  );
}
