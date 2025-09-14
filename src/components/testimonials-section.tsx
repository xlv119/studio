import { testimonials } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Quote } from "lucide-react";

export function TestimonialsSection() {
    return (
        <section id="testimonials">
            <div className="container mx-auto text-center">
                <h2 className="text-3xl font-headline font-bold text-primary mb-4">What Our Customers Say</h2>
                <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
                    We love our community, and they love us back. Here's what they have to share.
                </p>
                <Carousel
                    opts={{
                        align: "start",
                        loop: true,
                    }}
                    className="w-full max-w-4xl mx-auto"
                >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                <div className="p-1 h-full">
                                    <Card className="flex flex-col h-full justify-between shadow-lg">
                                        <CardContent className="flex flex-col items-center text-center p-6">
                                            <Quote className="h-8 w-8 text-primary mb-4" />
                                            <p className="text-muted-foreground mb-4 italic">
                                                "{testimonial.quote}"
                                            </p>
                                            <div>
                                                <p className="font-bold">{testimonial.name}</p>
                                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                </Carousel>
            </div>
        </section>
    )
}
