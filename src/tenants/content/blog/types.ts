export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  directoryLink: "/creators" | "/cities" | "/free" | "/best" | "/new";
  cities?: string[];
  weekly?: {
    publishedAt: string;
    date: string;
    heading: string;
    profiles: {
      slug: string;
      name: string;
      handle: string;
      likes: string | null;
    }[];
  };
  sections: { heading: string; paragraphs: string[] }[];
};

export type Blog = {
  title: string;
  description: string;
  posts: BlogPost[];
};
