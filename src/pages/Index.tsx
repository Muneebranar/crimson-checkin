import { useState } from "react";
import { WelcomeScreen } from "@/components/kiosk/WelcomeScreen";
import { PhoneEntryScreen } from "@/components/kiosk/PhoneEntryScreen";
import { SuccessScreen } from "@/components/kiosk/SuccessScreen";
import { AdminLogView } from "@/components/kiosk/AdminLogView";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";

type Screen = 'welcome' | 'phone-entry' | 'success' | 'admin';

interface CheckInLog {
  id: string;
  phoneNumber: string;
  countryCode: string;
  timestamp: Date;
  smsStatus?: 'sent' | 'delivered' | 'failed';
}

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [checkInData, setCheckInData] = useState<{ phone: string; countryCode: string } | null>(null);
  const [logs, setLogs] = useState<CheckInLog[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);

  // Customizable business settings
  const businessConfig = {
    name: "Loyalty Rewards",
    logoUrl: undefined, // Set to URL or leave undefined for default
    rewardPoints: 150, // Example points to display
  };

  const handleStart = () => {
    setCurrentScreen('phone-entry');
  };

  const handlePhoneSubmit = (phone: string, countryCode: string) => {
    // Create new log entry
    const newLog: CheckInLog = {
      id: `${Date.now()}-${phone}`,
      phoneNumber: phone,
      countryCode,
      timestamp: new Date(),
      smsStatus: 'sent', // Simulate SMS status
    };

    setLogs(prev => [newLog, ...prev]);
    setCheckInData({ phone, countryCode });
    setCurrentScreen('success');
  };

  const handleBack = () => {
    setCurrentScreen('welcome');
  };

  const handleReset = () => {
    setCheckInData(null);
    setCurrentScreen('welcome');
  };

  const toggleAdmin = () => {
    setShowAdmin(!showAdmin);
    if (!showAdmin) {
      setCurrentScreen('admin');
    } else {
      setCurrentScreen('welcome');
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-background via-[hsl(var(--kiosk-bg-secondary))] to-background">
      {/* Admin Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleAdmin}
        className="absolute top-4 right-4 z-50 opacity-30 hover:opacity-100 transition-opacity"
      >
        <Settings className="h-6 w-6" />
      </Button>

      {/* Screen Rendering */}
      {currentScreen === 'admin' ? (
        <AdminLogView logs={logs} />
      ) : currentScreen === 'welcome' ? (
        <WelcomeScreen
          businessName={businessConfig.name}
          logoUrl={businessConfig.logoUrl}
          onStart={handleStart}
        />
      ) : currentScreen === 'phone-entry' ? (
        <PhoneEntryScreen
          onSubmit={handlePhoneSubmit}
          onBack={handleBack}
        />
      ) : currentScreen === 'success' && checkInData ? (
        <SuccessScreen
          phoneNumber={checkInData.phone}
          countryCode={checkInData.countryCode}
          points={businessConfig.rewardPoints}
          onReset={handleReset}
          autoResetDelay={5000}
        />
      ) : null}

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default Index;
