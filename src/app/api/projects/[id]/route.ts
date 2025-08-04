import prisma from "@/lib/prisma";
import fieldErrorResponse from "@/utils/fieldErrorResponse";
import isAuthenticated from "@/utils/isAuthenticated";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const auth = await isAuthenticated(req);
    if (!auth.isSuccess) return auth.response;
    const { id } = await params;
    const authUser = auth.data;
    const project = await prisma.project.findUnique({
      where: {
        id,
      },
    });
    if (!project) return fieldErrorResponse("root", "Project not found", 404);

    if (authUser.id !== project.ownerId)
      return fieldErrorResponse(
        "root",
        "Unauthorized: Cannot access other projects",
        401
      );
    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    return fieldErrorResponse("root", "Internal server error", 500);
  }
}
