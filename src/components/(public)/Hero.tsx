import LogoText from "../LogoText";
import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="col-start-2 col-end-11 flex flex-col gap-3 py-30">
      <h1 className="text-5xl font-bold ">
        Connect in real-time with <LogoText />
      </h1>
      <div className="flex flex-col gap-12">
        <p className="text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
          Experience seamless communication with our modern, secure, and
          feature-rich live chat platform. Connect with friends, colleagues, and
          communities in real-time.
        </p>
        <div className="flex gap-4 ">
          <Button size={"lg"} variant="outline">
            <span className="gradient-text">Get started</span>
          </Button>
          <Button size={"lg"} variant="outline">
            Learn more
          </Button>
        </div>
      </div>
    </section>
  );
}
