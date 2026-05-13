import { cssInterop } from 'nativewind';
import { View } from 'react-native';
import { Text } from './Text';

cssInterop(View, { className: 'style' });

type Variant = 'default' | 'primary' | 'success' | 'danger' | 'glass';

const containerClass: Record<Variant, string> = {
  default: 'bg-surface2',
  primary: 'bg-primary',
  success: 'bg-success',
  danger: 'bg-danger',
  glass: 'bg-surface2/60 border border-line',
};

const labelClass: Record<Variant, string> = {
  default: 'text-inkMuted',
  primary: 'text-paper',
  success: 'text-ink',
  danger: 'text-ink',
  glass: 'text-ink',
};

type Props = {
  label: string;
  variant?: Variant;
  className?: string;
};

export function Badge({ label, variant = 'default', className }: Props) {
  return (
    <View
      className={`px-3 h-6 rounded-full items-center justify-center self-start ${containerClass[variant]} ${className ?? ''}`}
    >
      <Text variant="caption" className={`font-inter-medium ${labelClass[variant]}`}>
        {label}
      </Text>
    </View>
  );
}
