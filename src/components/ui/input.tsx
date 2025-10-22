import * as React from 'react';

import {cn} from '@/lib/utils';

// 1. Define the new props interface to include 'icon'
export interface InputProps extends React.ComponentProps<'input'> {
  icon?: React.ReactNode;
}

// 2. Update the function signature to accept 'icon'
function Input({className, type, icon, ...props}: InputProps) {
  return (
    // 3. Add a relative wrapper
    <div className="relative w-full">
      {/* 4. Render the icon if it exists */}
      {icon && (
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-muted-foreground">
          {icon}
        </span>
      )}

      {/* 5. The original input component */}
      <input
        type={type}
        data-slot="input"
        className={cn(
          // Your original classes
          'file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
          ' focus-visible:border-primary focus-visible:ring-ring/50 focus-visible:ring-[1px]',
          'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive',

          // 6. Add conditional left padding
          icon && 'pl-10', // This overrides the 'pl' from 'px-3'

          className
        )}
        {...props}
      />
    </div>
  );
}

export {Input};
