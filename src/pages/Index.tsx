import { useNavigate } from "react-router-dom";
import { useBusinesses } from "@/contexts/BusinessContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Store, ShieldCheck, ExternalLink } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { businesses } = useBusinesses();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center space-y-6 mb-16 animate-slide-down">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
            Loyalty Kiosk System
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Multi-business check-in kiosk with customer loyalty tracking
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          <Card className="border-border bg-card hover:shadow-[0_0_40px_hsl(var(--primary)/0.2)] transition-all cursor-pointer" onClick={() => navigate('/admin/login')}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-primary/20">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle>Admin Panel</CardTitle>
                  <CardDescription>Manage businesses and view logs</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Button variant="kiosk" className="w-full">
                Access Admin Panel
              </Button>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-accent/20">
                  <Store className="h-8 w-8 text-accent" />
                </div>
                <div>
                  <CardTitle>Kiosks</CardTitle>
                  <CardDescription>{businesses.length} business{businesses.length !== 1 ? 'es' : ''} configured</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Select a kiosk to view its check-in interface
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Business Kiosks */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Available Kiosks</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {businesses.map((business) => (
              <Card key={business.id} className="border-border bg-card hover:shadow-[0_0_30px_hsl(var(--accent)/0.2)] transition-all">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {business.logoUrl ? (
                      <img 
                        src={business.logoUrl} 
                        alt={business.name}
                        className="h-12 w-12 rounded object-cover"
                      />
                    ) : (
                      <div className="h-12 w-12 rounded bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <span className="text-xl font-bold text-primary-foreground">
                          {business.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div className="flex-1">
                      <CardTitle className="text-lg">{business.name}</CardTitle>
                      <CardDescription className="text-sm">{business.rewardPoints} points per check-in</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    className="w-full gap-2"
                    onClick={() => navigate(`/kiosk/${business.slug}`)}
                  >
                    Open Kiosk
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            🔒 Demo mode - Data stored in browser localStorage
          </p>
        </div>
      </div>

      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>
    </div>
  );
};

export default Index;
