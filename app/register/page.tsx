import RegisterForm from "../../components/RegisterForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account - Student Profile Management System",
  description: "Create an account to start your student profile management system",
};

export default function RegisterPage() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative background gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-50/20 via-white to-violet-50/20 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/20" />
      <div className="absolute top-1/4 left-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-400/5 blur-3xl dark:bg-indigo-500/5" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 h-96 w-96 rounded-full bg-violet-400/5 blur-3xl dark:bg-violet-500/5" />

      <RegisterForm />
    </div>
  );
}
