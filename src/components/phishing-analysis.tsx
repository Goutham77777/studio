'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { handlePhishingAnalysis } from '@/app/actions';
import type { PhishingAnalysisState } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { SubmitButton } from '@/components/submit-button';
import RiskCard from './risk-card';

const initialState: PhishingAnalysisState = {
  status: 'idle',
  message: null,
  data: null,
};

export default function PhishingAnalysis() {
  const [state, formAction] = useFormState(handlePhishingAnalysis, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.status === 'error' && state.message) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <section className="text-center">
      <h2 className="text-3xl md:text-5xl font-bold font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary-foreground to-muted-foreground">
        Real-Time Phishing Detection
      </h2>
      <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
        Enter any URL to instantly analyze its safety. Our AI scans for threats, keeping you secure from malicious links.
      </p>

      <form action={formAction} className="mt-8 max-w-2xl mx-auto">
        <div className="group relative transition-all duration-300 focus-within:shadow-[0_0_20px_0px_hsl(var(--accent)/0.3)] rounded-lg">
          <div className="absolute top-1/2 -translate-y-1/2 left-4">
            <Search className="w-5 h-5 text-muted-foreground" />
          </div>
          <Input
            type="url"
            name="url"
            placeholder="https://example.com"
            required
            className="h-14 pl-12 pr-32 text-base bg-background/80 focus:ring-accent focus:ring-2"
          />
          <div className="absolute top-1/2 -translate-y-1/2 right-2">
            <SubmitButton size="lg" className="px-5" loadingText='Analyzing...'>
              Analyze URL
            </SubmitButton>
          </div>
        </div>
        {state.status === 'error' && state.message && (
          <p className="mt-2 text-sm text-destructive">{state.message}</p>
        )}
      </form>

      <div className="mt-8">
        {state.status === 'success' && state.data && (
          <RiskCard result={state.data} />
        )}
      </div>
    </section>
  );
}
