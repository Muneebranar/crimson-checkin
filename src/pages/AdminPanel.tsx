import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusinesses } from '@/contexts/BusinessContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, Plus, Edit, Trash2, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Business } from '@/types/business';

const AdminPanel = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { businesses, addBusiness, updateBusiness, deleteBusiness, logs } = useBusinesses();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    logoUrl: '',
    twilioNumber: '',
    rewardPoints: 1,
  });

  useEffect(() => {
    const auth = sessionStorage.getItem('admin_authenticated');
    if (auth !== 'true') {
      navigate('/admin/login');
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_authenticated');
    toast({
      title: 'Logged out',
      description: 'You have been logged out successfully',
    });
    navigate('/admin/login');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingBusiness) {
      updateBusiness(editingBusiness.id, formData);
      toast({
        title: 'Business updated',
        description: `${formData.name} has been updated successfully`,
      });
    } else {
      addBusiness(formData);
      toast({
        title: 'Business created',
        description: `${formData.name} has been created successfully`,
      });
    }
    
    setIsDialogOpen(false);
    resetForm();
  };

  const handleEdit = (business: Business) => {
    setEditingBusiness(business);
    setFormData({
      name: business.name,
      slug: business.slug,
      logoUrl: business.logoUrl,
      twilioNumber: business.twilioNumber || '',
      rewardPoints: business.rewardPoints,
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      deleteBusiness(id);
      toast({
        title: 'Business deleted',
        description: `${name} has been deleted`,
      });
    }
  };

  const resetForm = () => {
    setEditingBusiness(null);
    setFormData({
      name: '',
      slug: '',
      logoUrl: '',
      twilioNumber: '',
      rewardPoints: 1,
    });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary to-background p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-foreground to-accent bg-clip-text text-transparent">
              Admin Panel
            </h1>
            <p className="text-muted-foreground mt-2">Manage your kiosk businesses</p>
          </div>
          <Button onClick={handleLogout} variant="outline" className="gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>

        <Tabs defaultValue="businesses" className="space-y-6">
          <TabsList className="bg-secondary">
            <TabsTrigger value="businesses">Businesses</TabsTrigger>
            <TabsTrigger value="logs">Check-in Logs</TabsTrigger>
          </TabsList>

          <TabsContent value="businesses" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Businesses</CardTitle>
                    <CardDescription>Manage all kiosk businesses</CardDescription>
                  </div>
                  <Dialog open={isDialogOpen} onOpenChange={(open) => {
                    setIsDialogOpen(open);
                    if (!open) resetForm();
                  }}>
                    <DialogTrigger asChild>
                      <Button variant="kiosk" className="gap-2">
                        <Plus className="h-4 w-4" />
                        Add Business
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="bg-card border-border">
                      <DialogHeader>
                        <DialogTitle>
                          {editingBusiness ? 'Edit Business' : 'Add New Business'}
                        </DialogTitle>
                        <DialogDescription>
                          Configure your kiosk business settings
                        </DialogDescription>
                      </DialogHeader>
                      <form onSubmit={handleSubmit}>
                        <div className="space-y-4 py-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Business Name *</Label>
                            <Input
                              id="name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="e.g., Bottlecap Alley"
                              required
                              className="bg-input border-border"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="slug">URL Slug *</Label>
                            <Input
                              id="slug"
                              value={formData.slug}
                              onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') })}
                              placeholder="e.g., bottlecap-alley"
                              required
                              className="bg-input border-border"
                            />
                            <p className="text-xs text-muted-foreground">
                              Kiosk URL: /kiosk/{formData.slug || 'your-slug'}
                            </p>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="logoUrl">Logo URL *</Label>
                            <Input
                              id="logoUrl"
                              value={formData.logoUrl}
                              onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                              placeholder="https://example.com/logo.png"
                              required
                              className="bg-input border-border"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="twilioNumber">Twilio Number (Optional)</Label>
                            <Input
                              id="twilioNumber"
                              value={formData.twilioNumber}
                              onChange={(e) => setFormData({ ...formData, twilioNumber: e.target.value })}
                              placeholder="+1234567890"
                              className="bg-input border-border"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="rewardPoints">Reward Points per Check-in</Label>
                            <Input
                              id="rewardPoints"
                              type="number"
                              min="1"
                              value={formData.rewardPoints}
                              onChange={(e) => setFormData({ ...formData, rewardPoints: parseInt(e.target.value) })}
                              className="bg-input border-border"
                            />
                          </div>
                        </div>
                        <DialogFooter>
                          <Button type="submit" variant="kiosk">
                            {editingBusiness ? 'Update' : 'Create'} Business
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead>Name</TableHead>
                      <TableHead>Slug</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead>Kiosk URL</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {businesses.map((business) => (
                      <TableRow key={business.id} className="border-border">
                        <TableCell className="font-medium">{business.name}</TableCell>
                        <TableCell className="text-muted-foreground">{business.slug}</TableCell>
                        <TableCell>{business.rewardPoints}</TableCell>
                        <TableCell>
                          <a
                            href={`/kiosk/${business.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-primary hover:underline"
                          >
                            /kiosk/{business.slug}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </TableCell>
                        <TableCell className="text-right space-x-2">
                          <Button
                            onClick={() => handleEdit(business)}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => handleDelete(business.id, business.name)}
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs" className="space-y-4">
            <Card className="border-border bg-card">
              <CardHeader>
                <CardTitle>Check-in Logs</CardTitle>
                <CardDescription>View all customer check-ins across all businesses</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow className="border-border">
                      <TableHead>Business</TableHead>
                      <TableHead>Phone Number</TableHead>
                      <TableHead>Country Code</TableHead>
                      <TableHead>Timestamp</TableHead>
                      <TableHead>SMS Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.map((log) => {
                      const business = businesses.find(b => b.id === log.businessId);
                      return (
                        <TableRow key={log.id} className="border-border">
                          <TableCell className="font-medium">{business?.name || 'Unknown'}</TableCell>
                          <TableCell>{log.phoneNumber}</TableCell>
                          <TableCell>{log.countryCode}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(log.timestamp).toLocaleString()}
                          </TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                              log.smsStatus === 'delivered' ? 'bg-green-500/20 text-green-400' :
                              log.smsStatus === 'sent' ? 'bg-blue-500/20 text-blue-400' :
                              'bg-red-500/20 text-red-400'
                            }`}>
                              {log.smsStatus || 'pending'}
                            </span>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                    {logs.length === 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                          No check-ins yet
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminPanel;
