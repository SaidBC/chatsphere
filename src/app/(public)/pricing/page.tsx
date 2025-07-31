import PricingHero from "@/components/(public)/pricing/PricingHero";
import PricingList from "@/components/(public)/pricing/PricingList";

export default function Page() {
  return (
    <>
      <PricingHero className="col-start-2 col-end-12" />
      <PricingList className="col-start-2 col-end-12 " />
    </>
  );
}
