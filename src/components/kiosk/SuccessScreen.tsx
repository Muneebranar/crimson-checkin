import { useEffect } from "react";
import { CheckCircle2 } from "lucide-react";

interface SuccessScreenProps {
  phoneNumber: string;
  countryCode: string;
  points?: number;
  onReset: () => void;
  autoResetDelay?: number;
}

export const SuccessScreen = ({ 
  phoneNumber, 
  countryCode, 
  points, 
  onReset, 
  autoResetDelay = 5000 
}: SuccessScreenProps) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onReset();
    }, autoResetDelay);

    return () => clearTimeout(timer);
  }, [onReset, autoResetDelay]);

  const formatPhoneNumber = (num: string) => {
    if (num.length === 10) {
      return `(${num.slice(0, 3)}) ${num.slice(3, 6)}-${num.slice(6, 10)}`;
    }
    return num;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-slide-down">
      {/* Success Icon */}
      <div className="mb-12 animate-success">
        <CheckCircle2 
          className="h-40 w-40 text-accent animate-glow" 
          strokeWidth={2}
        />
      </div>

      {/* Success Message */}
      <h1 className="text-5xl md:text-6xl font-bold text-center mb-6 bg-gradient-to-r from-accent to-foreground bg-clip-text text-transparent">
        Check-in Successful!
      </h1>

      <p className="text-2xl md:text-3xl text-muted-foreground text-center mb-8">
        Thank you for your visit
      </p>

      {/* Phone Number Confirmation */}
      <div className="bg-secondary px-8 py-4 rounded-xl border border-primary mb-8">
        <p className="text-xl text-muted-foreground">
          Checked in with:
        </p>
        <p className="text-3xl font-bold text-foreground">
          {countryCode} {formatPhoneNumber(phoneNumber)}
        </p>
      </div>

      {/* Points Display (Optional) */}
      {points !== undefined && (
        <div className="bg-gradient-to-br from-primary to-accent px-12 py-6 rounded-2xl shadow-[0_0_40px_hsl(var(--kiosk-red-glow)/0.5)] mb-8">
          <p className="text-xl text-primary-foreground mb-2 text-center">
            Your Rewards Balance
          </p>
          <p className="text-6xl font-bold text-primary-foreground text-center">
            {points} Points
          </p>
        </div>
      )}

      {/* Auto-reset Notice */}
      <p className="text-lg text-muted-foreground mt-8 animate-pulse">
        Returning to welcome screen...
      </p>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50" />
    </div>
  );
};
