
import Image from "next/image";
import images from "@/app/lib/placeholder-images.json";

export function About() {
  return (
    <section id="about" className="w-full bg-muted py-20 md:py-32 lg:py-40">
      <div className="container mx-auto grid items-center gap-6 px-4 md:grid-cols-2 md:gap-10 lg:gap-16">
        <div className="space-y-4">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">About Us</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Delivering Excellence in Every Line of Code
          </h2>
          <p className="max-w-[600px] text-foreground/80 md:text-lg leading-relaxed">
            At CodeWeave, we don't just build software; we craft digital experiences. Our philosophy is simple: deliver better, tailored, and scalable solutions that stand the test of time. We achieve this through a relentless focus on quality, deep customization, and unwavering long-term support for all our partners.
          </p>
        </div>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <Image
            src={images.about.url}
            alt="Team working on code"
            data-ai-hint={images.about.hint}
            width={images.about.width}
            height={images.about.height}
            className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
