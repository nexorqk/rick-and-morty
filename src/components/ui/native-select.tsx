import * as React from 'react'

import { cn } from '@/lib/utils'

const NativeSelect = React.forwardRef<HTMLSelectElement, React.ComponentProps<'select'>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      data-slot="native-select"
      className={cn(
        'min-h-12 w-full min-w-0 rounded-2xl border border-input bg-control px-4 text-sm text-foreground transition-[border-color,box-shadow,background-color] outline-none focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-60',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  ),
)

NativeSelect.displayName = 'NativeSelect'

export { NativeSelect }
