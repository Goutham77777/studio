import { Shield } from 'lucide-react';

export default function Header() {
  return (
    <header className="w-full border-b border-border/40 backdrop-blur-sm sticky top-0 z-10">
      <div className="container mx-auto flex items-center gap-3 h-16 px-4">
        <Shield className="w-7 h-7 text-primary" />
        <h1 className="text-xl font-bold font-headline">
          Fake URL Detection
        </h1>
      </div>
    </header>
  );
}
