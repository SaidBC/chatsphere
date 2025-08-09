import GenerateTokenCard from "@/components/(private)/projects/[id]/tokens/GenerateTokenCard";
import TokensListCard from "@/components/(private)/projects/[id]/tokens/TokensListCard";

export default function Page() {
  return (
    <main className="px-8 py-6 grid gap-4">
      <div>
        <span className="font-bold text-2xl gradient-text">API Tokens</span>
        <p className="text-sm ">
          Generate and manage API tokens to access ChatSphere programmatically.
        </p>
      </div>
      <div className="grid grid-cols-[3fr_5fr] gap-4">
        <GenerateTokenCard />
        <TokensListCard />
      </div>
    </main>
  );
}
