import { cn } from '@/lib/utils';
import type { TypographyProps } from '@/types/components/Typography';
import * as React from 'react';

const fontClassMap = {
  Lora: 'font-Lora',
  Cinzel: 'font-Cinzel',
  CinzelDecorative: 'font-CinzelDecorative',
  OZWizard: 'font-OZWizard',
} as const;

const weightClassMap = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
  black: 'font-black',
  Cowardly_Lion: 'font-normal',
  Scarecrow: 'font-bold',
  Tin_Woodman: 'font-black',
} as const;

const variantClassMap = {
  h1: 'text-[36px] leading-[44px] md:text-[80px] md:leading-[96px]',
  h2: 'text-[32px] leading-[40px] md:text-[72px] md:leading-[90px]',
  h3: 'text-[36px] leading-[44px] md:text-[60px] md:leading-[80px]',
  h4: 'text-[24px] leading-[32px] md:text-[48px] md:leading-[60px]',
  h5: 'text-[24px] leading-[28px] md:text-[32px] md:leading-[36px]',
  h6: 'text-[20px] leading-[24px] md:text-[28px] md:leading-[32px]',
  t: 'text-[18px] leading-[22px] md:text-[20px] md:leading-[24px]',
  p: 'text-[16px] leading-[24px] md:text-[18px] md:leading-[24px]',
  b: 'text-[14px] leading-[20px] md:text-[16px] md:leading-[24px]',
  bs: 'text-[14px] leading-[24px]',
  c: 'text-[12px] leading-[18px]',
} as const;

export default function Typography<T extends React.ElementType = 'p'>({
  as,
  id,
  children,
  weight = 'regular',
  font = 'Lora',
  variant = 'p',
  className,
  ...props
}: TypographyProps<T> &
  Omit<React.ComponentProps<T>, keyof TypographyProps<T>>) {
  const Component = as || 'p';

  return (
    <Component
      id={id}
      className={cn(
        fontClassMap[font],
        weightClassMap[weight],
        variantClassMap[variant],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
