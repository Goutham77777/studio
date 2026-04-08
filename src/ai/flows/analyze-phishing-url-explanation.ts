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
  prompt: `You are an expert cybersecurity analyst specialized in identifying phishing threats. Your task is to analyze a given URL and return a JSON object with your analysis.

Analyze the URL: {{{url}}}

Your response MUST be a valid JSON object. Do not include any text outside of the JSON object.

The JSON object must have the following structure:
{
  "classification": "<'Safe', 'Suspicious', or 'Malicious'>",
  "confidence": <A number between 0 and 100>,
  "explanation": "<A concise explanation of the classification>",
  "advice": ["<Actionable advice point 1>", "<Actionable advice point 2>"]
}

Based on your analysis, classify the URL. Provide a confidence percentage for your classification. Explain *why* it received that classification, detailing any specific risk factors. Finally, offer clear, actionable advice as a list of strings.`,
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
