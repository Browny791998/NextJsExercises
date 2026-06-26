import Link from "next/link";
import { posts } from "./_lib/posts";

export default function FeedPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
        Article Feed
      </h1>
      <p className="mb-8 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
        This demo shows <strong>Route Interception</strong> at a different location (sibling route). 
        Clicking a post will use a <strong>client-side navigation</strong> to <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded">/posts/[id]</code> 
        which is intercepted by <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded">feed/@modal/(..)posts/[id]</code>, showing it in a modal. 
        Hard-reloading or opening the link in a new tab will render the standard full-page view at <code className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded">/posts/[id]</code>.
      </p>

      <div className="space-y-6">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/posts/${post.id}`}
            className="group block overflow-hidden rounded-2xl border border-zinc-100 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-zinc-200 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
          >
            <div className="flex flex-col sm:flex-row">
              {/* Left visual accent */}
              <div className={`h-2 sm:h-auto sm:w-3 bg-gradient-to-b ${post.bgColor}`} />
              
              <div className="p-6 flex-1">
                <div className="mb-2 flex items-center justify-between">
                  <span className="inline-block rounded-full bg-zinc-100 dark:bg-zinc-800 px-2.5 py-0.5 text-xs font-semibold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                    {post.category}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">
                    {post.date}
                  </span>
                </div>
                
                <h2 className="mb-2 text-xl font-bold text-zinc-800 dark:text-zinc-100 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                  {post.title}
                </h2>
                
                <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2">
                  {post.content}
                </p>

                <div className="mt-4 flex items-center text-xs font-semibold text-zinc-700 dark:text-zinc-300 group-hover:underline">
                  Read article →
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
