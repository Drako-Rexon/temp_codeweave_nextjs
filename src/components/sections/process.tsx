
import { CheckCircle2 } from "lucide-react";

const steps = [
  {
    title: "Discovery",
    description: "We dive deep into your business goals, target audience, and technical requirements."
  },
  {
    title: "Design",
    description: "Crafting intuitive interfaces and robust architectures tailored to your vision."
  },
  {
    title: "Development",
    description: "Our engineers bring designs to life with clean, scalable, and high-performance code."
  },
  {
    title: "Deployment",
    description: "Rigorous testing followed by a seamless launch and ongoing optimization."
  }
];

export function Process() {
  return (
    <section id="process" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline mb-4">Our Workflow</h2>
          <p className="max-w-[700px] text-muted-foreground md:text-xl">
            A structured approach to turning complex problems into elegant digital solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative p-6 rounded-2xl bg-muted/50 border border-transparent hover:border-primary/20 transition-all">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                <span className="text-xl font-bold">{index + 1}</span>
              </div>
              <h3 className="text-xl font-bold mb-2">{step.title}</h3>
              <p className="text-muted-foreground">{step.description}</p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-border translate-y-[-100%]" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
