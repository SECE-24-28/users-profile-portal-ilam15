"use client";

import React, { useState } from "react";
import { useMutation } from "@apollo/client/react";
import { gql } from "@apollo/client";
import { useRouter } from "next/navigation";
import ImageUpload from "./ImageUpload";
import { Loader2, AlertCircle, Save, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ME_QUERY } from "./Navbar";

const CREATE_PROFILE_MUTATION = gql`
  mutation CreateProfile(
    $rollNo: String!
    $department: String!
    $year: Int!
    $phone: String!
    $address: String!
    $dob: String!
    $imageUrl: String
  ) {
    createProfile(
      rollNo: $rollNo
      department: $department
      year: $year
      phone: $phone
      address: $address
      dob: $dob
      imageUrl: $imageUrl
    ) {
      id
      rollNo
      department
    }
  }
`;

const UPDATE_PROFILE_MUTATION = gql`
  mutation UpdateProfile(
    $name: String
    $phone: String
    $address: String
    $department: String
    $year: Int
    $dob: String
    $imageUrl: String
  ) {
    updateProfile(
      name: $name
      phone: $phone
      address: $address
      department: $department
      year: $year
      dob: $dob
      imageUrl: $imageUrl
    ) {
      id
      rollNo
      department
    }
  }
`;

interface ProfileFormProps {
  isEdit?: boolean;
  initialData?: {
    name?: string;
    rollNo?: string;
    department?: string;
    year?: number;
    phone?: string;
    address?: string;
    dob?: string;
    imageUrl?: string | null;
  };
}

export default function ProfileForm({ isEdit = false, initialData }: ProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData?.name || "");
  const [rollNo, setRollNo] = useState(initialData?.rollNo || "");
  const [department, setDepartment] = useState(initialData?.department || "");
  const [year, setYear] = useState(initialData?.year?.toString() || "");
  const [phone, setPhone] = useState(initialData?.phone || "");
  const [address, setAddress] = useState(initialData?.address || "");
  const [dob, setDob] = useState(initialData?.dob || "");
  const [imageUrl, setImageUrl] = useState<string | null>(initialData?.imageUrl || null);
  const [validationError, setValidationError] = useState("");

  const [createProfile, { loading: createLoading, error: createError }] = useMutation(
    CREATE_PROFILE_MUTATION,
    {
      refetchQueries: [{ query: ME_QUERY }],
    }
  );

  const [updateProfile, { loading: updateLoading, error: updateError }] = useMutation(
    UPDATE_PROFILE_MUTATION,
    {
      refetchQueries: [{ query: ME_QUERY }],
    }
  );

  const loading = createLoading || updateLoading;
  const apiError = isEdit ? updateError : createError;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    // Validation checks
    if (isEdit) {
      if (!name || !department || !year || !phone || !address || !dob) {
        setValidationError("All fields except Roll Number are required.");
        return;
      }
    } else {
      if (!rollNo || !department || !year || !phone || !address || !dob) {
        setValidationError("All fields are required.");
        return;
      }
    }

    if (isNaN(Number(year)) || Number(year) <= 0) {
      setValidationError("Please enter a valid academic year number.");
      return;
    }

    try {
      if (isEdit) {
        await updateProfile({
          variables: {
            name,
            phone,
            address,
            department,
            year: parseInt(year, 10),
            dob,
            imageUrl,
          },
        });
      } else {
        await createProfile({
          variables: {
            rollNo,
            department,
            year: parseInt(year, 10),
            phone,
            address,
            dob,
            imageUrl,
          },
        });
      }
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      console.error(err);
    }
  };

  const errorMessage = validationError || apiError?.message;

  return (
    <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900/80 dark:backdrop-blur-md">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            {isEdit ? "Update Student Profile" : "Create Student Profile"}
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            {isEdit
              ? "Keep your student information up to date"
              : "Enter your academic and personal details"}
          </p>
        </div>
        <Link
          href="/dashboard"
          className="flex items-center gap-1 text-sm font-semibold text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
      </div>

      {errorMessage && (
        <div className="mb-6 flex items-start gap-3 rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950/30 dark:text-red-400">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
          <div>{errorMessage}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {isEdit ? (
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Full Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
                placeholder="John Doe"
                disabled={loading}
              />
            </div>
          ) : (
            <div>
              <label
                htmlFor="rollNo"
                className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Roll Number
              </label>
              <input
                type="text"
                id="rollNo"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
                placeholder="CS2026101"
                disabled={loading}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="department"
              className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Department
            </label>
            <input
              type="text"
              id="department"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
              placeholder="Computer Science"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="year"
              className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Academic Year
            </label>
            <input
              type="number"
              id="year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="1"
              max="6"
              className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
              placeholder="3"
              disabled={loading}
            />
          </div>

          <div>
            <label
              htmlFor="dob"
              className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Date of Birth
            </label>
            <input
              type="date"
              id="dob"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
              disabled={loading}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="phone"
              className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950"
              placeholder="+1 (555) 123-4567"
              disabled={loading}
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="address"
              className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300"
            >
              Address
            </label>
            <textarea
              id="address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows={3}
              className="mt-1 block w-full rounded-xl border border-zinc-200 bg-zinc-50 py-3 px-4 text-sm text-zinc-900 outline-none hover:border-zinc-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-white dark:hover:border-zinc-700 dark:focus:border-indigo-500 dark:focus:bg-zinc-950 resize-none"
              placeholder="123 Academic Way, College Station, TX 77840"
              disabled={loading}
            />
          </div>

          <div className="sm:col-span-2">
            <ImageUpload defaultImageUrl={imageUrl} onUploadSuccess={setImageUrl} />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:bg-indigo-500 hover:shadow-indigo-500/35 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 mt-4"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Saving Profile...
            </>
          ) : (
            <>
              <Save className="h-5 w-5" />
              {isEdit ? "Save Changes" : "Create Profile"}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
