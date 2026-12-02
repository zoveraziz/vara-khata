import { Property, Flat, Tenant, Bill, PaymentRecord, ReminderSettings, ReminderLog, CashHandoverRecord, ExpenseRecord, BuildingNotice, ParkingSlot } from '@/types';

// Fresh start: zero pre-filled demo entries
export const initialProperties: Property[] = [];

export const initialFlats: Flat[] = [];

export const initialTenants: Tenant[] = [];

export const initialBills: Bill[] = [];

export const initialPayments: PaymentRecord[] = [];

export const initialReminderSettings: ReminderSettings = {
  enabled: true,
  channel: 'both',
  startDay: 1,
  endDay: 5,
  sendTime: '10:00 AM',
  customNote: '',
  smsBalance: 0,
};

export const initialReminderLogs: ReminderLog[] = [];

export const initialHandovers: CashHandoverRecord[] = [];

export const initialExpenses: ExpenseRecord[] = [];

export const initialNotices: BuildingNotice[] = [];

export const initialParkingSlots: ParkingSlot[] = [];

export const FRESH_RESET_KEY = 'vk_fresh_reset_v1';

// One-time browser storage reset to wipe all old demo/mock entries cleanly
export function ensureFreshResetOnce() {
  if (typeof window === 'undefined') return;
  try {
    if (localStorage.getItem(FRESH_RESET_KEY) !== 'done') {
      const keysToClear = [
        'vk_properties',
        'vk_active_property_id',
        'vk_flats',
        'vk_tenants',
        'vk_bills_v2',
        'vk_payments_v2',
        'vk_reminder_settings',
        'vk_reminder_logs',
        'vk_subscription_v1',
        'vk_sub_requests_v1',
        'vk_cash_handovers',
        'vk_all_users',
        'vk_auth_user',
        'vk_active_role',
        'vk_manager_staff',
      ];
      keysToClear.forEach((key) => localStorage.removeItem(key));
      localStorage.setItem(FRESH_RESET_KEY, 'done');
    }
  } catch (e) {
    console.warn('Fresh reset check failed', e);
  }
}
