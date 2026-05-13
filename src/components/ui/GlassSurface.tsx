import { glass } from '@/theme/tokens';
import { BlurView } from 'expo-blur';
import { cssInterop } from 'nativewind';
import type { ReactNode } from 'react';
import { Platform, View, type ViewProps } from 'react-native';

cssInterop(BlurView, { className: 'style' });
cssInterop(View, { className: 'style' });

type Props = ViewProps & {
  children?: ReactNode;
  intensity?: number;
  bordered?: boolean;
  className?: string;
};

/**
 * Liquid-Glass surface. iOS uses BlurView (true material blur); Android
 * falls back to a translucent dark fill — the design intent there is
 * "depth at the cost of true blur".
 */
export function GlassSurface({
  children,
  intensity = glass.blurIntensity,
  bordered = true,
  className,
  style,
  ...rest
}: Props) {
  const borderStyle = bordered ? { borderWidth: 1, borderColor: glass.borderColor } : null;

  if (Platform.OS === 'android') {
    return (
      <View
        className={`overflow-hidden ${className ?? ''}`}
        style={[{ backgroundColor: glass.fallbackBg }, borderStyle, style]}
        {...rest}
      >
        {children}
      </View>
    );
  }

  return (
    <BlurView
      tint={glass.blurTint}
      intensity={intensity}
      className={`overflow-hidden ${className ?? ''}`}
      style={[borderStyle, style]}
      {...rest}
    >
      {children}
    </BlurView>
  );
}
