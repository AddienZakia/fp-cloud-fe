import { PRICING_CONFIG } from './constants';

export interface PriceBreakdown {
  baseTotal: number;
  teamDiscount: number;
  promoDiscount: number;
  adminFee: number;
  grandTotal: number;
}

export function calculateRegistrationPrice(
  promoApplied: boolean,
): PriceBreakdown {
  const baseTotal =
    PRICING_CONFIG.pricePerParticipant * PRICING_CONFIG.participantCount;
  const teamDiscount = PRICING_CONFIG.teamDiscount;
  const promoDiscount = promoApplied ? PRICING_CONFIG.promoDiscount : 0;
  const adminFee = PRICING_CONFIG.adminFee;
  const grandTotal = baseTotal - teamDiscount - promoDiscount + adminFee;

  return {
    baseTotal,
    teamDiscount,
    promoDiscount,
    adminFee,
    grandTotal,
  };
}

const rupiahFormatter = new Intl.NumberFormat('id-ID');

export function formatRupiah(amount: number): string {
  return `Rp${rupiahFormatter.format(amount)}`;
}
