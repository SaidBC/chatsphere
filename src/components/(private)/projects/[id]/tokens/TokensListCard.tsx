import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import EmptyTokenList from "./EmptyTokenList";
export default function TokensListCard() {
  const tokens = [];
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Tokens</CardTitle>
        <CardDescription>
          All your generated token will displayed here .
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-8">
        {tokens.length === 0 && <EmptyTokenList />}
      </CardContent>
    </Card>
  );
}
