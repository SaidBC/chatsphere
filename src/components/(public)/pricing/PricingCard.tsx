import { CheckCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PricingCardProps {
  tier: string;
  price: string;
  features: string[];
  description: string;
  period?: "mounth" | "year";
}

export default function PricingCard({
  features,
  price,
  description,
  tier,
  period = "mounth",
}: PricingCardProps) {
  return (
    <Card className={tier === "Premiem" ? "relative -top-4" : ""}>
      <CardHeader className="gap-4">
        <CardTitle>
          {tier === "Premiem" ? (
            <div className="flex justify-between">
              <span className="gradient-text">{tier}</span>
              <span className="gradient-text">Recomanded</span>
            </div>
          ) : (
            tier
          )}
        </CardTitle>
        <CardDescription className="flex gap-2">
          <div className="flex gap-0.5">
            <span className=" font-bold">$</span>
            <span className="text-4xl">{price}</span>
          </div>
          <div className="text-xs self-end">
            USD/
            <br />
            {period}
          </div>
        </CardDescription>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 ">
        <div className="grid gap-2 pb-14">
          {features.map((feature, i) => {
            return (
              <div key={i} className="flex gap-4">
                <CheckCheck />
                <span>{feature}</span>
              </div>
            );
          })}
        </div>
        <Button className="w-full mt " variant="secondary">
          Get Started
        </Button>
      </CardContent>
    </Card>
  );
}
