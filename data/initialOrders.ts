export interface OrderItem {
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  finish?: string;
  lid?: string;
}

export interface Order {
  id: string; // e.g. STE-1042
  createdAt: string; // ISO or YYYY-MM-DD HH:mm
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  items: OrderItem[];
  totalPieces: number;
  totalAmount: number;
  paymentMethod: 'Razorpay' | 'WhatsApp / Bank Transfer';
  paymentStatus: 'Paid' | 'Pending Verification';
  orderStatus: 'New Order' | 'In Production' | 'Dispatched (Bilty)' | 'Delivered';
  biltyNumber?: string;
  transporterName?: string;
}

// Initial empty orders list - real orders appear live as customers order on website
export const INITIAL_ORDERS: Order[] = [];
