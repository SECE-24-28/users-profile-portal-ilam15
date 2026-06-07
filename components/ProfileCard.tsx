"use client";

import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  User,
  Mail,
  Hash,
  Award,
  CalendarDays,
  Phone,
  MapPin,
  Edit2,
  Trash2,
  AlertTriangle,
  Loader2,
  Calendar,
} from "lucide-react";
import { ME_QUERY } from "./Navbar";

const DELETE_PROFILE_MUTATION = gql`
  mutation DeleteProfile {
    deleteProfile
  }
`;

interface ProfileCardProps {
  student: {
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
  };
}

export default function ProfileCard({ student }: ProfileCardProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const router = useRouter();

  const [deleteProfile, { loading }] = useMutation(DELETE_PROFILE_MUTATION, {
    refetchQueries: [{ query: ME_QUERY }],
    onCompleted: () => {
      setShowConfirm(false);
      router.push("/dashboard");
      router.refresh();
    },
  });

  const handleDelete = async () => {
    try {
      await deleteProfile();
    } catch (err) {
      console.error("Failed to delete profile:", err);
    }
  };

  const initialLetter = student.user.name.charAt(0).toUpperCase();

  return (
    <div className="w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md">
      {/* Header Banner */}
      <div className="h-32 bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700" />

      {/* Profile Details Container */}
      <div className="relative px-6 pb-8 sm:px-8">
        {/* Photo & Actions header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-8 gap-4">
          <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-white bg-zinc-200 shadow-md dark:border-zinc-900 dark:bg-zinc-800">
            {student.imageUrl ? (
              <Image
                src={student.imageUrl}
                alt={student.user.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-indigo-100 text-3xl font-bold text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                {initialLetter}
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-3">
            <Link
              href="/profile/edit"
              className="flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <Edit2 className="h-4 w-4" />
              Edit Profile
            </Link>
            <button
              onClick={() => setShowConfirm(true)}
              className="flex items-center gap-1.5 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-100/60 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-950/40"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
        </div>

        {/* Name & Basic Info */}
        <div className="mb-8 border-b border-zinc-100 pb-6 dark:border-zinc-800">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
            {student.user.name}
          </h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400">
            <Mail className="h-4 w-4" />
            {student.user.email}
          </p>
        </div>

        {/* Academic and Contact Grid */}
        <div className="grid grid-cols-1 gap-y-6 gap-x-8 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <Hash className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Roll Number
              </span>
              <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                {student.rollNo}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Department & Year
              </span>
              <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                {student.department} — Year {student.year}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Date of Birth
              </span>
              <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                {new Date(student.dob).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <Phone className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Phone Number
              </span>
              <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200">
                {student.phone}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2">
            <div className="mt-0.5 rounded-lg bg-zinc-100 p-2 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
              <MapPin className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                Residential Address
              </span>
              <span className="text-base font-semibold text-zinc-800 dark:text-zinc-200 leading-relaxed">
                {student.address}
              </span>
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
                disabled={loading}
                className="rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={loading}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? (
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
