import { Button } from "@/components/ui/button";

interface WelcomeScreenProps {
  businessName: string;
  logoUrl?: string;
  onStart: () => void;
}

export const WelcomeScreen = ({ businessName, logoUrl, onStart }: WelcomeScreenProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-slide-down">
      {/* Logo Section */}
      <div className="mb-12 animate-glow">
        {logoUrl ? (
          <img 
            src={logoUrl} 
            alt={`${businessName} logo`}
            className="h-32 w-auto object-contain"
          />
        ) : (
          <div className="h-32 w-32 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-5xl font-bold text-primary-foreground">
              {businessName.charAt(0).toUpperCase()}
            </span>
          </div>
        )}
      </div>

      {/* Welcome Message */}
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-6 bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
        Welcome to {businessName}
      </h1>

      {/* Instructions */}
      <p className="text-2xl md:text-3xl text-muted-foreground text-center mb-16 max-w-2xl">
        Enter your phone number to check in
      </p>

      {/* Start Button */}
      <Button 
        variant="kiosk" 
        size="kiosk"
        onClick={onStart}
        className="shadow-[0_0_40px_hsl(var(--kiosk-red-glow)/0.4)]"
      >
        Get Started
      </Button>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
    </div>
  );
};
