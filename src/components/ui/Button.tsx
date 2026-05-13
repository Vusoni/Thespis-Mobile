import * as Haptics from 'expo-haptics';
import { cssInterop } from 'nativewind';
import { ActivityIndicator, Pressable, type PressableProps, View } from 'react-native';
import { Text } from './Text';

cssInterop(Pressable, { className: 'style' });
cssInterop(View, { className: 'style' });

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md';

const containerClass: Record<Variant, string> = {
  primary: 'bg-primary active:bg-primaryMuted',
  secondary: 'bg-surface2 active:bg-line',
  ghost: 'bg-transparent border border-primary active:bg-primary/10',
  danger: 'bg-danger active:opacity-90',
};

const labelClass: Record<Variant, string> = {
  primary: 'text-paper',
  secondary: 'text-ink',
  ghost: 'text-primary',
  danger: 'text-ink',
};

const sizeClass: Record<Size, string> = {
  sm: 'h-10 px-4',
  md: 'h-12 px-6',
};

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  fullWidth?: boolean;
  className?: string;
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  loading = false,
  fullWidth = false,
  disabled,
  onPress,
  className,
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPress={(e) => {
        if (!isDisabled) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress?.(e);
      }}
      className={`${sizeClass[size]} rounded-full items-center justify-center ${
        containerClass[variant]
      } ${fullWidth ? 'self-stretch' : ''} ${isDisabled ? 'opacity-50' : ''} ${className ?? ''}`}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#0D0D0D' : '#F5F0E8'} />
      ) : (
        <Text variant="button" className={labelClass[variant]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
