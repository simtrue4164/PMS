export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  photo: string;
  links: LinkItem[];
};

// 샘플 데이터입니다. 실제 사진(public/ 아래)과 링크 주소로 바꿔 주세요.
export const profile: Profile = {
  name: "심진용",
  bio: "개발꿈나무",
  photo: "/profile.svg",
  links: [
    { id: "github", title: "GitHub", url: "https://github.com/" },
    { id: "blog", title: "블로그", url: "https://example.com/blog" },
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
  ],
};
