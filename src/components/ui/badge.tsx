import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'font-Lora inline-flex items-center justify-center rounded-xl border px-3 py-1 text-[12px] leading-[18px] font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none transition-colors overflow-hidden',
  {
    variants: {
      variant: {
        yellow: 'border-yellow-300 bg-yellow-100 text-gray-900',
        pink: 'border-pink-400 bg-pink-100 text-gray-900',
        green: 'border-green-300 bg-green-200 text-neutral-main',
        blue: 'border-blue-300 bg-blue-100 text-gray-900',
        purple: 'border-purple-300 bg-purple-200 text-gray-900',
        brown:
          'border-additions-brown-200 bg-additions-brown-100 text-neutral-main',
        success: 'border-green-600 bg-green-600 text-neutral-main',
        danger: 'border-red-600 bg-red-600 text-neutral-main',
        neutral: 'border-border-default bg-surface-field text-gray-700',
      },
    },
    defaultVariants: {
      variant: 'green',
    },
  },
);

function Badge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<'span'> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'span';

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
