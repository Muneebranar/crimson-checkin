import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface CheckInLog {
  id: string;
  phoneNumber: string;
  countryCode: string;
  timestamp: Date;
  smsStatus?: 'sent' | 'delivered' | 'failed';
}

interface AdminLogViewProps {
  logs: CheckInLog[];
}

export const AdminLogView = ({ logs }: AdminLogViewProps) => {
  const formatPhoneNumber = (num: string) => {
    if (num.length === 10) {
      return `(${num.slice(0, 3)}) ${num.slice(3, 6)}-${num.slice(6, 10)}`;
    }
    return num;
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;
    
    const variants: Record<string, "default" | "secondary" | "destructive"> = {
      sent: "secondary",
      delivered: "default",
      failed: "destructive",
    };

    return (
      <Badge variant={variants[status] || "default"}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="p-8 min-h-screen">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-3xl font-bold">Check-In Log</CardTitle>
          <p className="text-muted-foreground">
            Recent customer check-ins and SMS status
          </p>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border overflow-hidden">
            <Table>
              <TableHeader className="bg-secondary">
                <TableRow>
                  <TableHead className="font-bold">Phone Number</TableHead>
                  <TableHead className="font-bold">Country Code</TableHead>
                  <TableHead className="font-bold">Timestamp</TableHead>
                  <TableHead className="font-bold">SMS Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No check-ins yet
                    </TableCell>
                  </TableRow>
                ) : (
                  logs.map((log) => (
                    <TableRow key={log.id} className="hover:bg-secondary/50">
                      <TableCell className="font-medium">
                        {formatPhoneNumber(log.phoneNumber)}
                      </TableCell>
                      <TableCell>{log.countryCode}</TableCell>
                      <TableCell>{formatTimestamp(log.timestamp)}</TableCell>
                      <TableCell>{getStatusBadge(log.smsStatus)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {logs.length > 0 && (
            <div className="mt-4 text-sm text-muted-foreground">
              Total check-ins: {logs.length}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
