import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ShieldCheck, Scaling, HeartHandshake } from "lucide-react";

const benefits = [
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: "Client-Centric Approach",
    description: "Your vision is our priority. We collaborate closely with you at every step.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
    title: "Future-Proof Solutions",
    description: "We use modern technologies to build solutions that last and adapt.",
  },
  {
    icon: <Scaling className="h-8 w-8 text-accent" />,
    title: "Scalable Development",
    description: "Our products are designed to grow with your business and user base.",
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-accent" />,
    title: "Ongoing Support",
    description: "We provide continuous support and maintenance to ensure smooth operation.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="w-full bg-muted py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Why Partner with CodeWeave?</h2>
          <p className="mx-auto mt-4 max-w-[700px] text-foreground/80 md:text-lg">
            We are committed to your success, providing more than just code.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card key={index} className="transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl dark:hover:shadow-accent/20">
              <CardHeader className="flex flex-row items-center gap-4">
                {benefit.icon}
                <CardTitle>{benefit.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
