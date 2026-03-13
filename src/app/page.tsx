import Header from '@/components/layout/header';
import PhishingAnalysis from '@/components/phishing-analysis';
import OfficialSiteFinder from '@/components/official-site-finder';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 md:py-16">
        <PhishingAnalysis />
        <Separator className="my-12 md:my-20 bg-border/40" />
        <OfficialSiteFinder />
      </main>
      <footer className="text-center p-6 text-muted-foreground text-sm">
        <p>Powered by Google Gemini. © 2024 Fake URL Detection. All rights reserved.</p>
      </footer>
    </div>
  );
}
