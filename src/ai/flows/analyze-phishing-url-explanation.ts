'use server';
/**
 * @fileOverview This flow analyzes a given URL, classifies it as Safe, Suspicious, or Malicious, and provides a concise explanation of the risks along with actionable advice.
 *
 * - analyzePhishingUrlExplanation - A function that handles the URL analysis and explanation process.
 * - AnalyzePhishingUrlExplanationInput - The input type for the analyzePhishingUrlExplanation function.
 * - AnalyzePhishingUrlExplanationOutput - The return type for the analyzePhishingUrlExplanation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePhishingUrlExplanationInputSchema = z.object({
  url: z.string().url().describe('The URL to be analyzed for phishing risks.'),
});
export type AnalyzePhishingUrlExplanationInput = z.infer<
  typeof AnalyzePhishingUrlExplanationInputSchema
>;

const AnalyzePhishingUrlExplanationOutputSchema = z.object({
  classification: z
    .enum(['Safe', 'Suspicious', 'Malicious'])
    .describe('The classification of the URL based on phishing risk.'),
  confidence: z
    .number()
    .min(0)
    .max(100)
    .describe('The confidence percentage of the classification.'),
  explanation: z
    .string()
    .describe('A concise explanation of why the URL is classified as such, highlighting specific risk factors.'),
  advice: z
    .array(z.string())
    .describe('Actionable advice for the user based on the analysis results.'),
});
export type AnalyzePhishingUrlExplanationOutput = z.infer<
  typeof AnalyzePhishingUrlExplanationOutputSchema
>;

export async function analyzePhishingUrlExplanation(
  input: AnalyzePhishingUrlExplanationInput
): Promise<AnalyzePhishingUrlExplanationOutput> {
  return analyzePhishingUrlExplanationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'phishingUrlExplanationPrompt',
  input: {schema: AnalyzePhishingUrlExplanationInputSchema},
  output: {schema: AnalyzePhishingUrlExplanationOutputSchema},
  prompt: `You are an expert cybersecurity analyst. Your task is to analyze the URL provided below and classify it based on its phishing risk.

URL to analyze: {{{url}}}

1.  **Classify the URL:** Determine if it is 'Safe', 'Suspicious', or 'Malicious'.
2.  **Confidence Score:** Provide a confidence percentage (0-100) for your classification.
3.  **Explanation:** Concisely explain the reasoning for your classification, highlighting specific risk factors found (e.g., suspicious subdomains, non-standard TLDs, known malicious patterns).
4.  **Advice:** Provide a list of clear, actionable advice for the user.

Your final output MUST be a single, valid JSON object and nothing else. The JSON object must conform to the following structure:
{
  "classification": "<'Safe', 'Suspicious', or 'Malicious'>",
  "confidence": <A number between 0 and 100>,
  "explanation": "<A concise explanation of the classification>",
  "advice": ["<Actionable advice point 1>", "<Actionable advice point 2>"]
}`,
});

const analyzePhishingUrlExplanationFlow = ai.defineFlow(
  {
    name: 'analyzePhishingUrlExplanationFlow',
    inputSchema: AnalyzePhishingUrlExplanationInputSchema,
    outputSchema: AnalyzePhishingUrlExplanationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
