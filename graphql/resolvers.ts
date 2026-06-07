import { GraphQLError } from "graphql";
import { prisma } from "../lib/prisma";
import { comparePassword, hashPassword, signToken } from "../lib/auth";
import { cookies } from "next/headers";

interface GraphQLContext {
  user: { userId: number; email: string } | null;
}

export const resolvers = {
  Query: {
    me: async (_parent: any, _args: any, context: GraphQLContext) => {
      if (!context.user) return null;
      return prisma.user.findUnique({
        where: { id: context.user.userId },
      });
    },

    myProfile: async (_parent: any, _args: any, context: GraphQLContext) => {
      if (!context.user) {
        throw new GraphQLError("Unauthorized access", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }
      return prisma.student.findUnique({
        where: { userId: context.user.userId },
      });
    },

    profile: async (_parent: any, { id }: { id: string }) => {
      const studentId = parseInt(id, 10);
      if (isNaN(studentId)) {
        throw new GraphQLError("Invalid profile ID", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }
      const student = await prisma.student.findUnique({
        where: { id: studentId },
      });
      if (!student) {
        throw new GraphQLError("Profile not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }
      return student;
    },
  },

  Mutation: {
    register: async (
      _parent: any,
      { name, email, password }: any
    ) => {
      // Input Validations
      if (!name || name.trim() === "") {
        throw new GraphQLError("Name is required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }
      if (!email || !email.includes("@")) {
        throw new GraphQLError("Invalid email address", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }
      if (!password || password.length < 8) {
        throw new GraphQLError("Password must be at least 8 characters", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      // Check if user already exists
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });
      if (existingUser) {
        throw new GraphQLError("Email already exists", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      // Hash password and store
      const hashedPassword = await hashPassword(password);
      return prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });
    },

    login: async (
      _parent: any,
      { email, password }: any
    ) => {
      if (!email || !password) {
        throw new GraphQLError("Email and password are required", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      const user = await prisma.user.findUnique({
        where: { email },
      });
      if (!user) {
        throw new GraphQLError("Wrong email or password", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      const isPasswordValid = await comparePassword(password, user.password);
      if (!isPasswordValid) {
        throw new GraphQLError("Wrong email or password", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      // Generate token
      const token = await signToken({ userId: user.id, email: user.email });

      // Set HTTP-only cookie
      const cookieStore = await cookies();
      cookieStore.set("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60, // 7 days
        path: "/",
      });

      return {
        token,
        user,
      };
    },

    logout: async () => {
      const cookieStore = await cookies();
      cookieStore.delete("token");
      return true;
    },

    createProfile: async (
      _parent: any,
      { rollNo, department, year, phone, address, dob, imageUrl }: any,
      context: GraphQLContext
    ) => {
      if (!context.user) {
        throw new GraphQLError("Unauthorized access", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      // Check if student profile already exists for user
      const existingProfile = await prisma.student.findUnique({
        where: { userId: context.user.userId },
      });
      if (existingProfile) {
        throw new GraphQLError("You already have a student profile", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      // Check if roll number is unique
      const existingRoll = await prisma.student.findUnique({
        where: { rollNo },
      });
      if (existingRoll) {
        throw new GraphQLError("Roll Number already exists", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      // Input parsing
      let parsedDate: Date;
      try {
        parsedDate = new Date(dob);
        if (isNaN(parsedDate.getTime())) throw new Error();
      } catch (e) {
        throw new GraphQLError("Invalid Date of Birth format", {
          extensions: { code: "BAD_USER_INPUT" },
        });
      }

      return prisma.student.create({
        data: {
          rollNo,
          department,
          year: parseInt(year, 10),
          phone,
          address,
          dob: parsedDate,
          imageUrl,
          userId: context.user.userId,
        },
      });
    },

    updateProfile: async (
      _parent: any,
      { name, phone, address, department, year, dob, imageUrl }: any,
      context: GraphQLContext
    ) => {
      if (!context.user) {
        throw new GraphQLError("Unauthorized access", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      const existingProfile = await prisma.student.findUnique({
        where: { userId: context.user.userId },
      });
      if (!existingProfile) {
        throw new GraphQLError("Profile not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      // If user name is updated
      if (name !== undefined && name !== null) {
        await prisma.user.update({
          where: { id: context.user.userId },
          data: { name },
        });
      }

      const updateData: any = {};
      if (phone !== undefined) updateData.phone = phone;
      if (address !== undefined) updateData.address = address;
      if (department !== undefined) updateData.department = department;
      if (year !== undefined) updateData.year = parseInt(year, 10);
      if (imageUrl !== undefined) updateData.imageUrl = imageUrl;
      if (dob !== undefined && dob !== null) {
        try {
          const parsedDate = new Date(dob);
          if (isNaN(parsedDate.getTime())) throw new Error();
          updateData.dob = parsedDate;
        } catch (e) {
          throw new GraphQLError("Invalid Date of Birth format", {
            extensions: { code: "BAD_USER_INPUT" },
          });
        }
      }

      return prisma.student.update({
        where: { userId: context.user.userId },
        data: updateData,
      });
    },

    deleteProfile: async (_parent: any, _args: any, context: GraphQLContext) => {
      if (!context.user) {
        throw new GraphQLError("Unauthorized access", {
          extensions: { code: "UNAUTHENTICATED" },
        });
      }

      const existingProfile = await prisma.student.findUnique({
        where: { userId: context.user.userId },
      });
      if (!existingProfile) {
        throw new GraphQLError("Profile not found", {
          extensions: { code: "NOT_FOUND" },
        });
      }

      await prisma.student.delete({
        where: { userId: context.user.userId },
      });

      return true;
    },
  },

  User: {
    profile: async (parent: any) => {
      return prisma.student.findUnique({
        where: { userId: parent.id },
      });
    },
  },

  Student: {
    user: async (parent: any) => {
      return prisma.user.findUnique({
        where: { id: parent.userId },
      });
    },
    dob: (parent: any) => {
      // Format DateTime to ISO string format (YYYY-MM-DD) for frontend consumption
      if (parent.dob instanceof Date) {
        return parent.dob.toISOString().split("T")[0];
      }
      return new Date(parent.dob).toISOString().split("T")[0];
    },
  },
};
