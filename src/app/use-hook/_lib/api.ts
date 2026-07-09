const BASE = "https://jsonplaceholder.typicode.com";

export type Post = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  company: { name: string; catchPhrase: string };
  address: { city: string; street: string };
};

export type Comment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

// No await — callers receive a Promise they can pass into use()
export function fetchUser(id: number): Promise<User> {
  return fetch(`${BASE}/users/${id}`, { next: { revalidate: 60 } }).then(
    (r) => r.json(),
  );
}

export function fetchPosts(limit = 5): Promise<Post[]> {
  return fetch(`${BASE}/posts?_limit=${limit}`, {
    next: { revalidate: 60 },
  }).then((r) => r.json());
}

export function fetchComments(postId: number): Promise<Comment[]> {
  return fetch(`${BASE}/posts/${postId}/comments`, {
    next: { revalidate: 60 },
  }).then((r) => r.json());
}
