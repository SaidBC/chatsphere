export default function EmptyTokenList() {
  return (
    <div className="flex flex-col gap-2 items-center text-center h-full">
      <h3 className="text-2xl font-bold">No API tokens found</h3>
      <p className="text-sm text-muted-foreground">
        Generate a new token to get started
      </p>
    </div>
  );
}
