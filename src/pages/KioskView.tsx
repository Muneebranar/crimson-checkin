import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useBusinesses } from "@/contexts/BusinessContext";
import { WelcomeScreen } from "@/components/kiosk/WelcomeScreen";
import { PhoneEntryScreen } from "@/components/kiosk/PhoneEntryScreen";
import { SuccessScreen } from "@/components/kiosk/SuccessScreen";
import { Button } from "@/components/ui/button";
import { Settings } from "lucide-react";
import { Business } from "@/types/business";

type Screen = 'welcome' | 'phone-entry' | 'success';

const KioskView = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { getBusinessBySlug, addLog } = useBusinesses();
  const [business, setBusiness] = useState<Business | null>(null);
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [checkInData, setCheckInData] = useState<{ phone: string; countryCode: string } | null>(null);

  useEffect(() => {
    if (slug) {
      const foundBusiness = getBusinessBySlug(slug);
      if (foundBusiness) {
        setBusiness(foundBusiness);
      } else {
        navigate('/');
      }
    }
  }, [slug, getBusinessBySlug, navigate]);

  const handleStart = () => {
    setCurrentScreen('phone-entry');
  };

  const handlePhoneSubmit = (phone: string, countryCode: string) => {
    if (business) {
      addLog({
        businessId: business.id,
        phoneNumber: phone,
        countryCode,
        timestamp: new Date(),
        smsStatus: 'sent',
      });
      setCheckInData({ phone, countryCode });
      setCurrentScreen('success');
    }
  };

  const handleBack = () => {
    setCurrentScreen('welcome');
  };

  const handleReset = () => {
    setCheckInData(null);
    setCurrentScreen('welcome');
  };

  if (!business) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background via-secondary to-background">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">Loading kiosk...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      {/* Admin Toggle Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => navigate('/admin/login')}
        className="absolute top-4 right-4 z-50 opacity-30 hover:opacity-100 transition-opacity"
      >
        <Settings className="h-6 w-6" />
      </Button>

      {/* Screen Rendering */}
      {currentScreen === 'welcome' ? (
        <WelcomeScreen
          businessName={business.name}
          logoUrl={business.logoUrl}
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
          points={business.rewardPoints}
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

export default KioskView;
