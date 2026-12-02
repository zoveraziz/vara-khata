import { PartnerAgent, ReferredLandlord, PartnerWithdrawal, SubscriptionPlanId } from '@/types';

const AGENTS_KEY = 'vk_partner_agents_v1';
const REFERRALS_KEY = 'vk_partner_referrals_v1';
const WITHDRAWALS_KEY = 'vk_partner_withdrawals_v1';

const DEMO_AGENTS_KEY = 'vk_demo_partner_agents_v1';
const DEMO_REFERRALS_KEY = 'vk_demo_partner_referrals_v1';
const DEMO_WITHDRAWALS_KEY = 'vk_demo_partner_withdrawals_v1';

export const MIN_WITHDRAWAL_BDT = 200;

export const PARTNER_COMMISSION_TIERS = [
  { rangeLabel: '১ – ১০০টি সক্রিয় পেইড অ্যাকাউন্ট', min: 1, max: 100, rate: 10 },
  { rangeLabel: '১০১ – ২০০টি সক্রিয় পেইড অ্যাকাউন্ট', min: 101, max: 200, rate: 15 },
  { rangeLabel: '২০১ – ৩০০টি সক্রিয় পেইড অ্যাকাউন্ট', min: 201, max: 300, rate: 20 },
  { rangeLabel: '৩০১ – ৫০০টি সক্রিয় পেইড অ্যাকাউন্ট', min: 301, max: 500, rate: 25 },
  { rangeLabel: '৫০১+ সক্রিয় পেইড অ্যাকাউন্ট থেকে', min: 501, max: Infinity, rate: 30 },
];

/**
 * Calculates agent's commission rate based ONLY on active paid landlord accounts.
 * Free or trial accounts NEVER increase the tier rate.
 */
export function getPartnerTierRate(activePaidAccounts: number): number {
  if (activePaidAccounts >= 501) return 30;
  if (activePaidAccounts >= 301) return 25;
  if (activePaidAccounts >= 201) return 20;
  if (activePaidAccounts >= 101) return 15;
  return 10;
}

/**
 * Progressive (slab-by-slab) monthly commission calculation:
 * - Accounts 1–100: 10%
 * - Accounts 101–200: 15%
 * - Accounts 201–300: 20%
 * - Accounts 301–500: 25%
 * - Accounts 501+: 30%
 */
export function calculateProgressiveMonthlyCommission(
  activePaidAccounts: number,
  planPrice: number
): { monthlyIncome: number; yearlyIncome: number; topTierRate: number } {
  let remaining = Math.max(0, activePaidAccounts);
  let total = 0;

  const slabs: Array<{ cap: number; rate: number }> = [
    { cap: 100, rate: 0.10 }, // 1–100
    { cap: 100, rate: 0.15 }, // 101–200
    { cap: 100, rate: 0.20 }, // 201–300
    { cap: 200, rate: 0.25 }, // 301–500
    { cap: Infinity, rate: 0.30 }, // 501+
  ];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const inThisSlab = Math.min(remaining, slab.cap);
    total += inThisSlab * planPrice * slab.rate;
    remaining -= inThisSlab;
  }

  const monthlyIncome = Math.round(total);
  return {
    monthlyIncome,
    yearlyIncome: monthlyIncome * 12,
    topTierRate: getPartnerTierRate(activePaidAccounts),
  };
}

export function normalizePhone(phone: string): string {
  return phone.replace(/[^\d]/g, '').replace(/^88/, '');
}

export function normalizeAgentCode(code: string): string {
  return code.trim().toUpperCase().replace(/\s+/g, '');
}

export const DEMO_PARTNER_AGENTS: PartnerAgent[] = [
  {
    id: 'demo-ag-1',
    code: 'VK-104',
    name: 'মোঃ সাকিব আহমেদ (ডেমো পার্টনার)',
    phone: '01712345604',
    nid: '19951234567890123',
    district: 'সিলেট',
    payoutMethod: 'bkash',
    payoutNumber: '01712345604',
    status: 'approved',
    createdAt: '2026-11-10',
    approvedAt: '2026-11-11',
  },
];

export const DEMO_REFERRED_LANDLORDS: ReferredLandlord[] = [
  {
    id: 'demo-ref-1',
    agentCode: 'VK-104',
    landlordName: 'মোঃ রফিকুল ইসলাম',
    landlordPhone: '01711987654',
    buildingName: 'আল-আকসা মঞ্জিল',
    planId: 'pro',
    planName: 'প্রিমিয়াম প্ল্যান',
    planPrice: 399,
    paymentStatus: 'paid',
    commissionRate: 10,
    commissionAmount: 40,
    joinedAt: '2026-11-15',
    approvedAt: '2026-11-16',
  },
  {
    id: 'demo-ref-2',
    agentCode: 'VK-104',
    landlordName: 'আলহাজ্ব আব্দুল করিম',
    landlordPhone: '01819223344',
    buildingName: 'গ্রিন প্লাজা মার্কেট',
    planId: 'samiti',
    planName: 'এন্টারপ্রাইজ প্ল্যান',
    planPrice: 999,
    paymentStatus: 'paid',
    commissionRate: 10,
    commissionAmount: 100,
    joinedAt: '2026-11-20',
    approvedAt: '2026-11-21',
  },
  {
    id: 'demo-ref-2b',
    agentCode: 'VK-104',
    landlordName: 'ডাঃ মাহবুবুর রহমান',
    landlordPhone: '01755889900',
    buildingName: 'রহমান টাওয়ার, আম্বরখানা',
    planId: 'samiti',
    planName: 'এন্টারপ্রাইজ প্ল্যান',
    planPrice: 999,
    paymentStatus: 'paid',
    commissionRate: 10,
    commissionAmount: 100,
    joinedAt: '2026-11-22',
    approvedAt: '2026-11-23',
  },
  {
    id: 'demo-ref-2c',
    agentCode: 'VK-104',
    landlordName: 'ইঞ্জি. ফয়সাল মাহমুদ',
    landlordPhone: '01844221100',
    buildingName: 'মাহমুদ সিটি কমপ্লেক্স',
    planId: 'samiti',
    planName: 'এন্টারপ্রাইজ প্ল্যান',
    planPrice: 999,
    paymentStatus: 'paid',
    commissionRate: 10,
    commissionAmount: 100,
    joinedAt: '2026-11-24',
    approvedAt: '2026-11-25',
  },
  {
    id: 'demo-ref-2d',
    agentCode: 'VK-104',
    landlordName: 'হাজী নুরুল ইসলাম',
    landlordPhone: '01733112299',
    buildingName: 'ইসলাম ভিলা, উপশহর',
    planId: 'samiti',
    planName: 'এন্টারপ্রাইজ প্ল্যান',
    planPrice: 999,
    paymentStatus: 'paid',
    commissionRate: 10,
    commissionAmount: 100,
    joinedAt: '2026-11-26',
    approvedAt: '2026-11-27',
  },
  {
    id: 'demo-ref-3',
    agentCode: 'VK-104',
    landlordName: 'হাজী কামাল উদ্দিন',
    landlordPhone: '01911556677',
    buildingName: 'কামাল ম্যানশন, জিন্দাবাজার',
    planId: 'pro',
    planName: 'প্রিমিয়াম প্ল্যান',
    planPrice: 399,
    paymentStatus: 'pending_payment',
    commissionRate: 0,
    commissionAmount: 0,
    joinedAt: '2026-12-01',
  },
  {
    id: 'demo-ref-4',
    agentCode: 'VK-104',
    landlordName: 'সালমা আক্তার',
    landlordPhone: '01677445588',
    buildingName: 'শান্তি নিবাস',
    planId: 'free',
    planName: 'বেসিক প্ল্যান (ফ্রি)',
    planPrice: 0,
    paymentStatus: 'free',
    commissionRate: 0,
    commissionAmount: 0,
    joinedAt: '2026-12-02',
  },
];

export const DEMO_PARTNER_WITHDRAWALS: PartnerWithdrawal[] = [
  {
    id: 'demo-wd-1',
    agentCode: 'VK-104',
    agentName: 'মোঃ সাকিব আহমেদ (ডেমো পার্টনার)',
    amount: 200,
    method: 'bkash',
    payoutNumber: '01712345604',
    status: 'paid',
    requestedAt: '2026-11-28',
    paidAt: '2026-11-29',
  },
];

function getStorage(isDemo: boolean): Storage | null {
  if (typeof window === 'undefined') return null;
  return isDemo ? window.sessionStorage : window.localStorage;
}

export function loadPartnerAgents(isDemo = false): PartnerAgent[] {
  const store = getStorage(isDemo);
  if (!store) return isDemo ? DEMO_PARTNER_AGENTS : [];
  try {
    const raw = store.getItem(isDemo ? DEMO_AGENTS_KEY : AGENTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return isDemo ? [...DEMO_PARTNER_AGENTS] : [];
}

export function savePartnerAgents(agents: PartnerAgent[], isDemo = false) {
  const store = getStorage(isDemo);
  if (!store) return;
  store.setItem(isDemo ? DEMO_AGENTS_KEY : AGENTS_KEY, JSON.stringify(agents));
}

export function loadReferredLandlords(isDemo = false): ReferredLandlord[] {
  const store = getStorage(isDemo);
  if (!store) return isDemo ? DEMO_REFERRED_LANDLORDS : [];
  try {
    const raw = store.getItem(isDemo ? DEMO_REFERRALS_KEY : REFERRALS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return isDemo ? [...DEMO_REFERRED_LANDLORDS] : [];
}

export function saveReferredLandlords(referrals: ReferredLandlord[], isDemo = false) {
  const store = getStorage(isDemo);
  if (!store) return;
  store.setItem(isDemo ? DEMO_REFERRALS_KEY : REFERRALS_KEY, JSON.stringify(referrals));
}

export function loadPartnerWithdrawals(isDemo = false): PartnerWithdrawal[] {
  const store = getStorage(isDemo);
  if (!store) return isDemo ? DEMO_PARTNER_WITHDRAWALS : [];
  try {
    const raw = store.getItem(isDemo ? DEMO_WITHDRAWALS_KEY : WITHDRAWALS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return isDemo ? [...DEMO_PARTNER_WITHDRAWALS] : [];
}

export function savePartnerWithdrawals(withdrawals: PartnerWithdrawal[], isDemo = false) {
  const store = getStorage(isDemo);
  if (!store) return;
  store.setItem(isDemo ? DEMO_WITHDRAWALS_KEY : WITHDRAWALS_KEY, JSON.stringify(withdrawals));
}

export function generateNextAgentCode(existing: PartnerAgent[]): string {
  const num = 105 + existing.length + Math.floor(Math.random() * 5);
  return `VK-${num}`;
}

export function registerPartnerAgent(
  input: {
    name: string;
    phone: string;
    nid: string;
    district: string;
    payoutMethod: 'bkash' | 'nagad';
    payoutNumber: string;
  },
  todayIso: string
): { success: boolean; agent?: PartnerAgent; error?: string } {
  const cleanPhone = normalizePhone(input.phone);
  if (cleanPhone.length < 11) {
    return { success: false, error: 'সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।' };
  }
  const agents = loadPartnerAgents(false);
  const exists = agents.find((a) => normalizePhone(a.phone) === cleanPhone);
  if (exists) {
    return {
      success: false,
      error: 'এই মোবাইল নম্বর দিয়ে আগেই পার্টনার আবেদন করা হয়েছে। এজেন্ট পোর্টালে লগইন করুন।',
    };
  }
  const newAgent: PartnerAgent = {
    id: `ag-${Date.now()}`,
    code: generateNextAgentCode(agents),
    name: input.name.trim(),
    phone: cleanPhone,
    nid: input.nid.trim(),
    district: input.district.trim(),
    payoutMethod: input.payoutMethod,
    payoutNumber: normalizePhone(input.payoutNumber || cleanPhone),
    status: 'pending',
    createdAt: todayIso,
  };
  savePartnerAgents([newAgent, ...agents], false);
  return { success: true, agent: newAgent };
}

/**
 * Records a referred landlord with anti-fraud checks:
 * 1. Blocks self-referral (agent cannot refer their own phone).
 * 2. Prevents duplicate referral entries for the same landlord phone.
 * 3. Initial commission is ALWAYS 0 until admin approves a paid subscription.
 */
export function recordReferredLandlord(
  input: {
    agentCode: string;
    landlordName: string;
    landlordPhone: string;
    buildingName: string;
    planId?: SubscriptionPlanId;
    paymentStatus?: 'free' | 'pending_payment';
  },
  todayIso: string,
  isDemo = false
): { success: boolean; referral?: ReferredLandlord; error?: string } {
  const code = normalizeAgentCode(input.agentCode);
  const cleanLandlordPhone = normalizePhone(input.landlordPhone);
  if (!code) return { success: false, error: 'বৈধ এজেন্ট কোড প্রয়োজন।' };

  const agents = loadPartnerAgents(isDemo);
  const agent = agents.find((a) => normalizeAgentCode(a.code) === code);

  // Self-referral protection
  if (agent && normalizePhone(agent.phone) === cleanLandlordPhone) {
    return {
      success: false,
      error: 'নিরাপত্তা নীতিমালা অনুযায়ী নিজের মোবাইল নম্বর দিয়ে নিজে রেফারেল করা যাবে না।',
    };
  }

  const referrals = loadReferredLandlords(isDemo);
  if (referrals.some((r) => normalizePhone(r.landlordPhone) === cleanLandlordPhone)) {
    return {
      success: false,
      error: 'এই বাড়িওয়ালার মোবাইল নম্বর ইতিমধ্যেই রেফারেল তালিকায় রয়েছে।',
    };
  }

  const planId: SubscriptionPlanId = input.planId || 'free';
  const planMeta =
    planId === 'samiti'
      ? { name: 'এন্টারপ্রাইজ প্ল্যান', price: 999 }
      : planId === 'pro'
      ? { name: 'প্রিমিয়াম প্ল্যান', price: 399 }
      : { name: 'বেসিক প্ল্যান (ফ্রি)', price: 0 };

  const newRef: ReferredLandlord = {
    id: `ref-${Date.now()}`,
    agentCode: code,
    landlordName: input.landlordName.trim(),
    landlordPhone: cleanLandlordPhone,
    buildingName: input.buildingName.trim() || 'নতুন ভবন',
    planId,
    planName: planMeta.name,
    planPrice: planMeta.price,
    paymentStatus: planId === 'free' ? 'free' : input.paymentStatus || 'pending_payment',
    commissionRate: 0,
    commissionAmount: 0,
    joinedAt: todayIso,
  };

  saveReferredLandlords([newRef, ...referrals], isDemo);
  return { success: true, referral: newRef };
}

/**
 * Admin approves a referred landlord's PAID subscription -> auto-credits agent's wallet
 * according to the agent's active paid tier (10% - 30%).
 */
export function approveReferredPayment(
  referralId: string,
  planId: 'pro' | 'samiti',
  todayIso: string,
  isDemo = false
): { success: boolean; updated?: ReferredLandlord } {
  const referrals = loadReferredLandlords(isDemo);
  const target = referrals.find((r) => r.id === referralId);
  if (!target) return { success: false };

  const activePaidForAgent = referrals.filter(
    (r) =>
      normalizeAgentCode(r.agentCode) === normalizeAgentCode(target.agentCode) &&
      r.paymentStatus === 'paid' &&
      r.id !== referralId
  ).length + 1;

  const rate = getPartnerTierRate(activePaidForAgent);
  const planPrice = planId === 'samiti' ? 999 : 399;
  const planName = planId === 'samiti' ? 'এন্টারপ্রাইজ প্ল্যান' : 'প্রিমিয়াম প্ল্যান';
  const commissionAmount = Math.round(planPrice * (rate / 100));

  const updatedList = referrals.map((r) =>
    r.id === referralId
      ? {
          ...r,
          planId,
          planName,
          planPrice,
          paymentStatus: 'paid' as const,
          commissionRate: rate,
          commissionAmount,
          approvedAt: todayIso,
        }
      : r
  );

  saveReferredLandlords(updatedList, isDemo);
  return { success: true, updated: updatedList.find((r) => r.id === referralId) };
}

export function getAgentWalletSummary(
  agentCode: string,
  referrals: ReferredLandlord[],
  withdrawals: PartnerWithdrawal[]
) {
  const norm = normalizeAgentCode(agentCode);
  const myRefs = referrals.filter((r) => normalizeAgentCode(r.agentCode) === norm);
  const paidRefs = myRefs.filter((r) => r.paymentStatus === 'paid');
  const totalEarned = paidRefs.reduce((sum, r) => sum + r.commissionAmount, 0);

  const myWithdrawals = withdrawals.filter((w) => normalizeAgentCode(w.agentCode) === norm);
  const withdrawnOrPending = myWithdrawals
    .filter((w) => w.status === 'paid' || w.status === 'pending')
    .reduce((sum, w) => sum + w.amount, 0);

  const availableBalance = Math.max(0, totalEarned - withdrawnOrPending);
  const tierRate = getPartnerTierRate(paidRefs.length);

  return {
    totalReferrals: myRefs.length,
    activePaidCount: paidRefs.length,
    tierRate,
    totalEarned,
    withdrawnOrPending,
    availableBalance,
    myRefs,
    myWithdrawals,
  };
}
