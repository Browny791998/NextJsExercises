import { LoginForm } from "@/ui/login-form";

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <h1 className="mb-6 text-2xl font-semibold">Log in</h1>
      <LoginForm />
    </div>
  );
}
