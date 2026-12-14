import Image from "next/image";

type ProfileHeaderProps = {
  name: string;
  bio: string;
  photo: string;
};

export function ProfileHeader({ name, bio, photo }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={photo}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        priority
        className="size-40 rounded-full border-2 border-foreground object-cover"
      />
      <h1 className="mt-6 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-lg text-foreground/70">{bio}</p>
    </header>
  );
}
