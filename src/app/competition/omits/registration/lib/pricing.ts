import type { RegistrationScheme } from '../types';
import { PRICING_CONFIG } from './constants';

export interface PriceBreakdown {
  participantCount: number;
  baseTotal: number;
  bundleDiscount: number;
  promoDiscount: number;
  adminFee: number;
  grandTotal: number;
}

export function calculateOmitsRegistrationPrice(
  scheme: RegistrationScheme,
  promoApplied: boolean,
): PriceBreakdown {
  const participantCount =
    scheme === 'bundle' ? PRICING_CONFIG.bundleParticipantCount : 1;
  const baseTotal = PRICING_CONFIG.pricePerParticipant * participantCount;
  const bundleDiscount =
    scheme === 'bundle' ? PRICING_CONFIG.bundleDiscount : 0;
  const promoDiscount = promoApplied ? PRICING_CONFIG.promoDiscount : 0;
  const adminFee = PRICING_CONFIG.adminFee;
  const grandTotal = baseTotal - bundleDiscount - promoDiscount + adminFee;

  return {
    participantCount,
    baseTotal,
    bundleDiscount,
    promoDiscount,
    adminFee,
    grandTotal,
  };
}

const rupiahFormatter = new Intl.NumberFormat('id-ID');

export function formatRupiah(amount: number): string {
  return `Rp${rupiahFormatter.format(amount)}`;
}
