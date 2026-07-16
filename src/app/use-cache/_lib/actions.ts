"use server";

import { revalidateTag } from "next/cache";

export async function invalidatePosts() {
  revalidateTag("posts");
}

export async function invalidateUser(id: number) {
  revalidateTag(`user-${id}`);
}

export async function invalidateAll() {
  revalidateTag("posts");
  revalidateTag("users");
  revalidateTag("latest-post");
}
