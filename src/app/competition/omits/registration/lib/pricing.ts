import type {
  OmitsSubType,
  PaymentMethodId,
  RegistrationScheme,
} from '../types';
import { PRICING_CONFIG } from './constants';

export interface PriceBreakdown {
  unitPrice: number;
  participantCount: number;
  baseTotal: number;
  bundleDiscount: number;
  adminFee: number;
  grandTotal: number;
}

export function calculateOmitsRegistrationPrice(
  scheme: RegistrationScheme,
  subType: OmitsSubType | '',
  paymentMethod: PaymentMethodId,
): PriceBreakdown {
  const unitPrice = subType ? PRICING_CONFIG.prices[subType] : 85000;
  const participantCount =
    scheme === 'bundle' ? PRICING_CONFIG.bundleParticipantCount : 1;
  const baseTotal = unitPrice * participantCount;
  const bundleDiscount =
    scheme === 'bundle' ? PRICING_CONFIG.bundleDiscount : 0;
  const totalAfterDiscount = baseTotal - bundleDiscount;
  const adminFee =
    paymentMethod === 'VA'
      ? PRICING_CONFIG.vaAdminFee
      : Math.floor((totalAfterDiscount * 2) / 100);
  const grandTotal = totalAfterDiscount + adminFee;

  return {
    unitPrice,
    participantCount,
    baseTotal,
    bundleDiscount,
    adminFee,
    grandTotal,
  };
}

const rupiahFormatter = new Intl.NumberFormat('id-ID');

export function formatRupiah(amount: number): string {
  return `Rp${rupiahFormatter.format(amount)}`;
}
