import prisma from "@/lib/prisma";
import emailSchema from "@/lib/schemas/emailSchema";
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000); // 6-digit code
}

const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;

export async function POST(req: NextRequest, res: NextResponse) {
  const body = await req.json();
  const validatedData = emailSchema.safeParse(body.email);
  if (!validatedData.success) {
    return NextResponse.json(
      {
        message: validatedData.error.flatten().fieldErrors,
      },
      { status: 401 }
    );
  }
  const email = validatedData.data;
  const code = generateCode();
  await prisma.verificationCode.create({
    data: {
      code,
      codeExpires: new Date(Date.now() + TEN_DAYS_MS),
      email,
      reason: "EMAIL_VERIFICATION",
    },
  });

  // Send email
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: '"chatsphere" <noreply@chatsphere.com>',
    to: email,
    subject: "Your verification code",
    text: `Your verification code is: ${code}`,
  });

  return NextResponse.json({ message: "Verification code sent" });
}
