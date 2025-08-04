import prisma from "@/lib/prisma";
import createProjectSchema from "@/lib/schemas/createProjectSchema";
import { ProjectWhere } from "@/types";
import fieldErrorResponse from "@/utils/fieldErrorResponse";
import isAuthenticated from "@/utils/isAuthenticated";
import validateData from "@/utils/validateDate";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const auth = await isAuthenticated(req);
    if (!auth.isSuccess) return auth.response;
    const authUser = auth.data;
    const where: ProjectWhere = {};
    const { searchParams } = req.nextUrl;
    const ownerId = searchParams.get("ownerId");
    const id = searchParams.get("id");
    if (ownerId) where.ownerId = ownerId;
    if (id) where.id = id;
    else if (!ownerId && authUser.role !== "ADMIN")
      return fieldErrorResponse(
        "root",
        "Unauthorized: Only ADMIN can view all projects",
        401
      );
    const projects = await prisma.project.findMany({ where });
    console.log(where);
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return fieldErrorResponse("root", "Internal server error", 500);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auth = await isAuthenticated(req);
    if (!auth.isSuccess) return auth.response;
    const owner = auth.data;
    const validatedData = await validateData(req, createProjectSchema);
    if (!validatedData.isSuccess) return validatedData.response;
    const { data } = validatedData;
    const projects = await prisma.project.create({
      data: {
        ownerId: owner.id,
        name: data.name,
      },
    });
    return NextResponse.json({ success: true, data: projects });
  } catch (error) {
    return fieldErrorResponse("root", "Internal server error", 500);
  }
}
