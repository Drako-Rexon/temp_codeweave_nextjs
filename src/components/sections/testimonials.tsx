
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import images from "@/app/lib/placeholder-images.json";

const testimonials = [
  {
    name: "Jane Doe",
    title: "CEO, TechCorp",
    image: images.testimonials[0].url,
    rating: 5,
    feedback: "CodeWeave transformed our vision into a stunning reality. Their attention to detail and commitment to quality is unparalleled.",
  },
  {
    name: "John Smith",
    title: "Founder, Innovate Inc.",
    image: images.testimonials[1].url,
    rating: 5,
    feedback: "The team is professional, responsive, and incredibly talented. Our new mobile app has exceeded all expectations.",
  },
  {
    name: "Emily White",
    title: "Marketing Director, MarketLeap",
    image: images.testimonials[2].url,
    rating: 5,
    feedback: "Working with CodeWeave was a breeze. They delivered a future-proof solution that has significantly boosted our engagement.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-32 lg:py-40 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">What Our Clients Say</h2>
          <p className="mx-auto mt-4 max-w-[700px] text-foreground/80 md:text-lg">
            Trust and satisfaction are the cornerstones of our partnerships.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/1">
                <div className="p-4">
                  <Card className="h-full border-none shadow-lg">
                    <CardContent className="flex flex-col items-center justify-center text-center p-8 h-full">
                      <Avatar className="w-20 h-20 mb-6 border-2 border-primary/20">
                        <AvatarImage src={testimonial.image} alt={testimonial.name} data-ai-hint="person photo" />
                        <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="text-foreground/80 italic mb-6 text-lg leading-relaxed">"{testimonial.feedback}"</p>
                      <div className="flex items-center gap-0.5 mb-4">
                        {Array(testimonial.rating).fill(0).map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <h3 className="font-bold text-lg">{testimonial.name}</h3>
                      <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-16" />
          <CarouselNext className="hidden sm:flex -right-16" />
        </Carousel>
      </div>
    </section>
  );
}
