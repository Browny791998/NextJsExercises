"use client";

import { use, useState, Suspense } from "react";
import type { Post, Comment } from "../_lib/api";
import { fetchComments } from "../_lib/api";

type Props = {
  postsPromise: Promise<Post[]>;
};

// Renders comments for an expanded post — its own use(commentsPromise) call.
// A new promise is created only when a post is expanded, avoiding eager loading.
function CommentList({ commentsPromise }: { commentsPromise: Promise<Comment[]> }) {
  const comments = use(commentsPromise);

  return (
    <ul className="mt-3 space-y-2 border-t border-zinc-100 pt-3 dark:border-zinc-800">
      {comments.slice(0, 3).map((c) => (
        <li key={c.id} className="text-xs text-zinc-500 dark:text-zinc-400">
          <span className="font-medium text-zinc-700 dark:text-zinc-300">
            {c.email}:
          </span>{" "}
          {c.body.slice(0, 80)}…
        </li>
      ))}
    </ul>
  );
}

function PostItem({ post }: { post: Post }) {
  const [commentsPromise, setCommentsPromise] = useState<Promise<Comment[]> | null>(
    null,
  );

  function expand() {
    // Create the promise on demand — passed immediately into use()
    if (!commentsPromise) setCommentsPromise(fetchComments(post.id));
  }

  return (
    <li className="rounded-lg border border-zinc-200 p-4 dark:border-zinc-800">
      <p className="mb-1 text-xs text-zinc-400">Post #{post.id}</p>
      <h3 className="text-sm font-semibold capitalize text-zinc-900 dark:text-zinc-50">
        {post.title}
      </h3>
      <p className="mt-1 line-clamp-2 text-xs text-zinc-500 dark:text-zinc-400">
        {post.body}
      </p>

      {!commentsPromise ? (
        <button
          onClick={expand}
          className="mt-3 text-xs font-medium text-zinc-500 underline hover:text-zinc-900 dark:hover:text-zinc-50"
        >
          Show comments
        </button>
      ) : (
        <Suspense
          fallback={
            <p className="mt-3 text-xs text-zinc-400 animate-pulse">
              Loading comments…
            </p>
          }
        >
          <CommentList commentsPromise={commentsPromise} />
        </Suspense>
      )}
    </li>
  );
}

export default function PostList({ postsPromise }: Props) {
  const posts = use(postsPromise);

  return (
    <ul className="space-y-3">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </ul>
  );
}
