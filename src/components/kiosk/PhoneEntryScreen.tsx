import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NumericKeypad } from "./NumericKeypad";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface PhoneEntryScreenProps {
  onSubmit: (phone: string, countryCode: string) => void;
  onBack: () => void;
}

export const PhoneEntryScreen = ({ onSubmit, onBack }: PhoneEntryScreenProps) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+1");

  const handleNumberClick = (num: string) => {
    if (phoneNumber.length < 10) {
      setPhoneNumber(prev => prev + num);
    }
  };

  const handleClear = () => {
    setPhoneNumber("");
  };

  const handleBackspace = () => {
    setPhoneNumber(prev => prev.slice(0, -1));
  };

  const handleSubmit = () => {
    if (phoneNumber.length === 10) {
      onSubmit(phoneNumber, countryCode);
    }
  };

  const formatPhoneNumber = (num: string) => {
    if (num.length === 0) return "";
    if (num.length <= 3) return `(${num}`;
    if (num.length <= 6) return `(${num.slice(0, 3)}) ${num.slice(3)}`;
    return `(${num.slice(0, 3)}) ${num.slice(3, 6)}-${num.slice(6, 10)}`;
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 animate-slide-up">
      {/* Header */}
      <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
        Enter Your Phone Number
      </h2>

      {/* Country Code Selector */}
      <div className="mb-8">
        <label className="block text-sm text-muted-foreground mb-2 text-center">
          Country Code
        </label>
        <Select value={countryCode} onValueChange={setCountryCode}>
          <SelectTrigger className="w-40 h-14 text-xl bg-secondary border-border">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-secondary border-border">
            <SelectItem value="+1" className="text-lg">🇺🇸 +1</SelectItem>
            <SelectItem value="+44" className="text-lg">🇬🇧 +44</SelectItem>
            <SelectItem value="+91" className="text-lg">🇮🇳 +91</SelectItem>
            <SelectItem value="+86" className="text-lg">🇨🇳 +86</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Phone Number Display */}
      <div className="mb-12 min-h-[100px] flex items-center justify-center">
        <div className="text-5xl md:text-6xl font-bold tracking-wider bg-secondary px-12 py-6 rounded-2xl border-2 border-primary animate-glow">
          {formatPhoneNumber(phoneNumber) || "(_ _ _) _ _ _ - _ _ _ _"}
        </div>
      </div>

      {/* Keypad */}
      <div className="mb-8">
        <NumericKeypad
          onNumberClick={handleNumberClick}
          onClear={handleClear}
          onBackspace={handleBackspace}
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-6 mt-8">
        <Button
          variant="secondary"
          size="kiosk"
          onClick={onBack}
          className="min-w-[200px]"
        >
          Back
        </Button>
        <Button
          variant="kiosk"
          size="kiosk"
          onClick={handleSubmit}
          disabled={phoneNumber.length !== 10}
          className="min-w-[200px] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Check In
        </Button>
      </div>
    </div>
  );
};
