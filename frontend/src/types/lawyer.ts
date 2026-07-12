export interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  areas: string[];
  rating: number;
  reviewCount: number;
  consultationFee: number;
  verified: boolean;
  avatar?: string;
  bio?: string;
  experience?: number;
  languages?: string[];
  city?: string;
  state?: string;
}

export interface BookingSlot {
  date: string;
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  lawyerId: string;
  userId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  meetLink?: string;
}
