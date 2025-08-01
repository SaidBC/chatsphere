import { getToken, JWT } from "next-auth/jwt";
import { NextRequest } from "next/server";
import serverEnv from "./serverEnv";

interface SuccessState {
  isSuccess: true;
  data: JWT;
}

interface FailureState {
  isSuccess: false;
  response: [
    {
      success: false;
      error: { root: "Unauthenticated user please login first" };
    },
    { status: 401 }
  ];
}

export default async function isAuthenticated(
  req: NextRequest
): Promise<SuccessState | FailureState> {
  const token = await getToken({ req, secret: serverEnv.NEXTAUTH_SECRET });
  if (!token) {
    return {
      isSuccess: false,
      response: [
        {
          success: false,
          error: { root: "Unauthenticated user please login first" },
        },
        { status: 401 },
      ],
    };
  }
  return {
    isSuccess: true,
    data: token,
  };
}
