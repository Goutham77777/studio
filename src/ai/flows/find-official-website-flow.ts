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
  prompt: `You are an expert web-search analyst. Your task is to find the official website for a given brand or service name and return it as a JSON object.

Analyze the brand name: {{{brandName}}}

Your response MUST be a valid JSON object. Do not include any text outside of the JSON object.

The JSON object must have the following structure:
{
  "officialWebsite": "<The verified official website URL>",
  "confidenceScore": <A number between 0 and 100>,
  "explanation": "<A brief explanation of how you verified the website>"
}

Consider these factors when determining the official website:
- Domain name relevance (e.g., brandname.com)
- Use of HTTPS
- Official-looking content and branding
- Presence on official social media profiles or Wikipedia
- Avoidance of unofficial fan sites, blogs, or review sites.

Example for brandName "Next.js":
{
  "officialWebsite": "https://nextjs.org",
  "confidenceScore": 100,
  "explanation": "The domain nextjs.org is the widely recognized and official domain for the Next.js framework, linked from Vercel's main site and official documentation."
}

Now, provide the JSON object for the brand name provided.`,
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
