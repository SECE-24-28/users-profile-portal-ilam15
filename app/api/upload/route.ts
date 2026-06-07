import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "../../../lib/auth";
import cloudinary from "../../../lib/cloudinary";

export async function POST(req: NextRequest) {
  try {
    // Authenticate user
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // Parse form data
    const formData = await req.formData();
    const file = formData.get("file") as File;
    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Check file type
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 });
    }

    // Convert file to base64 Data URL for Cloudinary upload
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64Image = `data:${file.type};base64,${buffer.toString("base64")}`;

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(base64Image, {
      folder: "student_profiles",
      resource_type: "image",
    });

    return NextResponse.json({ url: result.secure_url });
  } catch (error: any) {
    console.error("Cloudinary upload error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to upload image" },
      { status: 500 }
    );
  }
}
export const config = {
  api: {
    bodyParser: false,
  },
};
