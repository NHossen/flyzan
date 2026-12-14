import type { Metadata } from "next";
import { LoginForm } from "@/components/forms/LoginForm";

export const metadata: Metadata = { title: "Sign up", robots: { index: false, follow: true } };

export default function Page() {
  return (
    <main id="main" className="bg-gradient-to-b from-[#e6f4fe] to-page px-4 py-14 dark:from-[#12263f]">
      <div className="mx-auto max-w-sm rounded-3xl border border-line bg-card p-7 shadow-float">
        <LoginForm mode="signup" />
      </div>
    </main>
  );
}
