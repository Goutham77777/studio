'use client';

import { useEffect } from 'react';
import { useFormState } from 'react-dom';
import { handleOfficialSiteFinder } from '@/app/actions';
import type { SiteFinderState } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { SubmitButton } from './submit-button';
import { Link as LinkIcon, ExternalLink, CheckCircle } from 'lucide-react';

const initialState: SiteFinderState = {
  status: 'idle',
  message: null,
  data: null,
};

export default function OfficialSiteFinder() {
  const [state, formAction] = useFormState(handleOfficialSiteFinder, initialState);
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
    <section>
      <div className="text-center mb-8">
        <h3 className="text-3xl md:text-4xl font-bold font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary-foreground to-muted-foreground">
          Official Site Finder
        </h3>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          Lost? Enter a brand or service name and let our AI find the verified official website for you.
        </p>
      </div>
      <Card className="max-w-2xl mx-auto bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 font-headline">
            <LinkIcon className="w-5 h-5 text-accent" />
            AI-Powered Search
          </CardTitle>
          <CardDescription>
            Enter a brand name to find its official website.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="flex items-center gap-2">
            <Input
              name="brandName"
              placeholder="e.g., Firebase"
              required
              className="bg-background/80"
            />
            <SubmitButton loadingText="Searching...">
              Find Site
            </SubmitButton>
          </form>
           {state.status === 'error' && state.message && (
            <p className="mt-2 text-sm text-destructive">{state.message}</p>
           )}
          {state.status === 'success' && state.data && (
            <div className="mt-6 p-4 rounded-lg bg-background/50 border border-border">
              <p className="text-sm text-muted-foreground">Verified Official Website:</p>
              <a 
                href={state.data.officialWebsite} 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-lg font-semibold text-accent hover:underline"
              >
                {state.data.officialWebsite}
                <ExternalLink className="w-4 h-4" />
              </a>
              <div className="mt-3 text-sm text-muted-foreground space-y-1">
                 <p className='flex items-center gap-1'><CheckCircle className="w-4 h-4 text-green-400" /> Confidence: {state.data.confidenceScore}%</p>
                 <p>{state.data.explanation}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
