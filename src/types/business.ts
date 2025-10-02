export interface Business {
  id: string;
  name: string;
  slug: string;
  logoUrl: string;
  twilioNumber?: string;
  rewardPoints: number;
  createdAt: string;
}

export interface CheckInLog {
  id: string;
  businessId: string;
  phoneNumber: string;
  countryCode: string;
  timestamp: Date;
  smsStatus?: 'sent' | 'delivered' | 'failed';
}
