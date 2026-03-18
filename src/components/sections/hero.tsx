import { Button } from "@/components/ui/button";
import Link from "next/link";
import { HeroBackground } from "./hero-background";

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-48">
      <HeroBackground />
      <div className="container relative mx-auto px-4 text-center">
        <h1 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Transforming Ideas into Custom Software Solutions.
        </h1>
        <p className="mx-auto mt-6 max-w-[700px] text-lg text-foreground/80 md:text-xl">
          We deliver future-ready, scalable, and themed digital products, tailored to bring your vision to life with precision and flair.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#contact">Get Started</Link>
          </Button>
          <Button asChild size="lg" variant="secondary">
            <Link href="#services">Explore Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
