"use client";

import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import ProfileForm from "../../../components/ProfileForm";
import { Loader2, AlertCircle } from "lucide-react";
import Link from "next/link";

const MY_PROFILE_EDIT_QUERY = gql`
  query MyProfileEdit {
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

export default function EditProfilePage() {
  interface MyProfileEditData {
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

  const { data, loading, error } = useQuery<MyProfileEditData>(MY_PROFILE_EDIT_QUERY, {
    fetchPolicy: "network-only",
  });

  if (loading) {
    return (
      <div className="flex flex-grow items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
          <span className="text-sm font-medium text-zinc-500">Retrieving profile details...</span>
        </div>
      </div>
    );
  }

  if (error || !data?.myProfile) {
    return (
      <div className="flex flex-grow items-center justify-center py-20 px-4">
        <div className="w-full max-w-md text-center rounded-2xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-zinc-900 dark:text-white">Profile Not Found</h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            We couldn&apos;t load your student profile. You must create a profile before editing it.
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
      </div>
    );
  }

  const student = data.myProfile;
  const initialData = {
    name: student.user.name,
    rollNo: student.rollNo,
    department: student.department,
    year: student.year,
    phone: student.phone,
    address: student.address,
    dob: student.dob,
    imageUrl: student.imageUrl,
  };

  return (
    <div className="relative flex flex-grow flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Background Gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-50/20 via-white to-violet-50/20 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/20" />

      <ProfileForm isEdit={true} initialData={initialData} />
    </div>
  );
}
