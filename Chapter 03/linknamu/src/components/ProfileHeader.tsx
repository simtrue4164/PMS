import Image from "next/image";
import type { Profile } from "@/data/profile";

type ProfileHeaderProps = Pick<Profile, "name" | "bio" | "photo">;

export function ProfileHeader({ name, bio, photo }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={photo}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        priority
        className="size-32 rounded-full border-2 border-bark bg-paper object-cover"
      />
      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">
        {name}
      </h1>
      <p className="mt-2 text-lg text-leaf">{bio}</p>
    </header>
  );
}
