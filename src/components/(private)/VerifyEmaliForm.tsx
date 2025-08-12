"use client";
import Link from "next/link";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "../ui/input-otp";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import { Button } from "../ui/button";

export default function VerifyEmailForm() {
  return (
    <form className="flex flex-col items-start gap-2 " action="">
      <InputOTP maxLength={6} pattern={REGEXP_ONLY_DIGITS}>
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, i) => (
            <InputOTPSlot key={i} index={i} className="h-16 w-16 text-3xl" />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p className="text-sm text-muted-foreground mt-4">
        If you didn't receive the email,{" "}
        <Link
          href="/resend-verification"
          className="text-blue-500 hover:underline"
        >
          click here to resend the verification email
        </Link>
        .
      </p>
      <Button>Verify</Button>
    </form>
  );
}
