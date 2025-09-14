"use client";

import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { recommendCoffee, type CoffeeRecommendationOutput } from "@/ai/flows/coffee-recommendation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
    mood: z.string().min(2, "Please tell us your mood."),
    preferences: z.string().min(2, "Please share your preferences."),
    dietaryRestrictions: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function CoffeeFinderSection() {
    const [recommendation, setRecommendation] = useState<CoffeeRecommendationOutput | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            mood: "",
            preferences: "",
            dietaryRestrictions: "",
        },
    });

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        setIsLoading(true);
        setRecommendation(null);
        try {
            const result = await recommendCoffee({
                mood: data.mood,
                preferences: data.preferences,
                dietaryRestrictions: data.dietaryRestrictions || "none",
            });
            setRecommendation(result);
        } catch (error) {
            console.error("Error fetching recommendation:", error);
            toast({
                variant: "destructive",
                title: "Uh oh! Something went wrong.",
                description: "There was a problem with our coffee expert. Please try again.",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="coffee-finder" className="bg-secondary">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-headline font-bold text-primary mb-4">Find Your Perfect Coffee</h2>
                        <p className="max-w-2xl text-muted-foreground mb-8">
                            Not sure what to order? Let our AI-powered barista help you discover the perfect cup based on your current mood and taste preferences.
                        </p>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="mood"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>How are you feeling today?</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Energetic, relaxed, adventurous" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="preferences"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>What do you like in a coffee?</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Strong, sweet, iced, frothy" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="dietaryRestrictions"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Any dietary needs?</FormLabel>
                                            <FormControl>
                                                <Input placeholder="e.g., Dairy-free, sugar-free (optional)" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <Button type="submit" disabled={isLoading} size="lg">
                                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {isLoading ? "Brewing..." : "Find My Coffee"}
                                </Button>
                            </form>
                        </Form>
                    </div>
                    <div className="flex items-center justify-center">
                        {isLoading ? (
                            <div className="flex flex-col items-center gap-4 text-muted-foreground">
                                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                                <p>Our expert is thinking...</p>
                            </div>
                        ) : recommendation ? (
                            <Card className="w-full max-w-md shadow-2xl animate-in fade-in zoom-in-95">
                                <CardHeader>
                                    <CardTitle className="font-headline text-2xl text-primary">{recommendation.coffeeName}</CardTitle>
                                    <CardDescription>{recommendation.description}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground italic">
                                        "{recommendation.reason}"
                                    </p>
                                </CardContent>
                                <CardFooter>
                                    <p className="text-xs text-muted-foreground">Enjoy your perfect match!</p>
                                </CardFooter>
                            </Card>
                        ) : (
                            <Card className="w-full max-w-md text-center bg-transparent border-dashed">
                                <CardContent className="p-12">
                                    <p className="text-muted-foreground">Your personalized recommendation will appear here.</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
