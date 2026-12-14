import { LinkList } from "@/components/LinkList";
import { ProfileHeader } from "@/components/ProfileHeader";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-md px-5 py-12 sm:py-20">
      <ProfileHeader
        name={profile.name}
        bio={profile.bio}
        photo={profile.photo}
      />
      <LinkList links={profile.links} />
    </main>
  );
}
