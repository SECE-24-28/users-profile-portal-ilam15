import ProfileForm from "../../../components/ProfileForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Student Profile - Student Profile Management System",
  description: "Complete your academic documentation by creating a student profile",
};

export default function CreateProfilePage() {
  return (
    <div className="relative flex flex-grow flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative background gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-50/20 via-white to-violet-50/20 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/20" />

      <ProfileForm isEdit={false} />
    </div>
  );
}
