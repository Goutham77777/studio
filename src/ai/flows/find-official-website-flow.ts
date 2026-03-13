'use server';
/**
 * @fileOverview A Genkit flow to find and verify the official website for a given brand or service.
 *
 * - findOfficialWebsite - A function that handles finding and verifying official websites.
 * - FindOfficialWebsiteInput - The input type for the findOfficialWebsite function.
 * - FindOfficialWebsiteOutput - The return type for the findOfficialWebsite function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FindOfficialWebsiteInputSchema = z.object({
  brandName: z
    .string()
    .describe(
      'The name of the service or brand to find the official website for.'
    ),
});
export type FindOfficialWebsiteInput = z.infer<
  typeof FindOfficialWebsiteInputSchema
>;

const FindOfficialWebsiteOutputSchema = z.object({
  officialWebsite: z
    .string()
    .url()
    .describe(
      'The verified official website URL for the given brand or service.'
    ),
  confidenceScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'A confidence score (0-100) indicating the certainty of the identified official website.'
    ),
  explanation: z
    .string()
    .describe(
      'An explanation of how the official website was identified and verified.'
    ),
});
export type FindOfficialWebsiteOutput = z.infer<
  typeof FindOfficialWebsiteOutputSchema
>;

export async function findOfficialWebsite(
  input: FindOfficialWebsiteInput
): Promise<FindOfficialWebsiteOutput> {
  return findOfficialWebsiteFlow(input);
}

const findOfficialWebsitePrompt = ai.definePrompt({
  name: 'findOfficialWebsitePrompt',
  input: {schema: FindOfficialWebsiteInputSchema},
  output: {schema: FindOfficialWebsiteOutputSchema},
  prompt: `You are an expert in identifying and verifying official websites for brands and services.
Given a brand or service name, your task is to find its most likely official website URL, provide a confidence score (0-100) for your identification, and explain your reasoning.

Consider factors like:
- The domain name's relevance to the brand name.
- The use of secure connections (HTTPS).
- Common top-level domains (.com, .org, .net, country-specific ones).
- Avoiding unofficial sources or redirects.

Brand or Service Name: {{{brandName}}}

Please provide the official website, a confidence score, and a brief explanation in the specified JSON format.`,
});

const findOfficialWebsiteFlow = ai.defineFlow(
  {
    name: 'findOfficialWebsiteFlow',
    inputSchema: FindOfficialWebsiteInputSchema,
    outputSchema: FindOfficialWebsiteOutputSchema,
  },
  async (input) => {
    const {output} = await findOfficialWebsitePrompt(input);
    return output!;
  }
);
