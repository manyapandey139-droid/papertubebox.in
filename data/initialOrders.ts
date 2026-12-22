export interface OrderItem {
  name: string;
  size: string;
  quantity: number;
  unitPrice: number;
  finish?: string;
  lid?: string;
}

export interface Order {
  id: string; // e.g. PTB-1042
  createdAt: string; // YYYY-MM-DD HH:mm
  customerName: string;
  phone: string;
  countryCode?: string;
  pricingRegion?: 'india' | 'export';
  email?: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  gstin?: string;
  items: OrderItem[];
  totalPieces: number;
  subtotalAmount: number;
  gstRate: number; // 18
  gstAmount: number;
  totalAmount: number; // Grand Total incl. 18% GST
  paymentMethod: 'Razorpay' | 'WhatsApp / Bank Transfer';
  paymentStatus: 'Paid' | 'Pending Verification';
  razorpayPaymentId?: string;
  razorpayOrderId?: string;
  orderStatus: 'New Order' | 'In Production' | 'Dispatched (Bilty)' | 'Delivered';
  biltyNumber?: string;
  transporterName?: string;
  shippingPartner?: string;
  trackingUrl?: string;
  dispatchAttachment?: string;
  dispatchAttachmentName?: string;
}

// Initial empty orders list - real orders appear live as customers place orders on the website
export const INITIAL_ORDERS: Order[] = [];
