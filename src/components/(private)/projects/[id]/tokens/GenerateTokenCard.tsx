import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import GenerateTokenForm from "./GenerateTokenForm";

export default function GenerateTokenCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Generate API Token</CardTitle>
        <CardDescription>
          Fill the following form for generating api token .
        </CardDescription>
      </CardHeader>
      <CardContent>
        <GenerateTokenForm />
      </CardContent>
    </Card>
  );
}
