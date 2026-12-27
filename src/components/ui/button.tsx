import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-control px-6 text-label font-medium tracking-[0.02em] transition-colors disabled:pointer-events-none disabled:bg-sand-200 disabled:text-stone',
  {
    variants: {
      variant: {
        primary: 'bg-brand-700 text-cream [color:#FCF9F1] hover:bg-brand-500',
        secondary: 'border border-brand-700 bg-transparent text-brand-700 [color:#063D40] hover:bg-brand-50',
        ghost: 'bg-transparent text-brand-700 [color:#063D40] underline-offset-4 hover:underline',
        default: 'bg-brand-700 text-cream [color:#FCF9F1] hover:bg-brand-500',
        outline: 'border border-brand-700 bg-transparent text-brand-700 [color:#063D40] hover:bg-brand-50',
        whatsapp: 'bg-whatsapp text-white',
        amber: 'bg-brand-700 text-cream [color:#FCF9F1] hover:bg-brand-500',
        subtle: 'bg-sand-100 text-brand-800 hover:bg-sand-200',
      },
      size: {
        default: 'h-11 px-6',
        sm: 'h-8 px-4 rounded-chip text-small',
        lg: 'h-12 px-8 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
);
Button.displayName = 'Button';

export { buttonVariants };
