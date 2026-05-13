import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';

cssInterop(Pressable, { className: 'style' });

type Variant = 'solid' | 'glass' | 'ghost';

const containerClass: Record<Variant, string> = {
  solid: 'bg-surface2',
  glass: 'bg-surface2/70 border border-line',
  ghost: 'bg-transparent',
};

type Props = Omit<PressableProps, 'children'> & {
  children: ReactNode;
  variant?: Variant;
  size?: 'sm' | 'md';
  className?: string;
};

export function IconButton({
  children,
  variant = 'solid',
  size = 'md',
  className,
  ...rest
}: Props) {
  const dim = size === 'sm' ? 'w-9 h-9' : 'w-11 h-11';
  return (
    <Pressable
      accessibilityRole="button"
      hitSlop={6}
      className={`${dim} rounded-full items-center justify-center active:opacity-70 ${containerClass[variant]} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </Pressable>
  );
}
