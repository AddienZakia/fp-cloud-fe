import type { PaymentMethodId } from '../types';
import { PRICING_CONFIG } from './constants';

export interface PriceBreakdown {
  baseTotal: number;
  adminFee: number;
  grandTotal: number;
}

export function calculateRegistrationPrice(
  paymentMethod: PaymentMethodId,
): PriceBreakdown {
  const baseTotal = PRICING_CONFIG.teamPrice;
  const adminFee =
    paymentMethod === 'VA'
      ? PRICING_CONFIG.vaAdminFee
      : Math.floor((baseTotal * 2) / 100);
  const grandTotal = baseTotal + adminFee;

  return {
    baseTotal,
    adminFee,
    grandTotal,
  };
}

const rupiahFormatter = new Intl.NumberFormat('id-ID');

export function formatRupiah(amount: number): string {
  return `Rp${rupiahFormatter.format(amount)}`;
}
