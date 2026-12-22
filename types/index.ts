export type PaymentMethod = 'cash' | 'bkash' | 'nagad' | 'rocket' | 'bank';
export type PaymentStatus = 'paid' | 'partial' | 'unpaid';
export type FlatStatus = 'occupied' | 'vacant';
export type ReminderChannel = 'sms' | 'whatsapp' | 'both';

export interface Property {
  id: string;
  name: string;
  address: string;
  totalFloors: number;
  notes?: string;
  createdAt: string;
}

export interface Flat {
  id: string;
  propertyId: string;
  name: string;
  floor: number;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  attachedBaths?: number;
  commonBaths?: number;
  diningSpace?: 'dining' | 'drawing_dining' | 'none';
  hasAc?: boolean;
  balconies: number;
  meterNo: string;
  lastMeterReading: number;
  gasBill: number;
  waterBill: number;
  serviceCharge: number;
  parkingBill?: number;
  status: FlatStatus;
  currentTenantId?: string;
}

export interface Tenant {
  id: string;
  propertyId: string;
  flatId: string;
  name: string;
  phone: string;
  email?: string;
  nid: string;
  occupation: string;
  religion: string;
  dateOfBirth?: string;
  fatherName?: string;
  permanentAddress?: string;
  workplace?: string;
  advanceDeposit: number;
  startDate: string;
  familyMembers: number;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
  emergencyContactAddress: string;
  photoUrl?: string;
  hasParking?: boolean;
  parkingVehicleType?: 'car' | 'bike';
  parkingRent?: number;
  parkingVehicleNo?: string;
  status: 'active' | 'left';
  createdAt: string;
}

export interface Bill {
  id: string;
  propertyId: string;
  flatId: string;
  tenantId: string;
  monthName: string;
  monthNum: number;
  year: number;
  baseRent: number;
  prevMeterReading: number;
  currMeterReading: number;
  electricityUnits: number;
  unitPrice: number;
  electricityBill: number;
  gasBill: number;
  waterBill: number;
  serviceCharge: number;
  parkingBill?: number;
  otherBill: number;
  previousDue: number;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  status: PaymentStatus;
  dueDate: string;
  generatedAt: string;
}

export interface PaymentRecord {
  id: string;
  billId: string;
  flatId: string;
  tenantId: string;
  amount: number;
  method: PaymentMethod;
  date: string;
  collectedBy: string;
  remarks?: string;
  receiptNo: string;
}

export interface ReminderSettings {
  enabled: boolean;
  channel: ReminderChannel;
  startDay: number; // 1
  endDay: number; // 5
  sendTime: string; // "10:00 AM"
  customNote?: string;
  smsBalance: number;
}

export interface ReminderLog {
  id: string;
  tenantName: string;
  flatName: string;
  phone: string;
  amount: number;
  channel: ReminderChannel;
  sentAt: string;
  status: 'sent' | 'delivered' | 'failed';
}

export interface CashHandoverRecord {
  id: string;
  propertyId: string;
  managerName: string;
  amount: number;
  date: string;
  method: 'cash' | 'bank_deposit';
  receivedBy: string;
  voucherNo: string;
  note?: string;
  status: 'completed';
}

export type SubscriptionPlanId = 'free' | 'pro' | 'samiti';
export type SubscriptionStatus = 'active' | 'expired' | 'pending';

export interface Subscription {
  planId: SubscriptionPlanId;
  planName: string;
  status: SubscriptionStatus;
  startDate: string;
  validUntil: string;
  maxFlats: number;
  price: number;
  trxId?: string;
  paymentMethod?: string;
  lastPaymentDate?: string;
  senderPhone?: string;
}

export interface SubscriptionRequest {
  id: string;
  userName: string;
  userPhone: string;
  propertyName: string;
  planId: SubscriptionPlanId;
  planName: string;
  amount: number;
  method: string;
  senderPhone: string;
  trxId: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export type ExpenseCategory =
  | 'repair'
  | 'salary'
  | 'utility'
  | 'lift_generator'
  | 'cleaning'
  | 'tax_govt'
  | 'other';

export interface ExpenseRecord {
  id: string;
  propertyId: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  date: string;
  paidBy: string;
  note?: string;
}

export type NoticeCategory = 'general' | 'maintenance' | 'meeting' | 'urgent';

export interface BuildingNotice {
  id: string;
  propertyId: string;
  title: string;
  body: string;
  category: NoticeCategory;
  date: string;
  createdAt: string;
}

export interface ParkingSlot {
  id: string;
  propertyId: string;
  slotNo: string;
  vehicleType: 'car' | 'bike';
  renterType?: 'tenant' | 'external';
  vehicleNo?: string;
  ownerName?: string;
  phone?: string;
  flatName?: string;
  monthlyRent: number;
  status: 'occupied' | 'vacant';
  paymentStatus?: 'paid' | 'unpaid';
  lastPaidDate?: string;
}

export type PartnerAgentStatus = 'pending' | 'approved' | 'suspended';

export interface PartnerAgent {
  id: string;
  code: string; // e.g., VK-104
  name: string;
  phone: string;
  nid: string;
  district: string;
  payoutMethod: 'bkash' | 'nagad';
  payoutNumber: string;
  status: PartnerAgentStatus;
  createdAt: string;
  approvedAt?: string;
}

export interface ReferredLandlord {
  id: string;
  agentCode: string;
  landlordName: string;
  landlordPhone: string;
  buildingName: string;
  planId: SubscriptionPlanId;
  planName: string;
  planPrice: number;
  paymentStatus: 'free' | 'pending_payment' | 'paid';
  commissionRate: number;
  commissionAmount: number;
  joinedAt: string;
  approvedAt?: string;
}

export interface PartnerWithdrawal {
  id: string;
  agentCode: string;
  agentName: string;
  amount: number;
  method: 'bkash' | 'nagad';
  payoutNumber: string;
  status: 'pending' | 'paid' | 'rejected';
  requestedAt: string;
  paidAt?: string;
}
