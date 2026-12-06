import { Slot } from '@radix-ui/react-slot';
import { type VariantProps, cva } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'font-Lora text-neutral-main inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-all duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-black-100 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 shrink-0 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        yellow: 'bg-yellow-200 hover:bg-yellow-300 disabled:bg-yellow-100',
        pink: 'bg-pink-300 hover:bg-pink-400 disabled:bg-pink-100',
        green: 'bg-green-200 hover:bg-green-300 disabled:bg-green-100',
        blue: 'bg-blue-300 hover:bg-blue-400 disabled:bg-blue-100',
        purple:
          'bg-purple-300 hover:bg-additions-purple-200 disabled:bg-purple-200',
        brown:
          'bg-additions-brown-100 hover:bg-additions-brown-200 disabled:bg-additions-brown-50',
      },
      size: {
        sm: 'px-4 py-1 rounded-md text-[12px] leading-[18px]',
        default: 'px-5 py-2 rounded-md text-[14px] leading-[24px]',
        md: 'px-5 py-2 rounded-md text-[14px] leading-[24px]',
        lg: 'px-6 py-4 rounded-md text-[16px] leading-[24px]',
      },
    },
    defaultVariants: {
      variant: 'green',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  leftIcon?: React.ElementType;
  rightIcon?: React.ElementType;
  leftIconClassname?: string;
  rightIconClassname?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      leftIconClassname,
      rightIconClassname,
      children,
      ...props
    },
    ref,
  ) => {
    if (asChild) {
      return (
        <Slot
          className={cn(buttonVariants({ variant, size, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Slot>
      );
    }

    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {LeftIcon && <LeftIcon className={cn('size-4', leftIconClassname)} />}
        {children}
        {RightIcon && (
          <RightIcon className={cn('size-4', rightIconClassname)} />
        )}
      </button>
    );
  },
);
Button.displayName = 'Button';

export { Button, buttonVariants };
