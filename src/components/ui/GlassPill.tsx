import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { Pressable, type PressableProps } from 'react-native';
import { GlassSurface } from './GlassSurface';

cssInterop(Pressable, { className: 'style' });

type Props = Omit<PressableProps, 'children'> & {
  children: ReactNode;
  className?: string;
};

/**
 * Glass chip — used for filter pills, top-bar chips, floating back/close.
 * Pass `onPress` to make it interactive; otherwise renders a passive pill.
 */
export function GlassPill({ children, className, onPress, ...rest }: Props) {
  const surface = (
    <GlassSurface
      className={`rounded-full px-4 h-9 flex-row items-center justify-center gap-2 ${
        className ?? ''
      }`}
    >
      {children}
    </GlassSurface>
  );
  if (!onPress) return surface;
  return (
    <Pressable onPress={onPress} accessibilityRole="button" className="active:opacity-80" {...rest}>
      {surface}
    </Pressable>
  );
}
