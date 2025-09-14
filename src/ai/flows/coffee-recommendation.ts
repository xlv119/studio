'use server';

/**
 * @fileOverview A coffee recommendation AI agent.
 *
 * - recommendCoffee - A function that recommends a coffee based on user preferences.
 * - CoffeeRecommendationInput - The input type for the recommendCoffee function.
 * - CoffeeRecommendationOutput - The return type for the recommendCoffee function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CoffeeRecommendationInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
  dietaryRestrictions: z
    .string()
    .describe('Any dietary restrictions the user has (e.g., dairy-free, sugar-free).'),
  preferences: z.string().describe('The user coffee preferences (e.g., strong, sweet, iced).'),
});
export type CoffeeRecommendationInput = z.infer<typeof CoffeeRecommendationInputSchema>;

const CoffeeRecommendationOutputSchema = z.object({
  coffeeName: z.string().describe('The name of the recommended coffee.'),
  description: z.string().describe('A description of the recommended coffee.'),
  reason: z.string().describe('The reason why this coffee is recommended.'),
});
export type CoffeeRecommendationOutput = z.infer<typeof CoffeeRecommendationOutputSchema>;

export async function recommendCoffee(input: CoffeeRecommendationInput): Promise<CoffeeRecommendationOutput> {
  return recommendCoffeeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'coffeeRecommendationPrompt',
  input: {schema: CoffeeRecommendationInputSchema},
  output: {schema: CoffeeRecommendationOutputSchema},
  prompt: `You are a barista expert at recommending the perfect coffee.

  Based on the customer's mood, dietary restrictions, and preferences, recommend a coffee from the Khalifa Cafe menu.

  Consider these factors when making your recommendation:
  - **Mood:** How the customer is feeling (e.g., happy, sad, tired).
  - **Dietary Restrictions:** Any allergies or dietary needs (e.g., dairy-free, sugar-free).
  - **Preferences:** The customer's preferred taste and style of coffee (e.g., strong, sweet, iced).

  Respond with the coffee name, a brief description of the coffee, and the reason for your recommendation.

  Mood: {{{mood}}}
  Dietary Restrictions: {{{dietaryRestrictions}}}
  Preferences: {{{preferences}}}
  `,
});

const recommendCoffeeFlow = ai.defineFlow(
  {
    name: 'recommendCoffeeFlow',
    inputSchema: CoffeeRecommendationInputSchema,
    outputSchema: CoffeeRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
