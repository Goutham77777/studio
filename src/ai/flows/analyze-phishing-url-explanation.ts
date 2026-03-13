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
  prompt: `You are an expert cybersecurity analyst specialized in identifying phishing threats and providing clear, actionable advice.

Analyze the provided URL for potential phishing risks. Based on your analysis, classify the URL as 'Safe', 'Suspicious', or 'Malicious'. Provide a confidence percentage for your classification. Crucially, explain in a concise, human-readable manner *why* it received that classification, detailing any specific risk factors you identify.

Finally, offer clear, actionable advice to the user on how to protect themselves based on your findings. Present the advice as a list of distinct points.

URL to analyze: {{{url}}}`,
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
