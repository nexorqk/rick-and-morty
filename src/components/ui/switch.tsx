import * as React from 'react'
import { Switch as SwitchPrimitive } from '@base-ui/react/switch'

import { cn } from '@/lib/utils'

function Switch({
  className,
  size = 'default',
  children,
  ...props
}: SwitchPrimitive.Root.Props & {
  size?: 'sm' | 'default' | 'custom'
  children?: React.ReactNode
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        'peer group/switch relative inline-flex shrink-0 items-center outline-none transition-all focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/20 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-disabled:cursor-not-allowed data-disabled:opacity-50 dark:aria-invalid:ring-destructive/40',
        size === 'default'
          ? 'h-[18.4px] w-8 rounded-full border border-transparent bg-input p-0.5 data-checked:bg-primary dark:bg-input/80'
          : null,
        size === 'sm'
          ? 'h-[14px] w-6 rounded-full border border-transparent bg-input p-0.5 data-checked:bg-primary dark:bg-input/80'
          : null,
        className,
      )}
      {...props}
    >
      {children ?? <SwitchThumb size={size === 'sm' ? 'sm' : 'default'} />}
    </SwitchPrimitive.Root>
  )
}

function SwitchThumb({
  className,
  size = 'default',
  ...props
}: SwitchPrimitive.Thumb.Props & {
  size?: 'sm' | 'default'
}) {
  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      data-size={size}
      className={cn(
        'pointer-events-none block rounded-full bg-background ring-0 transition-transform dark:data-checked:bg-primary-foreground dark:data-unchecked:bg-foreground',
        size === 'default'
          ? 'size-4 data-checked:translate-x-[calc(100%-2px)] data-unchecked:translate-x-0'
          : null,
        size === 'sm'
          ? 'size-3 data-checked:translate-x-[calc(100%-2px)] data-unchecked:translate-x-0'
          : null,
        className,
      )}
      {...props}
    />
  )
}

export { Switch, SwitchThumb }
