import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";

// 더미 데이터입니다. 실제 이름, 소개, 사진, 링크 주소로 바꿔 주세요.
const profile = {
  name: "심진용",
  bio: "개발꿈나무",
  photo: "/profile.svg",
};

const links = [
  { id: "github", title: "깃허브", url: "https://github.com/" },
  { id: "blog", title: "블로그", url: "https://example.com/blog" },
  { id: "instagram", title: "인스타그램", url: "https://www.instagram.com/" },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-md px-6 py-12 sm:py-20">
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        photo={profile.photo}
      />
      <ul className="mt-10 flex flex-col gap-6">
        {links.map(function renderLink(link) {
          return (
            <li key={link.id}>
              <LinkCard title={link.title} url={link.url} />
            </li>
          );
        })}
      </ul>
    </main>
  );
}
