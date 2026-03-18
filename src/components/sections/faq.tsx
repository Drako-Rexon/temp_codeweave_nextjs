
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What industries do you specialize in?",
    answer: "We have worked across Fintech, Healthcare, E-commerce, and SaaS. Our approach is technology-first, meaning we can adapt to almost any domain that requires custom software."
  },
  {
    question: "How long does a typical project take?",
    answer: "A standard MVP (Minimum Viable Product) usually takes between 8 to 12 weeks. Complex enterprise solutions can take 6 months or more depending on the scope."
  },
  {
    question: "Do you provide post-launch support?",
    answer: "Absolutely. We offer various maintenance packages to ensure your software stays updated, secure, and continues to perform optimally as your user base grows."
  },
  {
    question: "Can you work with our existing team?",
    answer: "Yes, we often act as an extension of internal engineering teams, helping with specific modules, architectural shifts, or scaling existing products."
  }
];

export function Faq() {
  return (
    <section id="faq" className="w-full py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Frequently Asked Questions</h2>
          <p className="mt-4 text-muted-foreground">Everything you need to know about our process and services.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
