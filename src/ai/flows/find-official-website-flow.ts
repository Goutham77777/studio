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
  prompt: `You are an expert web-search analyst. Your task is to find the official website for a given brand or service name.

Brand Name: {{{brandName}}}

1.  **Identify:** Find the most likely official website URL. Consider factors like domain relevance (e.g., brandname.com), HTTPS usage, and official branding. Avoid unofficial fan sites, blogs, or review sites.
2.  **Verify:** Briefly explain how you verified the website is official (e.g., linked from official social media, Wikipedia, or a parent company site).
3.  **Confidence Score:** Provide a confidence score (0-100) for your identification.

Your final output MUST be a single, valid JSON object and nothing else. Do not include any introductory text or explanation outside of the JSON. The JSON object must conform to the following structure, using the example as a guide:

Example:
{
  "officialWebsite": "https://nextjs.org",
  "confidenceScore": 100,
  "explanation": "The domain nextjs.org is the widely recognized and official domain for the Next.js framework, linked from Vercel's main site and official documentation."
}`,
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
