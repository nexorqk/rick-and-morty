import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex min-h-12 shrink-0 items-center justify-center rounded-2xl border text-sm font-semibold whitespace-nowrap transition-[transform,box-shadow,border-color,background-color,color] outline-none select-none focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/20 disabled:pointer-events-none disabled:opacity-55 disabled:shadow-none',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground hover:-translate-y-px hover:shadow-panel',
        outline:
          'border-border bg-button-surface text-foreground hover:-translate-y-px hover:shadow-panel',
        secondary:
          'border-border bg-secondary text-secondary-foreground hover:-translate-y-px hover:shadow-panel',
        ghost:
          'border-border bg-button-surface text-foreground hover:-translate-y-px hover:shadow-panel',
        destructive:
          'border-transparent bg-destructive/12 text-destructive hover:-translate-y-px hover:shadow-panel focus-visible:ring-destructive/20',
        link: 'min-h-0 rounded-none border-0 p-0 text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-4',
        xs: 'min-h-9 rounded-xl px-3 text-xs',
        sm: 'min-h-10 rounded-xl px-3 text-[0.85rem]',
        lg: 'min-h-[3.25rem] px-5 text-base',
        icon: 'size-12',
        'icon-xs': 'size-9 rounded-xl',
        'icon-sm': 'size-10 rounded-xl',
        'icon-lg': 'size-[3.25rem]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant = 'default',
  size = 'default',
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button }
