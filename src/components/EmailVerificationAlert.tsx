import Link from "next/link";
import PagePopup from "./PagePopup";

export default function EmailVerificationAlert() {
  return (
    <PagePopup variant="warning">
      <p className="font-bold text-sm">
        Please verify your email by clicking{" "}
        <Link
          className="text-blue-700 hover:underline hover:text-blue-500"
          href="/verify-email"
        >
          {" "}
          here
        </Link>
      </p>
    </PagePopup>
  );
}
