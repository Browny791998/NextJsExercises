export type Post = {
  id: string;
  title: string;
  content: string;
  author: string;
  date: string;
  category: string;
  bgColor: string;
};

export const posts: Post[] = [
  {
    id: "1",
    title: "Next.js 15 App Router Deep Dive",
    content: "Next.js App Router introduces parallel routes, intercepted routes, server actions, and partial prereconstruction. In this post, we explore how they work in real-world apps.",
    author: "Alice Johnson",
    date: "June 25, 2026",
    category: "Development",
    bgColor: "from-sky-500 to-indigo-600",
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS Transitions",
    content: "Transitions and micro-animations make a huge impact on user experience. Learn how to write smooth, premium transitions using only Tailwind utility classes.",
    author: "Bob Smith",
    date: "June 24, 2026",
    category: "Design",
    bgColor: "from-emerald-400 to-teal-600",
  },
  {
    id: "3",
    title: "Why Go is Perfect for Pipeline Patterns",
    content: "Go's channels and goroutines naturally fit the pipeline pattern. We discuss how to structure concurrent stages and handle errors safely across pipelines.",
    author: "Charlie Brown",
    date: "June 22, 2026",
    category: "Backend",
    bgColor: "from-purple-500 to-pink-600",
  },
];

export function getPost(id: string): Post | undefined {
  return posts.find((p) => p.id === id);
}
