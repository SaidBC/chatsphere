import prisma from "@/lib/prisma";
import createProjectSchema from "@/lib/schemas/createProjectSchema";
import isAuthenticated from "@/utils/isAuthenticated";
import { Prisma } from "@prisma/client";
import { BarChart } from "lucide-react";
import { NextRequest, NextResponse } from "next/server";
import z from "zod";

type ProjectWhere = Prisma.ProjectWhereInput;

export async function GET(req: NextRequest) {
  try {
    const auth = await isAuthenticated(req);
    if (!auth.isSuccess) return NextResponse.json(auth.response);
    const authUser = auth.data;
    const where: ProjectWhere = {};
    const { searchParams } = req.nextUrl;
    const ownerId = searchParams.get("ownerId");

    if (ownerId) where.ownerId = ownerId;
    else if (!ownerId && authUser.role !== "ADMIN")
      return NextResponse.json({
        success: false,
        errors: {
          root: "Unauthorized: Only ADMIN can view all projects",
        },
      });

    const projects = await prisma.project.findMany({ where });
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json(
      { success: false, errors: { root: "Internal server error" } },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await isAuthenticated(req);
    if (!auth.isSuccess) return NextResponse.json(auth.response);
    const owner = auth.data;
    const body = await req.json();
    const validatedData = createProjectSchema.safeParse(body);
    if (!validatedData.success)
      return NextResponse.json(
        {
          success: false,
          errors: z.flattenError(validatedData.error),
        },
        { status: 400 }
      );

    const { data } = validatedData;
    const projects = await prisma.project.create({
      data: {
        ownerId: owner.id,
        name: data.name,
      },
    });
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return NextResponse.json(
      { success: false, errors: { root: "Internal server error" } },
      { status: 500 }
    );
  }
}
