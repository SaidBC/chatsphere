import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PricingCard from "./PricingCard";

const features = {
  free: [
    "Include Upto 200 MAU",
    "Unlimited messages",
    "Upload files and images and videos",
    "Maximum storage Upto 100Mb",
    "Dashboard analytics for messages",
    "Message retention 7 days",
  ],
};

export default function PricingList({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("pt-28", className)} {...props}>
      <Tabs defaultValue="annually">
        <TabsList>
          <TabsTrigger value="monthly">Monthly</TabsTrigger>
          <TabsTrigger value="annually">Annually (Save +%20)</TabsTrigger>
        </TabsList>
        <TabsContent value="annually">
          <div className="grid grid-cols-3  gap-8">
            <PricingCard
              period="year"
              features={features.free}
              tier="Free"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
            <PricingCard
              period="year"
              features={features.free}
              tier="Premiem"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
            <PricingCard
              period="year"
              features={features.free}
              tier="Pro"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
          </div>
        </TabsContent>
        <TabsContent value="monthly">
          <div className="grid grid-cols-3  gap-8">
            <PricingCard
              features={features.free}
              tier="Free"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
            <PricingCard
              features={features.free}
              tier="Premiem"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
            <PricingCard
              features={features.free}
              tier="Pro"
              price="0"
              description="Explore how chatsphere can help you with everyday tasks"
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
