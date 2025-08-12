import VerifyEmailCard from "@/components/(private)/VerifyEmailCard";

export default function Page() {
  return (
    <main className="px-8 py-6 grid gap-4">
      <div>
        <h1 className="font-bold text-2xl">Verify Email</h1>
      </div>
      <VerifyEmailCard />
    </main>
  );
}
