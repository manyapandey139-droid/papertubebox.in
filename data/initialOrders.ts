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
  createdAt: string;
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

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'STE-1088',
    createdAt: '2026-11-05 14:30',
    customerName: 'Aarav Singhania (Vedic Fragrance)',
    phone: '+91 98201 44521',
    email: 'aarav@vedicfragrance.in',
    address: 'Plot 42, Udyog Vihar Phase 4',
    city: 'Gurugram',
    state: 'Haryana',
    pincode: '122015',
    gstin: '06AAACV1234F1Z1',
    items: [
      {
        name: 'Dhoopbatti Boxes (Royal Maroon Matte)',
        size: '60 mm Dia x 6 Inch H',
        quantity: 2000,
        unitPrice: 10,
        finish: 'Matte Lamination with Gold Rim',
        lid: 'Gold Metal Lid',
      },
    ],
    totalPieces: 2000,
    totalAmount: 20000,
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    orderStatus: 'In Production',
    biltyNumber: '',
    transporterName: 'VRL Logistics',
  },
  {
    id: 'STE-1087',
    createdAt: '2026-11-04 18:15',
    customerName: 'Rohan Mehra (Nutty Crunch Dry Fruits)',
    phone: '+91 94150 88219',
    email: 'rohan@nuttycrunch.com',
    address: 'Godown 12, APMC Market, Vashi',
    city: 'Navi Mumbai',
    state: 'Maharashtra',
    pincode: '400703',
    gstin: '27AABCN9876K1Z8',
    items: [
      {
        name: 'Easy-Open (EoE) Canisters with PP Cap',
        size: '76 mm Dia x 160 mm H (500g)',
        quantity: 1500,
        unitPrice: 15,
        finish: 'Custom CMYK Print + Alu Barrier',
        lid: 'Aluminium EoE Ring + Clear PP Cap',
      },
    ],
    totalPieces: 1500,
    totalAmount: 22500,
    paymentMethod: 'Razorpay',
    paymentStatus: 'Paid',
    orderStatus: 'Dispatched (Bilty)',
    biltyNumber: 'KAN-94821',
    transporterName: 'TCI Freight Kanpur',
  },
  {
    id: 'STE-1086',
    createdAt: '2026-11-04 11:20',
    customerName: 'Pooja Agarwal (Organic Tea Estate)',
    phone: '+91 97112 30981',
    email: 'pooja@organictea.in',
    address: 'Near Tea Board, Camac Street',
    city: 'Kolkata',
    state: 'West Bengal',
    pincode: '700016',
    gstin: '19AAACP4455Q1Z3',
    items: [
      {
        name: 'Tea Packaging Caddies (Forest Green)',
        size: '65 mm Dia x 5.5 Inch H',
        quantity: 1000,
        unitPrice: 15,
        finish: 'Matte Green with Foil Stamping',
        lid: 'Airtight Gold Metal Lid',
      },
    ],
    totalPieces: 1000,
    totalAmount: 15000,
    paymentMethod: 'WhatsApp / Bank Transfer',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    biltyNumber: 'SAFE-88210',
    transporterName: 'Safexpress',
  },
  {
    id: 'STE-1085',
    createdAt: '2026-11-03 16:45',
    customerName: 'Vikram Joshi (Makhana King)',
    phone: '+91 88001 92837',
    address: 'B-14, Industrial Area, Sector 63',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    items: [
      {
        name: 'Makhana Boxes (Easy Open EoE + PP Cap)',
        size: '83 mm Dia x 190 mm H',
        quantity: 500,
        unitPrice: 20,
        finish: 'Full Color Printed',
        lid: 'Easy Open (EoE) + PP Plastic Cap',
      },
    ],
    totalPieces: 500,
    totalAmount: 10000,
    paymentMethod: 'WhatsApp / Bank Transfer',
    paymentStatus: 'Pending Verification',
    orderStatus: 'New Order',
  },
];
