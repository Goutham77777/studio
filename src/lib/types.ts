import type { AnalyzePhishingUrlExplanationOutput } from '@/ai/flows/analyze-phishing-url-explanation';
import type { FindOfficialWebsiteOutput } from '@/ai/flows/find-official-website-flow';

type FormStatus = 'idle' | 'success' | 'error';

export type PhishingAnalysisState = {
  status: FormStatus;
  message: string | null;
  data: AnalyzePhishingUrlExplanationOutput | null;
};

export type SiteFinderState = {
  status: FormStatus;
  message: string | null;
  data: FindOfficialWebsiteOutput | null;
};
