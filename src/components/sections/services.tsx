import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Smartphone, Code, Palette } from "lucide-react";

const services = [
  {
    icon: <Globe className="h-10 w-10 text-primary" />,
    title: "Website Development",
    description: "Creating responsive, high-performance websites with a modern UI and excellent UX.",
  },
  {
    icon: <Smartphone className="h-10 w-10 text-primary" />,
    title: "Mobile App Development",
    description: "Building native and cross-platform mobile apps that are optimized, scalable, and engaging.",
  },
  {
    icon: <Code className="h-10 w-10 text-primary" />,
    title: "Custom Software Solutions",
    description: "Developing tailored software to meet your unique business needs and challenges.",
  },
  {
    icon: <Palette className="h-10 w-10 text-primary" />,
    title: "Themed Digital Products",
    description: "Designing and developing digital products with a unique theme and brand identity.",
  },
];

export function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-medium">Our Services</div>
          <h2 className="mt-2 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">What We Offer</h2>
          <p className="mx-auto mt-4 max-w-[700px] text-foreground/80 md:text-lg">
            Our services are better because they are fully customized, highly optimized, and built to scale with your business.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col text-center items-center justify-start transition-transform duration-300 hover:scale-105 hover:shadow-xl dark:hover:shadow-primary/20">
              <CardHeader>
                {service.icon}
                <CardTitle className="mt-4">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
