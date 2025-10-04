import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NumericKeypad } from "./NumericKeypad";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface PhoneEntryScreenProps {
  onSubmit: (phone: string, countryCode: string) => void;
  onBack: () => void;
}

export const PhoneEntryScreen = ({
  onSubmit,
  onBack,
}: PhoneEntryScreenProps) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+1");

  const handleNumberClick = (num: string) => {
    if (phoneNumber.length < 10) {
      setPhoneNumber((prev) => prev + num);
    }
  };

  const handleClear = () => {
    setPhoneNumber("");
  };

  const handleBackspace = () => {
    setPhoneNumber((prev) => prev.slice(0, -1));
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
    <div className="flex flex-col md:flex-row h-screen bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white">
      {/* Left Side - Image Section */}
      <div className="hidden md:flex md:w-2/5 lg:w-1/2 bg-gray-800 items-center justify-center p-4">
        <div className="max-w-md w-full h-56 bg-gradient-to-br from-red-600 to-red-800 rounded-xl flex items-center justify-center shadow-2xl border border-red-400">
          <div className="text-center p-4">
            <h1 className="text-2xl lg:text-3xl font-bold text-white mb-3 tracking-wider">
              BOTTLECAPALLEY
            </h1>
            <div className="space-y-1 text-white/90">
              <p className="text-lg font-semibold">CHEEK IN</p>
              <p className="text-base">CHOUSE GRILL</p>
              <div className="my-2 border-t border-white/30 pt-2">
                <p className="text-xl font-bold text-yellow-300">EARN REWARDS</p>
                <p className="text-xs mt-1">Every Visit Counts!</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Phone Entry Form */}
      <div className="flex-1 flex flex-col px-3 py-4 h-full">
        {/* Header */}
        <h2 className="text-lg md:text-xl font-bold text-center mb-3">
          Enter Your Phone Number
        </h2>

        {/* Country Code */}
        <div className="mb-3 text-center">
          <Select value={countryCode} onValueChange={setCountryCode}>
            <SelectTrigger className="w-24 h-9 text-sm mx-auto bg-gray-800 border border-red-500 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="+1">🇺🇸 +1</SelectItem>
              <SelectItem value="+44">🇬🇧 +44</SelectItem>
              <SelectItem value="+91">PK +92</SelectItem>
              <SelectItem value="+86">🇨🇳 +86</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Phone Display */}
        <div className="flex justify-center mb-4">
          <div className="text-xl font-bold tracking-wider bg-gray-900 px-4 py-3 rounded-lg border border-red-500 text-center w-full max-w-[280px]">
            {formatPhoneNumber(phoneNumber) || "(_ _ _) _ _ _ - _ _ _ _"}
          </div>
        </div>

        {/* Middle Section → Keypad + Buttons */}
        <div className="flex flex-col flex-1 justify-between items-center">
          {/* Keypad (smaller) */}
          <div className="scale-90">
            <NumericKeypad
              onNumberClick={handleNumberClick}
              onClear={handleClear}
              onBackspace={handleBackspace}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-2 mb-2 w-full max-w-xs">
            <Button
              variant="secondary"
              size="sm"
              onClick={onBack}
              className="flex-1 text-sm bg-gray-700 hover:bg-gray-600 h-10"
            >
              Back
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={handleSubmit}
              disabled={phoneNumber.length !== 10}
              className="flex-1 text-sm bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed h-10"
            >
              Check In
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
