"use client";

import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import ProfileCard from "../../components/ProfileCard";
import Link from "next/link";
import { UserPlus, Loader2, ArrowLeft } from "lucide-react";

const MY_PROFILE_QUERY = gql`
  query MyProfile {
    myProfile {
      id
      rollNo
      department
      year
      phone
      address
      dob
      imageUrl
      user {
        name
        email
      }
    }
  }
`;

export default function ProfilePage() {
  interface MyProfileData {
    myProfile?: {
      id: string;
      rollNo: string;
      department: string;
      year: number;
      phone: string;
      address: string;
      dob: string;
      imageUrl?: string | null;
      user: {
        name: string;
        email: string;
      };
    } | null;
  }

  const { data, loading, error } = useQuery<MyProfileData>(MY_PROFILE_QUERY, {
    fetchPolicy: "network-only",
  });

  if (loading) {
    return (
      <div className="flex flex-grow items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
          <span className="text-sm font-medium text-zinc-500">Loading student profile...</span>
        </div>
      </div>
    );
  }

  const student = data?.myProfile;

  return (
    <div className="relative flex flex-grow flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-50/10 via-white to-violet-50/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/10" />

      {student ? (
        <div className="w-full flex flex-col items-center gap-6">
          <div className="w-full max-w-3xl flex justify-between items-center px-2">
            <Link
              href="/dashboard"
              className="flex items-center gap-1 text-sm font-semibold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Link>
          </div>
          <ProfileCard student={student} />
        </div>
      ) : (
        <div className="w-full max-w-md text-center rounded-2xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            <UserPlus className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">No Profile Found</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            You haven&apos;t created a student profile yet. Create one now to complete your academic documentation!
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link
              href="/profile/create"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-500"
            >
              Create Profile
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
