import type { AnalyzePhishingUrlExplanationOutput } from '@/ai/flows/analyze-phishing-url-explanation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, ShieldAlert, AlertTriangle, CheckCircle, Info } from 'lucide-react';

type RiskCardProps = {
  result: AnalyzePhishingUrlExplanationOutput;
};

const classificationStyles = {
  Safe: {
    icon: <ShieldCheck className="h-10 w-10 text-green-400" />,
    borderColor: 'border-green-400/30',
    textColor: 'text-green-400',
    progressClass: '[&>div]:bg-green-400',
    title: 'This URL appears to be Safe',
  },
  Suspicious: {
    icon: <ShieldAlert className="h-10 w-10 text-yellow-400" />,
    borderColor: 'border-yellow-400/30',
    textColor: 'text-yellow-400',
    progressClass: '[&>div]:bg-yellow-400',
    title: 'This URL is Suspicious',
  },
  Malicious: {
    icon: <AlertTriangle className="h-10 w-10 text-red-400" />,
    borderColor: 'border-red-400/30',
    textColor: 'text-red-400',
    progressClass: '[&>div]:bg-red-400',
    title: 'This URL is Malicious',
  },
};

export default function RiskCard({ result }: RiskCardProps) {
  const { classification, confidence, explanation, advice } = result;
  const styles = classificationStyles[classification];

  return (
    <Card className={`max-w-3xl mx-auto text-left transition-all duration-300 border-2 ${styles.borderColor} bg-card/50`}>
      <CardHeader>
        <div className="flex items-center gap-4">
          {styles.icon}
          <div>
            <CardTitle className={`text-2xl font-bold font-headline ${styles.textColor}`}>
              {styles.title}
            </CardTitle>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className={`border-none ${styles.textColor} text-sm`}>
                {classification}
              </Badge>
              <div className="w-40">
                <p className="text-xs text-muted-foreground mb-1">Confidence: {confidence.toFixed(0)}%</p>
                <Progress value={confidence} className={`h-1 ${styles.progressClass}`} />
              </div>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-lg text-primary-foreground">
            <Info className="w-5 h-5 text-accent" />
            Analysis
          </h3>
          <p className="mt-2 text-muted-foreground">{explanation}</p>
        </div>
        <div>
          <h3 className="flex items-center gap-2 font-semibold text-lg text-primary-foreground">
            <CheckCircle className="w-5 h-5 text-accent" />
            Recommendations
          </h3>
          <ul className="mt-2 space-y-2 text-muted-foreground list-disc list-inside">
            {advice.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
