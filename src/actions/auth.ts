"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { createSession, deleteSession } from "@/lib/session";
import { SignupFormSchema, LoginFormSchema, type FormState } from "@/lib/definitions";

export async function signup(state: FormState, formData: FormData) {
  // 1. Validate form fields
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { name, email, password } = validatedFields.data;

  const existing = await db.query.users.findMany({
    where: eq(users.email, email),
    columns: { id: true },
  });
  if (existing.length > 0) {
    return { message: "An account with that email already exists." };
  }

  // 2. Hash the password before storing it
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3. Insert the user into the database
  const data = await db
    .insert(users)
    .values({ name, email, password: hashedPassword })
    .returning({ id: users.id });

  const user = data[0];
  if (!user) {
    return { message: "An error occurred while creating your account." };
  }

  // 4. Create user session
  await createSession(user.id);
  // 5. Redirect user
  redirect("/dashboard");
}

export async function login(state: FormState, formData: FormData) {
  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { email, password } = validatedFields.data;

  const data = await db.query.users.findMany({
    where: eq(users.email, email),
    columns: { id: true, password: true },
  });
  const user = data[0];

  // Same generic error whether the email doesn't exist or the password is
  // wrong, to avoid leaking which emails are registered.
  const passwordsMatch = user
    ? await bcrypt.compare(password, user.password)
    : false;

  if (!user || !passwordsMatch) {
    return { message: "Invalid email or password." };
  }

  await createSession(user.id);
  redirect("/dashboard");
}

export async function logout() {
  await deleteSession();
  redirect("/login");
}
