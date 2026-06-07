"use client";

import { useQuery, useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  GraduationCap,
  Sparkles,
  ClipboardCheck,
  ClipboardX,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  Loader2,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { ME_QUERY } from "../../components/Navbar";

const DASHBOARD_QUERY = gql`
  query GetDashboardData {
    me {
      id
      name
      email
    }
    myProfile {
      id
      rollNo
      department
      year
      phone
      address
      dob
      imageUrl
    }
  }
`;

const DELETE_PROFILE_MUTATION = gql`
  mutation DeleteProfileFromDashboard {
    deleteProfile
  }
`;

export default function DashboardPage() {
  interface DashboardData {
    me: { id: string; name: string; email: string };
    myProfile?: {
      id: string;
      rollNo: string;
      department: string;
      year: number;
      phone: string;
      address: string;
      dob: string;
      imageUrl?: string | null;
    } | null;
  }

  const { data, loading, error, refetch } = useQuery<DashboardData>(DASHBOARD_QUERY, {
    fetchPolicy: "network-only",
  });
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const [deleteProfile, { loading: deleteLoading }] = useMutation(DELETE_PROFILE_MUTATION, {
    refetchQueries: [{ query: ME_QUERY }, { query: DASHBOARD_QUERY }],
    onCompleted: () => {
      setShowConfirm(false);
      router.refresh();
    },
  });

  if (loading) {
    return (
      <div className="flex flex-grow items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
          <span className="text-sm font-medium text-zinc-500">Loading your workspace...</span>
        </div>
      </div>
    );
  }

  const user = data?.me;
  const profile = data?.myProfile;
  const isProfileComplete = !!profile;
  const completionPercent = isProfileComplete ? 100 : 0;

  const handleDelete = async () => {
    try {
      await deleteProfile();
    } catch (err) {
      console.error("Deletion failed:", err);
    }
  };

  return (
    <div className="relative flex-grow py-12 px-4 sm:px-6 lg:px-8">
      {/* Background radial gradients */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-indigo-50/10 via-white to-violet-50/10 dark:from-zinc-950 dark:via-zinc-950 dark:to-indigo-950/10" />

      <div className="mx-auto max-w-5xl">
        {/* Welcome Section */}
        <div className="mb-10 rounded-3xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 p-8 text-white shadow-xl dark:shadow-indigo-950/20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                Student Portal
              </div>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Welcome back, {user?.name || "Student"}!
              </h1>
              <p className="mt-2 text-indigo-100 max-w-xl">
                Manage your academic files, update contact information, and upload profile credentials securely.
              </p>
            </div>
            <div className="shrink-0 flex gap-3">
              {isProfileComplete ? (
                <Link
                  href="/profile"
                  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-600 shadow-sm transition hover:bg-zinc-50"
                >
                  View Profile
                </Link>
              ) : (
                <Link
                  href="/profile/create"
                  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-600 shadow-sm transition hover:bg-zinc-50"
                >
                  Complete Profile
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Progress / Status Card */}
          <div className="md:col-span-1 rounded-2xl border border-zinc-200 bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
              Profile Status
            </h2>
            <div className="flex flex-col items-center justify-center py-6 text-center">
              {isProfileComplete ? (
                <>
                  <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-green-50 text-green-600 dark:bg-green-950/30 dark:text-green-400">
                    <ClipboardCheck className="h-12 w-12" />
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-green-600 text-[10px] font-bold text-white">
                      ✓
                    </span>
                  </div>
                  <span className="text-xl font-extrabold text-green-600 dark:text-green-400">
                    100% Completed
                  </span>
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 max-w-[180px]">
                    Your student profile is up to date and verified.
                  </p>
                </>
              ) : (
                <>
                  <div className="relative mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400">
                    <ClipboardX className="h-12 w-12" />
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">
                      !
                    </span>
                  </div>
                  <span className="text-xl font-extrabold text-red-600 dark:text-red-400">
                    Incomplete (0%)
                  </span>
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 max-w-[180px]">
                    Please create your profile to activate all system services.
                  </p>
                </>
              )}
            </div>

            {/* Visual progress bar */}
            <div className="mt-4">
              <div className="flex justify-between text-xs font-semibold text-zinc-400 mb-1">
                <span>Completion progress</span>
                <span>{completionPercent}%</span>
              </div>
              <div className="w-full bg-zinc-100 rounded-full h-2 dark:bg-zinc-800">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    isProfileComplete ? "bg-green-500" : "bg-red-500"
                  }`}
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Actions List Card */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md flex-grow">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-4">
                Profile Operations
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {isProfileComplete ? (
                  <>
                    {/* View Profile Action */}
                    <Link
                      href="/profile"
                      className="group flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 transition hover:border-indigo-500 hover:bg-indigo-50/10 dark:border-zinc-800/80 dark:bg-zinc-950/20 dark:hover:border-indigo-500"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-indigo-100 p-2.5 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                          <Eye className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-semibold text-zinc-800 dark:text-zinc-200">
                            View Credentials
                          </span>
                          <span className="text-xs text-zinc-500">Read current profile details</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {/* Edit Profile Action */}
                    <Link
                      href="/profile/edit"
                      className="group flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 transition hover:border-indigo-500 hover:bg-indigo-50/10 dark:border-zinc-800/80 dark:bg-zinc-950/20 dark:hover:border-indigo-500"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-indigo-100 p-2.5 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
                          <Edit className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-semibold text-zinc-800 dark:text-zinc-200">
                            Edit Information
                          </span>
                          <span className="text-xs text-zinc-500">Modify photo and coordinates</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                    </Link>

                    {/* Delete Profile Action */}
                    <button
                      onClick={() => setShowConfirm(true)}
                      className="group flex items-center justify-between text-left rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 transition hover:border-red-500 hover:bg-red-50/10 dark:border-zinc-800/80 dark:bg-zinc-950/20 dark:hover:border-red-500"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-red-50 p-2.5 text-red-600 dark:bg-red-950/20 dark:text-red-400">
                          <Trash2 className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="block font-semibold text-zinc-800 dark:text-zinc-200">
                            Delete Profile
                          </span>
                          <span className="text-xs text-zinc-500">Remove documentation record</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-zinc-400 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </>
                ) : (
                  <Link
                    href="/profile/create"
                    className="group sm:col-span-2 flex items-center justify-between rounded-xl border border-dashed border-indigo-200 bg-indigo-50/20 p-5 transition hover:border-indigo-500 hover:bg-indigo-50/40 dark:border-indigo-500/20 dark:bg-indigo-950/10 dark:hover:border-indigo-500"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-indigo-600 p-3 text-white shadow shadow-indigo-500/20">
                        <GraduationCap className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="block text-base font-bold text-indigo-700 dark:text-indigo-400">
                          Initialize Student Profile
                        </span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          Create your profile record to link academic roll and department.
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-6 w-6 text-indigo-600 dark:text-indigo-400 group-hover:translate-x-1.5 transition-transform" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal Backdrop & Box */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-md scale-95 transform rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-900 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 text-red-600 dark:text-red-400">
              <div className="rounded-full bg-red-50 p-2 dark:bg-red-950/30">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold">Delete Student Profile?</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Are you sure you want to delete your student profile? This action is permanent and
              will remove all academic and personal details from our records. Your account credentials will not be deleted.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                disabled={deleteLoading}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={deleteLoading}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 active:scale-[0.98] disabled:opacity-50"
              >
                {deleteLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Deleting...
                  </>
                ) : (
                  "Confirm Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
