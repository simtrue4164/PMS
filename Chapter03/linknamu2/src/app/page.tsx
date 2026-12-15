import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { links } from "@/data/links";

// 이름, 소개, 사진은 아직 더미입니다. 링크 목록은 src/data/links.ts에 있습니다.
const profile = {
  name: "심토끼",
  bio: "개발꿈나무",
  photo: "/profile.svg",
};

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-md px-7 py-16 sm:px-8 sm:py-24">
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        photo={profile.photo}
      />
      <LinkList links={links} />
    </main>
  );
}
