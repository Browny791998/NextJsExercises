export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
};

const posts: Post[] = [
  {
    slug: "hello-metadata",
    title: "Hello, Metadata API",
    excerpt: "A tour of static and dynamic metadata in the App Router.",
    publishedAt: "2026-07-01",
  },
  {
    slug: "static-og-images",
    title: "Generating Static Open Graph Images",
    excerpt: "How file-based conventions produce per-route social cards.",
    publishedAt: "2026-07-10",
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getAllPosts(): Post[] {
  return posts;
}
