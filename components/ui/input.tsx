import { cn } from '@/lib/utils';
import React from 'react';
import { Platform, TextInput, type TextInputProps } from 'react-native';

const Input = React.forwardRef<TextInput, TextInputProps & React.RefAttributes<TextInput>>(function Input(
  { className, placeholderClassName, ...props },
  ref
) {
  return (
    <TextInput
      ref={ref}
      className={cn(
        'dark:bg-input/30 border-border bg-background text-foreground flex h-10 w-full min-w-0 flex-row items-center rounded-md border px-3 py-1 text-base leading-5 shadow-sm shadow-black/5 sm:h-9',
        props.editable === false &&
        cn(
          'opacity-50',
          Platform.select({ web: 'disabled:pointer-events-none disabled:cursor-not-allowed' })
        ),
        Platform.select({
          web: cn(
            'placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground outline-none transition-[color,box-shadow,border-color] md:text-sm',
            'focus-visible:border-ring focus-visible:ring-ring/60 focus-visible:ring-[4px]',
            'aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive'
          ),
          native: 'placeholder:text-muted-foreground/50 focus:border-ring focus:border-2',
        }),
        className
      )}
      {...props}
    />
  );
});

export { Input };
