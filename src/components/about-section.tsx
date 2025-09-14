import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Coffee, MapPin, Clock } from "lucide-react";

export function AboutSection() {
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about');

    return (
        <section id="about" className="bg-secondary">
            <div className="container mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="order-2 md:order-1">
                        <h2 className="text-3xl font-headline font-bold text-primary mb-4">Our Story</h2>
                        <p className="mb-4 text-muted-foreground">
                            Founded in 2023, Khalifa Cafe started with a simple idea: to create a warm, inviting space where people could enjoy exceptionally good coffee. We believe that coffee is more than just a drink; it's a way to connect, create, and find a moment of peace in a busy world.
                        </p>
                        <p className="text-muted-foreground">
                            We source our beans from the finest sustainable farms around the globe, roast them in-house to perfection, and train our baristas to craft each cup with passion and precision.
                        </p>
                        <div className="mt-8 space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-background rounded-full">
                                    <Coffee className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h3 className="font-bold">Artisanal Coffee</h3>
                                    <p className="text-sm text-muted-foreground">Single-origin beans, roasted daily.</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4">
                                <div className="p-3 bg-background rounded-full">
                                    <MapPin className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h3 className="font-bold">Cozy Ambiance</h3>
                                    <p className="text-sm text-muted-foreground">The perfect spot to relax or work.</p>
                                </div>
                            </div>
                             <div className="flex items-center gap-4">
                                <div className="p-3 bg-background rounded-full">
                                    <Clock className="h-6 w-6 text-primary"/>
                                </div>
                                <div>
                                    <h3 className="font-bold">Open Daily</h3>
                                    <p className="text-sm text-muted-foreground">Join us from 7am to 7pm.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="order-1 md:order-2">
                        {aboutImage && (
                             <Image 
                                src={aboutImage.imageUrl}
                                alt={aboutImage.description}
                                width={600}
                                height={800}
                                className="rounded-lg shadow-lg object-cover w-full h-full"
                                data-ai-hint={aboutImage.imageHint}
                            />
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
