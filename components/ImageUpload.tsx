"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { UploadCloud, Image as ImageIcon, X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface ImageUploadProps {
  defaultImageUrl?: string | null;
  onUploadSuccess: (url: string) => void;
}

export default function ImageUpload({ defaultImageUrl, onUploadSuccess }: ImageUploadProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(defaultImageUrl || null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate size (e.g. limit to 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    // Set local preview
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);
    setError(null);
    setSuccess(false);
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to upload image.");
      }

      const data = await response.json();
      onUploadSuccess(data.url);
      setSuccess(true);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong during upload.");
      setPreviewUrl(defaultImageUrl || null); // Revert preview on failure
    } finally {
      setUploading(false);
    }
  };

  const triggerSelect = () => {
    fileInputRef.current?.click();
  };

  const removeImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPreviewUrl(null);
    setSuccess(false);
    setError(null);
    onUploadSuccess("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-2">
        Profile Photo
      </label>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      <div
        onClick={triggerSelect}
        className={`group relative flex min-h-[160px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all ${
          previewUrl
            ? "border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/30"
            : "border-zinc-300 bg-white hover:border-indigo-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-500 dark:hover:bg-zinc-900/30"
        }`}
      >
        {previewUrl ? (
          <div className="relative flex flex-col items-center justify-center p-4">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border border-zinc-200 shadow dark:border-zinc-800">
              <Image
                src={previewUrl}
                alt="Profile Preview"
                fill
                className="object-cover"
                unoptimized
              />
              {uploading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                  <Loader2 className="h-6 w-6 animate-spin text-white" />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={removeImage}
              className="absolute -top-1 right-0 rounded-full bg-zinc-100 p-1 text-zinc-500 shadow-sm transition hover:bg-red-50 hover:text-red-600 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="mt-3 text-xs font-semibold text-zinc-500 group-hover:text-zinc-800 dark:text-zinc-400 dark:group-hover:text-zinc-200">
              Click to replace image
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-6 px-4 text-center">
            <UploadCloud className="h-10 w-10 text-zinc-400 group-hover:text-indigo-500 group-hover:scale-110 transition-all duration-200" />
            <p className="mt-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              Click to upload photo
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Supports PNG, JPG, or WEBP (Max 5MB)
            </p>
          </div>
        )}
      </div>

      {/* Upload Status Feedbacks */}
      {success && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400">
          <CheckCircle2 className="h-4 w-4" />
          <span>Image uploaded and optimized successfully.</span>
        </div>
      )}

      {error && (
        <div className="mt-3 flex items-center gap-1.5 text-xs text-red-600 dark:text-red-400">
          <AlertCircle className="h-4 w-4" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
