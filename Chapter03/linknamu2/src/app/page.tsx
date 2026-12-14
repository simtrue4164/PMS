import { LinkCard } from "@/components/LinkCard";
import { ProfileHeader } from "@/components/ProfileHeader";

// 더미 데이터입니다. 실제 이름, 소개, 사진, 링크 주소로 바꿔 주세요.
const profile = {
  name: "심진용",
  bio: "개발꿈나무",
  photo: "/profile.svg",
};

const links = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/simtrue4164" },
  { id: "blog", title: "📝 블로그", url: "https://blog.naver.com/simtrue_" },
  { id: "instagram", title: "📷 인스타그램", url: "https://www.instagram.com/simtrue_/" },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-md px-7 py-16 sm:px-8 sm:py-24">
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        photo={profile.photo}
      />
      <ul className="mt-12 flex flex-col gap-6">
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
