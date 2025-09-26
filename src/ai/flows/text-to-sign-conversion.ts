'use server';

/**
 * @fileOverview Converts Gujarati text to corresponding sign language images.
 *
 * - textToSignConversion - A function that handles the text to sign conversion process.
 * - TextToSignConversionInput - The input type for the textToSignConversion function.
 * - TextToSignConversionOutput - The return type for the textToSignConversion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TextToSignConversionInputSchema = z.object({
  inputText: z.string().describe('The Gujarati text to convert to sign language images.'),
});
export type TextToSignConversionInput = z.infer<typeof TextToSignConversionInputSchema>;

const TextToSignConversionOutputSchema = z.object({
  signImageUrls: z
    .array(z.string())
    .describe('An array of data URIs representing the sign language images.'),
});
export type TextToSignConversionOutput = z.infer<typeof TextToSignConversionOutputSchema>;

export async function textToSignConversion(input: TextToSignConversionInput): Promise<TextToSignConversionOutput> {
  return textToSignConversionFlow(input);
}

const textToSignConversionPrompt = ai.definePrompt({
  name: 'textToSignConversionPrompt',
  input: {schema: TextToSignConversionInputSchema},
  output: {schema: TextToSignConversionOutputSchema},
  prompt: `You are an expert in Gujarati sign language. You will receive Gujarati text as input, and you will respond with a JSON array of data URIs representing the corresponding sign language images. If a word does not directly translate to a sign, represent the words using individual letter signs.

Input Text: {{{inputText}}}`,
});

const textToSignConversionFlow = ai.defineFlow(
  {
    name: 'textToSignConversionFlow',
    inputSchema: TextToSignConversionInputSchema,
    outputSchema: TextToSignConversionOutputSchema,
  },
  async input => {
    const {output} = await textToSignConversionPrompt(input);
    return output!;
  }
);
