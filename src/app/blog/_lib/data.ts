export type Post = {
  slug: string;
  title: string;
  excerpt: string;
};

export const posts: Post[] = [
  {
    slug: "my-first-post",
    title: "My First Post",
    excerpt: "An introduction to this blog and how it was built.",
  },
  {
    slug: "dynamic-routes-in-nextjs",
    title: "Dynamic Routes in Next.js",
    excerpt: "How [slug], [...slug], and [[...slug]] work in the App Router.",
  },
  {
    slug: "route-groups-explained",
    title: "Route Groups Explained",
    excerpt: "Organise code with (group) folders without changing your URLs.",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
