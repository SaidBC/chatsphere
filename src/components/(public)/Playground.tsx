import { Skeleton } from "../ui/skeleton";

export default function Playground() {
  return (
    <section className="col-start-2 col-end-12 flex justify-between pt-8">
      <div>
        <h2 className="text-2xl font-bold">
          <span className="gradient-text">Playground</span>
        </h2>
        <p className="text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ullam,
          voluptate saepe. Possimus debitis officiis temporibus illum
          perspiciatis modi voluptatum dignissimos voluptate dolore natus soluta
          earum ut,
        </p>
      </div>
      <div className="relative -top-16">
        <Skeleton className="h-[375] w-[400px] rounded-xl" />
      </div>
    </section>
  );
}
