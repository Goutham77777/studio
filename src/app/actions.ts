'use server';

import { z } from 'zod';
import {
  analyzePhishingUrlExplanation,
  AnalyzePhishingUrlExplanationOutput,
} from '@/ai/flows/analyze-phishing-url-explanation';
import {
  findOfficialWebsite,
  FindOfficialWebsiteOutput,
} from '@/ai/flows/find-official-website-flow';
import { safelistedDomains } from '@/lib/safelist';
import type { PhishingAnalysisState, SiteFinderState } from '@/lib/types';

const PhishingUrlSchema = z.string().url({ message: 'Please enter a valid URL.' });

export async function handlePhishingAnalysis(
  prevState: PhishingAnalysisState,
  formData: FormData
): Promise<PhishingAnalysisState> {
  const urlToValidate = formData.get('url');

  const validation = PhishingUrlSchema.safeParse(urlToValidate);
  if (!validation.success) {
    return { status: 'error', message: validation.error.errors[0].message, data: null };
  }
  const url = validation.data;

  try {
    const parsedUrl = new URL(url);
    const domain = parsedUrl.hostname.replace(/^www\./, '');

    if (safelistedDomains.has(domain)) {
      const safeResult: AnalyzePhishingUrlExplanationOutput = {
        classification: 'Safe',
        confidence: 100,
        explanation: `The domain '${domain}' is on our safelist of trusted websites.`,
        advice: ['No specific risks identified. Always practice safe browsing habits.'],
      };
      return { status: 'success', message: 'Analysis complete.', data: safeResult };
    }

    const result = await analyzePhishingUrlExplanation({ url });
    return { status: 'success', message: 'Analysis complete.', data: result };
  } catch (error) {
    console.error('Phishing analysis error:', error);
    return { status: 'error', message: 'An unexpected AI error occurred. Please try again.', data: null };
  }
}

const BrandNameSchema = z.string().min(2, { message: 'Please enter a brand name (at least 2 characters).' });

export async function handleOfficialSiteFinder(
  prevState: SiteFinderState,
  formData: FormData
): Promise<SiteFinderState> {
  const brandNameToValidate = formData.get('brandName');
  
  const validation = BrandNameSchema.safeParse(brandNameToValidate);
  if (!validation.success) {
    return { status: 'error', message: validation.error.errors[0].message, data: null };
  }
  const brandName = validation.data;

  try {
    const result = await findOfficialWebsite({ brandName });
    return { status: 'success', message: 'Search complete.', data: result };
  } catch (error) {
    console.error('Official site finder error:', error);
    return { status: 'error', message: 'An unexpected AI error occurred. Please try again.', data: null };
  }
}
