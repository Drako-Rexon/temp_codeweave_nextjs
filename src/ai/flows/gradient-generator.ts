'use server';

/**
 * @fileOverview Generates an aesthetically pleasing animated gradient background for the hero section based on the specified brand colors.
 *
 * - generateAnimatedGradient - A function that generates the animated gradient.
 * - GradientGeneratorInput - The input type for the generateAnimatedGradient function.
 * - GradientGeneratorOutput - The return type for the generateAnimatedGradient function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GradientGeneratorInputSchema = z.object({
  colors: z
    .array(z.string())
    .describe('An array of brand colors in hex format.'),
});
export type GradientGeneratorInput = z.infer<typeof GradientGeneratorInputSchema>;

const GradientGeneratorOutputSchema = z.object({
  gradient: z.string().describe('A CSS gradient string.'),
});
export type GradientGeneratorOutput = z.infer<typeof GradientGeneratorOutputSchema>;

export async function generateAnimatedGradient(
  input: GradientGeneratorInput
): Promise<GradientGeneratorOutput> {
  return gradientGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gradientGeneratorPrompt',
  input: {schema: GradientGeneratorInputSchema},
  output: {schema: GradientGeneratorOutputSchema},
  prompt: `You are an expert in generating aesthetically pleasing CSS gradients based on a given set of brand colors.

  Given the following brand colors:
  {{#each colors}}
  - {{{this}}}
  {{/each}}

  Generate a CSS gradient string that creates an animated background effect, suitable for a hero section of a website. The gradient should smoothly transition between the provided colors.

  Ensure the gradient is vibrant and visually engaging, creating a futuristic and modern feel.  The gradient should be provided as a string that can be directly used as the background property in CSS.
  You must use the "linear-gradient" function.
  Here is an example of a linear gradient:
  linear-gradient(45deg, #ff0000, #00ff00, #0000ff);
  Do not include "background:" or any other styles in the response, just the linear gradient.
  `,
});

const gradientGeneratorFlow = ai.defineFlow(
  {
    name: 'gradientGeneratorFlow',
    inputSchema: GradientGeneratorInputSchema,
    outputSchema: GradientGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
