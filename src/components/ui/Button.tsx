import * as Haptics from 'expo-haptics';
import { cssInterop } from 'nativewind';
import { ActivityIndicator, Pressable, type PressableProps, View } from 'react-native';
import { Text } from './Text';

cssInterop(Pressable, { className: 'style' });
cssInterop(View, { className: 'style' });

type Variant = 'primary' | 'ghost';

const variantClass: Record<Variant, { container: string; label: string }> = {
  primary: {
    container: 'bg-ink active:bg-surface',
    label: 'text-paper',
  },
  ghost: {
    container: 'bg-transparent border border-line active:bg-line/40',
    label: 'text-ink',
  },
};

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  loading?: boolean;
  className?: string;
};

export function Button({
  label,
  variant = 'primary',
  loading = false,
  disabled,
  onPress,
  className,
  ...rest
}: ButtonProps) {
  const styles = variantClass[variant];
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={(e) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.(e);
      }}
      className={`h-12 px-6 rounded-full items-center justify-center ${styles.container} ${
        isDisabled ? 'opacity-50' : ''
      } ${className ?? ''}`}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#FAF7F2' : '#0B0B0C'} />
      ) : (
        <Text variant="body" className={`font-sans ${styles.label}`}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
