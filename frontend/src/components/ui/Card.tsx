'use client'

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'
import { CardProps } from '@/types'

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, padding = 'md', shadow = 'soft', ...props }, ref) => {
    const paddingClasses = {
      sm: 'p-4',
      md: 'p-6',
      lg: 'p-8',
    }
    
    const shadowClasses = {
      none: '',
      soft: 'shadow-soft',
      medium: 'shadow-medium',
      large: 'shadow-large',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'bg-white rounded-xl border border-gray-200',
          paddingClasses[padding],
          shadowClasses[shadow],
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)

Card.displayName = 'Card'

export default Card 